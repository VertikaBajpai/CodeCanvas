import React, { useEffect, useRef } from 'react';
import * as Blockly from 'blockly';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { registerCodeCanvasBlocks } from '../blockly/blocks';
import { CODECANVAS_TOOLBOX } from '../blockly/toolbox';

interface BlocklyWorkspaceProps {
  projectId: string;
  spriteId: string;
  workspaceState: Record<string, unknown> | null;
  onChange: (state: Record<string, unknown>) => void;
  workspaceRef: React.MutableRefObject<Blockly.WorkspaceSvg | null>;
}

export const BlocklyWorkspace: React.FC<BlocklyWorkspaceProps> = ({
  projectId,
  spriteId,
  workspaceState,
  onChange,
  workspaceRef,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isLoadingRef = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const workspaceStateRef = useRef(workspaceState);
  workspaceStateRef.current = workspaceState;

  useEffect(() => {
    registerCodeCanvasBlocks();
    if (!containerRef.current) return;

    const ws = Blockly.inject(containerRef.current, {
      toolbox: CODECANVAS_TOOLBOX,
      grid: {
        spacing: 24,
        length: 3,
        colour: '#e2e8f0',
        snap: true,
      },
      zoom: {
        controls: false,
        wheel: true,
        startScale: 0.9,
        maxScale: 2,
        minScale: 0.4,
        scaleSpeed: 1.1,
      },
      trashcan: true,
      move: {
        scrollbars: true,
        drag: true,
        wheel: true,
      },
      renderer: 'zelos',
    });

    workspaceRef.current = ws;

    const handleChange = (event: Blockly.Events.Abstract) => {
      if (isLoadingRef.current || event.isUiEvent) return;
      const state = Blockly.serialization.workspaces.save(ws);
      onChangeRef.current(state);
    };

    ws.addChangeListener(handleChange);

    const resizeObserver = new ResizeObserver(() => {
      Blockly.svgResize(ws);
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      ws.removeChangeListener(handleChange);
      ws.dispose();
      workspaceRef.current = null;
    };
  }, [workspaceRef]);

  // Load workspace state only when switching sprites or loading a different project
  useEffect(() => {
    const ws = workspaceRef.current;
    if (!ws) return;
    isLoadingRef.current = true;
    try {
      ws.clear();
      const stateToLoad = workspaceStateRef.current;
      if (stateToLoad && Object.keys(stateToLoad).length > 0) {
        Blockly.serialization.workspaces.load(stateToLoad, ws);
      }
    } catch (err) {
      console.error('Failed to load workspace state:', err);
    } finally {
      isLoadingRef.current = false;
    }
  }, [projectId, spriteId, workspaceRef]);

  const handleZoomIn = () => workspaceRef.current?.zoomCenter(1);
  const handleZoomOut = () => workspaceRef.current?.zoomCenter(-1);
  const handleResetZoom = () => {
    const ws = workspaceRef.current;
    if (!ws) return;
    ws.setScale(0.9);
    ws.scrollCenter();
  };

  return (
    <div className="relative w-full h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />

      {/* Zoom & Reset Controls */}
      <div className="absolute bottom-4 right-16 z-10 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl p-1.5 shadow-md">
        <button
          onClick={handleZoomIn}
          title="Zoom In"
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          title="Zoom Out"
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleResetZoom}
          title="Reset Workspace View"
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
