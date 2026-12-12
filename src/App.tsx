import { useCallback, useEffect, useRef, useState } from 'react';
import * as Blockly from 'blockly';
import { TopNav } from './components/TopNav';
import { BlocklyWorkspace } from './components/BlocklyWorkspace';
import { StagePanel } from './components/StagePanel';
import { ExamplesModal, ShareModal, TutorialModal } from './components/Modals';
import { PRESET_BACKGROUNDS } from './assets/backgrounds';
import { createSpriteFromTemplate } from './assets/sprites';
import { DEFAULT_SOUNDS, soundEngine } from './engine/sound';
import { runSpriteScriptsForEvent, type RuntimeContext } from './engine/interpreter';
import { EXAMPLE_PROJECTS } from './data/examples';
import type { Project, Sprite } from './types/project';

const STORAGE_KEY = 'codecanvas_saved_project_v1';
const TUTORIAL_SEEN_KEY = 'codecanvas_tutorial_seen_v1';

function createInitialProject(): Project {
  const cat = createSpriteFromTemplate('cat');
  return {
    id: `proj-${Date.now()}`,
    name: 'My First Project',
    sprites: [cat],
    activeSpriteId: cat.id,
    activeBackgroundId: PRESET_BACKGROUNDS[0].id,
    backgrounds: PRESET_BACKGROUNDS,
    variables: [{ id: 'var-score', name: 'score', value: 0, visible: false }],
    sounds: DEFAULT_SOUNDS,
    volume: 80,
    updatedAt: Date.now(),
  };
}

