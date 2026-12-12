import React, { useRef, useState } from 'react';
import {
  Flag,
  Square,
  RotateCcw,
  Maximize2,
  Minimize2,
  Plus,
  Trash2,
  Upload,
  Volume2,
  Play,
  Image as ImageIcon,
  Users,
  Music,
  Eye,
  EyeOff,
} from 'lucide-react';
import type { Background, SoundItem, Sprite, Variable } from '../types/project';
import { SPRITE_TEMPLATES } from '../assets/sprites';
import { soundEngine } from '../engine/sound';

interface StagePanelProps {
  sprites: Sprite[];
  activeSpriteId: string;
  onSelectSprite: (id: string) => void;
  onAddSprite: (templateKey: string) => void;
  onUploadSprite: (name: string, dataUrl: string) => void;
  onDeleteSprite: (id: string) => void;
  onUpdateSprite: (id: string, patch: Partial<Sprite>) => void;
  backgrounds: Background[];
  activeBackgroundId: string;
  onSelectBackground: (id: string) => void;
  onUploadBackground: (name: string, dataUrl: string) => void;
  sounds: SoundItem[];
  volume: number;
  onVolumeChange: (vol: number) => void;
  onUploadSound: (name: string, dataUrl: string) => void;
  variables: Variable[];
  isRunning: boolean;
  onRunFlag: () => void;
  onStopAll: () => void;
  onResetStage: () => void;
  onSpriteClick: (spriteId: string) => void;
  onStageMouseMove: (normX: number, normY: number) => void;
  askPrompt: string | null;
  onSubmitAnswer: (answer: string) => void;
}

