import React from 'react';
import {
  Sparkles,
  FilePlus2,
  Save,
  Undo2,
  Redo2,
  Share2,
  HelpCircle,
  LayoutGrid,
} from 'lucide-react';

interface TopNavProps {
  projectName: string;
  onProjectNameChange: (name: string) => void;
  onNewProject: () => void;
  onSaveProject: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onShare: () => void;
  onOpenExamples: () => void;
  onOpenHelp: () => void;
  saveStatus: string | null;
}

export const TopNav: React.FC<TopNavProps> = ({
  projectName,
  onProjectNameChange,
  onNewProject,
  onSaveProject,
  onUndo,
  onRedo,
  onShare,
  onOpenExamples,
  onOpenHelp,
  saveStatus,
}) => {
  return (
    <header className="h-14 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white px-4 flex items-center justify-between shadow-md shrink-0">
      {/* Left: Logo + Project Name */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-xl backdrop-blur-sm">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <span className="font-extrabold tracking-tight text-lg">CodeCanvas</span>
        </div>

        <input
          type="text"
          value={projectName}
          onChange={(e) => onProjectNameChange(e.target.value)}
          aria-label="Project Name"
          className="bg-white/15 hover:bg-white/25 focus:bg-white focus:text-slate-800 text-white placeholder-white/70 px-3 py-1.5 rounded-xl text-sm font-semibold outline-none transition-all w-44 sm:w-56 border border-white/20"
        />

        {saveStatus && (
          <span className="hidden md:inline-block text-xs bg-emerald-400/25 text-emerald-100 px-2.5 py-1 rounded-full font-medium">
            {saveStatus}
          </span>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          onClick={onOpenExamples}
          className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-xs sm:text-sm px-3 py-1.5 rounded-xl shadow-sm transition-transform active:scale-95 cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4" />
          <span className="hidden sm:inline">Examples</span>
        </button>

        <button
          onClick={onNewProject}
          title="New Project"
          className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <FilePlus2 className="w-4 h-4" />
          <span className="hidden lg:inline">New</span>
        </button>

        <button
          onClick={onSaveProject}
          title="Save Project"
          className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span className="hidden lg:inline">Save</span>
        </button>

        <div className="h-5 w-px bg-white/25 mx-0.5" />

        <button
          onClick={onUndo}
          title="Undo"
          className="p-1.5 bg-white/15 hover:bg-white/25 rounded-xl transition-colors cursor-pointer"
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          onClick={onRedo}
          title="Redo"
          className="p-1.5 bg-white/15 hover:bg-white/25 rounded-xl transition-colors cursor-pointer"
        >
          <Redo2 className="w-4 h-4" />
        </button>

        <div className="h-5 w-px bg-white/25 mx-0.5" />

        <button
          onClick={onShare}
          title="Share / Export / Import JSON"
          className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          <span className="hidden md:inline">Share</span>
        </button>

        <button
          onClick={onOpenHelp}
          title="Interactive Tutorial & Help"
          className="p-1.5 bg-white/15 hover:bg-white/25 rounded-xl transition-colors cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