export function App() {
  const [project, setProject] = useState<Project>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Project;
        if (parsed && Array.isArray(parsed.sprites) && parsed.sprites.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore corrupt storage
    }
    return createInitialProject();
  });

  const [isRunning, setIsRunning] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [showExamples, setShowExamples] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showTutorial, setShowTutorial] = useState(() => {
    return !localStorage.getItem(TUTORIAL_SEEN_KEY);
  });
  const [askPrompt, setAskPrompt] = useState<string | null>(null);

  const projectRef = useRef(project);
  projectRef.current = project;

  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const pressedKeysRef = useRef<Set<string>>(new Set());
  const mousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastAnswerRef = useRef<string>('');
  const askResolverRef = useRef<((ans: string) => void) | null>(null);

  const activeSprite =
    project.sprites.find((s) => s.id === project.activeSpriteId) || project.sprites[0];

  const stopAll = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    soundEngine.stopAll();
    setIsRunning(false);
    setAskPrompt(null);
    if (askResolverRef.current) {
      askResolverRef.current('');
      askResolverRef.current = null;
    }
    setProject((prev) => ({
      ...prev,
      sprites: prev.sprites.map((s) => ({ ...s, speechBubble: null })),
    }));
  }, []);

  const createRuntimeContext = useCallback(
    (signal: AbortSignal): RuntimeContext => ({
      signal,
      getSprite: (id) => projectRef.current.sprites.find((s) => s.id === id),
      updateSprite: (id, updater) => {
        setProject((prev) => ({
          ...prev,
          sprites: prev.sprites.map((s) => (s.id === id ? updater(s) : s)),
        }));
      },
      getVariables: () => projectRef.current.variables,
      setVariable: (name, value, visible) => {
        setProject((prev) => {
          const exists = prev.variables.some((v) => v.name === name);
          if (exists) {
            return {
              ...prev,
              variables: prev.variables.map((v) =>
                v.name === name
                  ? { ...v, value, visible: visible !== undefined ? visible : v.visible }
                  : v
              ),
            };
          }
          return {
            ...prev,
            variables: [
              ...prev.variables,
              { id: `var-${Date.now()}`, name, value, visible: visible ?? true },
            ],
          };
        });
      },
      getSounds: () => projectRef.current.sounds,
      getVolume: () => projectRef.current.volume,
      setVolume: (vol) => setProject((prev) => ({ ...prev, volume: vol })),
      isKeyPressed: (key) => pressedKeysRef.current.has(key),
      isTouchingMouse: (spriteId) => {
        const s = projectRef.current.sprites.find((sp) => sp.id === spriteId);
        if (!s) return false;
        const dx = s.x - mousePosRef.current.x;
        const dy = s.y - mousePosRef.current.y;
        return Math.hypot(dx, dy) < 40 * (s.size / 100);
      },
      askQuestion: (question) =>
        new Promise((resolve) => {
          setAskPrompt(question);
          askResolverRef.current = resolve;
        }),
      getLastAnswer: () => lastAnswerRef.current,
      stopAll,
    }),
    [stopAll]
  );

  const handleRunFlag = useCallback(async () => {
    stopAll();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    setIsRunning(true);

    const ctx = createRuntimeContext(controller.signal);
    const spritesSnapshot = projectRef.current.sprites;

    await Promise.all(
      spritesSnapshot.map((s) => runSpriteScriptsForEvent(s, { type: 'flag' }, ctx))
    );

    if (!controller.signal.aborted) {
      setIsRunning(false);
    }
  }, [createRuntimeContext, stopAll]);

  const handleSpriteClick = useCallback(
    (spriteId: string) => {
      const sprite = projectRef.current.sprites.find((s) => s.id === spriteId);
      if (!sprite) return;
      if (!abortControllerRef.current) {
        abortControllerRef.current = new AbortController();
      }
      const ctx = createRuntimeContext(abortControllerRef.current.signal);
      runSpriteScriptsForEvent(sprite, { type: 'sprite_clicked' }, ctx);
    },
    [createRuntimeContext]
  );

  // Keyboard events for `when key pressed` and `key pressed?`
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (!pressedKeysRef.current.has(e.key)) {
        pressedKeysRef.current.add(e.key);
        if (!abortControllerRef.current) {
          abortControllerRef.current = new AbortController();
        }
        const ctx = createRuntimeContext(abortControllerRef.current.signal);
        projectRef.current.sprites.forEach((s) => {
          runSpriteScriptsForEvent(s, { type: 'key', key: e.key }, ctx);
        });
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      pressedKeysRef.current.delete(e.key);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [createRuntimeContext]);

  const handleResetStage = () => {
    stopAll();
    setProject((prev) => ({
      ...prev,
      sprites: prev.sprites.map((s) => ({
        ...s,
        x: 0,
        y: 0,
        direction: 90,
        size: 100,
        visible: true,
        costumeIndex: 0,
        speechBubble: null,
      })),
    }));
  };

  const handleSaveProject = () => {
    try {
      const toSave = { ...project, updatedAt: Date.now() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
      setSaveStatus('Saved!');
      setTimeout(() => setSaveStatus(null), 2000);
    } catch {
      setSaveStatus('Save failed');
    }
  };

  const handleNewProject = () => {
    stopAll();
    setProject(createInitialProject());
  };

  const handleSelectBackground = (bgId: string) => {
    setProject((prev) => ({ ...prev, activeBackgroundId: bgId }));
    if (abortControllerRef.current) {
      const ctx = createRuntimeContext(abortControllerRef.current.signal);
      projectRef.current.sprites.forEach((s) => {
        runSpriteScriptsForEvent(s, { type: 'backdrop' }, ctx);
      });
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#f4f7fb] overflow-hidden">
      <TopNav
        projectName={project.name}
        onProjectNameChange={(name) => setProject((prev) => ({ ...prev, name }))}
        onNewProject={handleNewProject}
        onSaveProject={handleSaveProject}
        onUndo={() => workspaceRef.current?.undo(false)}
        onRedo={() => workspaceRef.current?.undo(true)}
        onShare={() => setShowShare(true)}
        onOpenExamples={() => setShowExamples(true)}
        onOpenHelp={() => setShowTutorial(true)}
        saveStatus={saveStatus}
      />

      {/* Main 3-Panel Workspace (Left Toolbox + Centre Canvas via Blockly, Right Stage) */}
      <main className="flex-1 min-h-0 p-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
        <section className="lg:col-span-8 min-h-[380px] h-full">
          {activeSprite && (
            <BlocklyWorkspace
              projectId={project.id}
              spriteId={activeSprite.id}
              workspaceState={activeSprite.workspaceState}
              workspaceRef={workspaceRef}
              onChange={(state) => {
                setProject((prev) => ({
                  ...prev,
                  sprites: prev.sprites.map((s) =>
                    s.id === prev.activeSpriteId ? { ...s, workspaceState: state } : s
                  ),
                }));
              }}
            />
          )}
        </section>

        <section className="lg:col-span-4 min-h-0 h-full">
          <StagePanel
            sprites={project.sprites}
            activeSpriteId={project.activeSpriteId}
            onSelectSprite={(id) =>
              setProject((prev) => ({ ...prev, activeSpriteId: id }))
            }
            onAddSprite={(templateKey) => {
              const newSprite = createSpriteFromTemplate(templateKey, {
                x: Math.round((Math.random() - 0.5) * 120),
                y: Math.round((Math.random() - 0.5) * 80),
              });
              setProject((prev) => ({
                ...prev,
                sprites: [...prev.sprites, newSprite],
                activeSpriteId: newSprite.id,
              }));
            }}
            onUploadSprite={(name, dataUrl) => {
              const custom: Sprite = {
                id: `sprite-${Date.now()}`,
                name: name || 'Custom Sprite',
                x: 0,
                y: 0,
                direction: 90,
                size: 100,
                visible: true,
                costumeIndex: 0,
                costumes: [{ id: `c-${Date.now()}`, name: 'Costume 1', dataUrl }],
                workspaceState: null,
              };
              setProject((prev) => ({
                ...prev,
                sprites: [...prev.sprites, custom],
                activeSpriteId: custom.id,
              }));
            }}
            onDeleteSprite={(id) => {
              setProject((prev) => {
                const remaining = prev.sprites.filter((s) => s.id !== id);
                if (remaining.length === 0) return prev;
                return {
                  ...prev,
                  sprites: remaining,
                  activeSpriteId:
                    prev.activeSpriteId === id ? remaining[0].id : prev.activeSpriteId,
                };
              });
            }}
            onUpdateSprite={(id, patch) => {
              setProject((prev) => ({
                ...prev,
                sprites: prev.sprites.map((s) => (s.id === id ? { ...s, ...patch } : s)),
              }));
            }}
            backgrounds={project.backgrounds}
            activeBackgroundId={project.activeBackgroundId}
            onSelectBackground={handleSelectBackground}
            onUploadBackground={(name, dataUrl) => {
              const bg = {
                id: `bg-${Date.now()}`,
                name: name || 'Custom Backdrop',
                type: 'custom' as const,
                dataUrl,
              };
              setProject((prev) => ({
                ...prev,
                backgrounds: [...prev.backgrounds, bg],
                activeBackgroundId: bg.id,
              }));
            }}
            sounds={project.sounds}
            volume={project.volume}
            onVolumeChange={(vol) => {
              soundEngine.setVolume(vol);
              setProject((prev) => ({ ...prev, volume: vol }));
            }}
            onUploadSound={(name, dataUrl) => {
              setProject((prev) => ({
                ...prev,
                sounds: [
                  ...prev.sounds,
                  {
                    id: `snd-${Date.now()}`,
                    name: name || 'Custom Sound',
                    category: 'custom',
                    dataUrl,
                  },
                ],
              }));
            }}
            variables={project.variables}
            isRunning={isRunning}
            onRunFlag={handleRunFlag}
            onStopAll={stopAll}
            onResetStage={handleResetStage}
            onSpriteClick={handleSpriteClick}
            onStageMouseMove={(x, y) => {
              mousePosRef.current = { x, y };
            }}
            askPrompt={askPrompt}
            onSubmitAnswer={(ans) => {
              lastAnswerRef.current = ans;
              setAskPrompt(null);
              if (askResolverRef.current) {
                askResolverRef.current(ans);
                askResolverRef.current = null;
              }
            }}
          />
        </section>
      </main>

      <ExamplesModal
        open={showExamples}
        onClose={() => setShowExamples(false)}
        examples={EXAMPLE_PROJECTS}
        onSelectExample={(exProject) => {
          stopAll();
          setProject(exProject);
        }}
      />

      <ShareModal
        open={showShare}
        onClose={() => setShowShare(false)}
        project={project}
        onImportProject={(imported) => {
          stopAll();
          setProject(imported);
        }}
      />

      <TutorialModal
        open={showTutorial}
        onClose={() => {
          localStorage.setItem(TUTORIAL_SEEN_KEY, '1');
          setShowTutorial(false);
        }}
      />
    </div>
  );
}

export default App;