export const StagePanel: React.FC<StagePanelProps> = ({
  sprites,
  activeSpriteId,
  onSelectSprite,
  onAddSprite,
  onUploadSprite,
  onDeleteSprite,
  onUpdateSprite,
  backgrounds,
  activeBackgroundId,
  onSelectBackground,
  onUploadBackground,
  sounds,
  volume,
  onVolumeChange,
  onUploadSound,
  variables,
  isRunning,
  onRunFlag,
  onStopAll,
  onResetStage,
  onSpriteClick,
  onStageMouseMove,
  askPrompt,
  onSubmitAnswer,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState<'sprites' | 'backgrounds' | 'sounds'>('sprites');
  const [showSpritePicker, setShowSpritePicker] = useState(false);
  const [answerInput, setAnswerInput] = useState('');
  const stageRef = useRef<HTMLDivElement>(null);

  const activeBackground =
    backgrounds.find((b) => b.id === activeBackgroundId) || backgrounds[0];
  const activeSprite = sprites.find((s) => s.id === activeSpriteId) || sprites[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width) * 480 - 240;
    const normY = 180 - ((e.clientY - rect.top) / rect.height) * 360;
    onStageMouseMove(normX, normY);
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    cb: (name: string, dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        cb(file.name.replace(/\.[^/.]+$/, ''), reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitAnswer(answerInput);
    setAnswerInput('');
  };

  return (
    <div
      className={`flex flex-col gap-3 h-full ${
        isFullscreen
          ? 'fixed inset-0 z-50 bg-slate-100 p-4'
          : 'w-full'
      }`}
    >
      {/* Stage Controls */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={onRunFlag}
            title="Run (Green Flag)"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
              isRunning
                ? 'bg-emerald-500 text-white shadow-md scale-105'
                : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-700'
            }`}
          >
            <Flag className="w-4 h-4 fill-current" />
            <span>Play</span>
          </button>

          <button
            onClick={onStopAll}
            title="Stop All"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-sm bg-rose-100 hover:bg-rose-200 text-rose-700 transition-colors cursor-pointer"
          >
            <Square className="w-4 h-4 fill-current" />
            <span>Stop</span>
          </button>

          <button
            onClick={onResetStage}
            title="Reset Stage"
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => setIsFullscreen((v) => !v)}
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Stage'}
          className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Live Stage Canvas */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        className={`relative w-full aspect-[4/3] bg-white rounded-2xl shadow-sm border-2 border-slate-200 overflow-hidden select-none ${
          isFullscreen ? 'max-h-[70vh] mx-auto max-w-[93vh]' : ''
        }`}
        style={{
          backgroundImage: activeBackground ? `url("${activeBackground.dataUrl}")` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Visible Variable Monitors */}
        <div className="absolute top-2.5 left-2.5 z-20 flex flex-wrap gap-1.5 pointer-events-none">
          {variables
            .filter((v) => v.visible)
            .map((v) => (
              <div
                key={v.id}
                className="bg-white/90 backdrop-blur-sm border border-orange-300 rounded-lg px-2.5 py-1 text-xs font-bold shadow-sm flex items-center gap-1.5"
              >
                <span className="text-slate-600">{v.name}:</span>
                <span className="bg-orange-500 text-white px-1.5 py-0.5 rounded-md">
                  {String(v.value)}
                </span>
              </div>
            ))}
        </div>

        {/* Sprites */}
        {sprites.map((sprite) => {
          if (!sprite.visible) return null;
          const leftPct = ((sprite.x + 240) / 480) * 100;
          const topPct = ((180 - sprite.y) / 360) * 100;
          const costume = sprite.costumes[sprite.costumeIndex] || sprite.costumes[0];
          const rotationDeg = sprite.direction - 90;

          return (
            <div
              key={sprite.id}
              onClick={() => onSpriteClick(sprite.id)}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: `translate(-50%, -50%) scale(${sprite.size / 100})`,
              }}
              className="absolute z-10 cursor-pointer transition-all duration-75"
            >
              {/* Speech / Thought Bubble */}
              {sprite.speechBubble && (
                <div
                  className={`absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 text-xs font-bold shadow-md border ${
                    sprite.speechBubble.type === 'think'
                      ? 'bg-purple-50 border-purple-300 text-purple-900 rounded-full'
                      : 'bg-white border-slate-300 text-slate-800 rounded-2xl'
                  }`}
                >
                  {sprite.speechBubble.text}
                </div>
              )}

              {costume && (
                <img
                  src={costume.dataUrl}
                  alt={sprite.name}
                  draggable={false}
                  style={{ transform: `rotate(${rotationDeg}deg)` }}
                  className="w-16 h-16 object-contain pointer-events-none drop-shadow-sm"
                />
              )}
            </div>
          );
        })}

        {/* Ask & Wait Prompt */}
        {askPrompt !== null && (
          <form
            onSubmit={handleAnswerSubmit}
            className="absolute bottom-3 left-3 right-3 z-30 bg-white/95 backdrop-blur-md border-2 border-sky-400 rounded-xl p-2.5 shadow-lg flex flex-col gap-1.5"
          >
            <label className="text-xs font-bold text-sky-700">{askPrompt}</label>
            <div className="flex gap-2">
              <input
                type="text"
                autoFocus
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                placeholder="Type your answer..."
                className="flex-1 text-sm px-3 py-1.5 rounded-lg border border-slate-300 outline-none focus:border-sky-500"
              />
              <button
                type="submit"
                className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
              >
                Send
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Bottom Tabs: Sprites / Backgrounds / Sounds */}
      {!isFullscreen && (
        <div className="flex-1 min-h-0 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          <div className="flex border-b border-slate-200 bg-slate-50/70 p-1 gap-1">
            <button
              onClick={() => setActiveTab('sprites')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'sprites'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Sprites
            </button>
            <button
              onClick={() => setActiveTab('backgrounds')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'backgrounds'
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Backdrops
            </button>
            <button
              onClick={() => setActiveTab('sounds')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'sounds'
                  ? 'bg-white text-pink-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              Sounds
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {/* SPRITES TAB */}
            {activeTab === 'sprites' && (
              <div className="flex flex-col gap-3">
                {/* Active Sprite Properties */}
                {activeSprite && (
                  <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200 grid grid-cols-2 gap-2 text-xs">
                    <div className="col-span-2 flex items-center gap-2">
                      <span className="font-bold text-slate-500">Name:</span>
                      <input
                        type="text"
                        value={activeSprite.name}
                        onChange={(e) =>
                          onUpdateSprite(activeSprite.id, { name: e.target.value })
                        }
                        className="flex-1 bg-white border border-slate-200 rounded-lg px-2 py-1 font-semibold text-slate-700 outline-none focus:border-indigo-400"
                      />
                      <button
                        onClick={() =>
                          onUpdateSprite(activeSprite.id, { visible: !activeSprite.visible })
                        }
                        title={activeSprite.visible ? 'Hide Sprite' : 'Show Sprite'}
                        className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        {activeSprite.visible ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                    <label className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-500">X:</span>
                      <input
                        type="number"
                        value={Math.round(activeSprite.x)}
                        onChange={(e) =>
                          onUpdateSprite(activeSprite.id, { x: Number(e.target.value) })
                        }
                        className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1"
                      />
                    </label>
                    <label className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-500">Y:</span>
                      <input
                        type="number"
                        value={Math.round(activeSprite.y)}
                        onChange={(e) =>
                          onUpdateSprite(activeSprite.id, { y: Number(e.target.value) })
                        }
                        className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1"
                      />
                    </label>
                    <label className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-500">Size:</span>
                      <input
                        type="number"
                        min={10}
                        max={300}
                        value={activeSprite.size}
                        onChange={(e) =>
                          onUpdateSprite(activeSprite.id, { size: Number(e.target.value) })
                        }
                        className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1"
                      />
                    </label>
                    <button
                      onClick={() =>
                        onUpdateSprite(activeSprite.id, {
                          costumeIndex:
                            (activeSprite.costumeIndex + 1) % activeSprite.costumes.length,
                        })
                      }
                      className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-lg px-2 py-1 transition-colors cursor-pointer"
                    >
                      Costume {activeSprite.costumeIndex + 1}/{activeSprite.costumes.length}
                    </button>
                  </div>
                )}

                {/* Sprite List */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Characters ({sprites.length})
                  </span>
                  <div className="flex items-center gap-1.5">
                    <label className="flex items-center gap-1 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-lg cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, onUploadSprite)}
                      />
                    </label>
                    <button
                      onClick={() => setShowSpritePicker((v) => !v)}
                      className="flex items-center gap-1 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1 rounded-lg cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </div>

                {showSpritePicker && (
                  <div className="grid grid-cols-4 gap-2 bg-indigo-50/70 p-2 rounded-xl border border-indigo-200">
                    {SPRITE_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.key}
                        onClick={() => {
                          onAddSprite(tpl.key);
                          setShowSpritePicker(false);
                        }}
                        className="flex flex-col items-center p-1.5 bg-white hover:bg-indigo-100 rounded-xl border border-indigo-100 transition-colors cursor-pointer"
                      >
                        <img
                          src={tpl.costumes[0].dataUrl}
                          alt={tpl.name}
                          className="w-9 h-9 object-contain"
                        />
                        <span className="text-[11px] font-bold text-slate-700 mt-1">
                          {tpl.name}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2">
                  {sprites.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => onSelectSprite(s.id)}
                      className={`relative group flex flex-col items-center p-2 rounded-xl border-2 cursor-pointer transition-all ${
                        s.id === activeSpriteId
                          ? 'border-indigo-500 bg-indigo-50/60 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      {sprites.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteSprite(s.id);
                          }}
                          title="Delete Sprite"
                          className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 p-1 rounded-md bg-rose-100 text-rose-600 hover:bg-rose-200 transition-opacity cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                      <img
                        src={(s.costumes[s.costumeIndex] || s.costumes[0])?.dataUrl}
                        alt={s.name}
                        className="w-10 h-10 object-contain"
                      />
                      <span className="text-xs font-bold text-slate-700 mt-1 truncate max-w-full">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* BACKGROUNDS TAB */}
            {activeTab === 'backgrounds' && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Stage Backdrops
                  </span>
                  <label className="flex items-center gap-1 text-xs font-bold bg-purple-100 hover:bg-purple-200 text-purple-700 px-2.5 py-1 rounded-lg cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, onUploadBackground)}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {backgrounds.map((bg) => (
                    <button
                      key={bg.id}
                      onClick={() => onSelectBackground(bg.id)}
                      className={`flex flex-col overflow-hidden rounded-xl border-2 text-left transition-all cursor-pointer ${
                        bg.id === activeBackgroundId
                          ? 'border-purple-500 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div
                        className="w-full h-16 bg-cover bg-center"
                        style={{ backgroundImage: `url("${bg.dataUrl}")` }}
                      />
                      <span className="text-xs font-bold text-slate-700 px-2 py-1 truncate w-full bg-white">
                        {bg.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SOUNDS TAB */}
            {activeTab === 'sounds' && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 bg-pink-50/70 p-2.5 rounded-xl border border-pink-200">
                  <div className="flex items-center gap-2 flex-1">
                    <Volume2 className="w-4 h-4 text-pink-600" />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={volume}
                      onChange={(e) => onVolumeChange(Number(e.target.value))}
                      className="flex-1 accent-pink-500"
                    />
                    <span className="text-xs font-bold text-pink-700 w-8 text-right">
                      {volume}%
                    </span>
                  </div>
                  <label className="flex items-center gap-1 text-xs font-bold bg-pink-600 hover:bg-pink-700 text-white px-2.5 py-1 rounded-lg cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Upload
                    <input
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, onUploadSound)}
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-1.5">
                  {sounds.map((snd) => (
                    <div
                      key={snd.id}
                      className="flex items-center justify-between p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-800">{snd.name}</p>
                        <p className="text-[10px] font-semibold uppercase text-slate-400">
                          {snd.category}
                        </p>
                      </div>
                      <button
                        onClick={() => soundEngine.playSound(snd)}
                        className="p-1.5 rounded-lg bg-pink-100 hover:bg-pink-200 text-pink-700 transition-colors cursor-pointer"
                        title="Play Sound"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
