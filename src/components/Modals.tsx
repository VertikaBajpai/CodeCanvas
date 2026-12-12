import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Upload, Copy, Check, Sparkles, ArrowRight, Play } from 'lucide-react';
import type { Project } from '../types/project';

export interface ExampleProjectMeta {
  id: string;
  title: string;
  description: string;
  emoji: string;
  color: string;
  build: () => Project;
}

interface ExamplesModalProps {
  open: boolean;
  onClose: () => void;
  examples: ExampleProjectMeta[];
  onSelectExample: (project: Project) => void;
}

export const ExamplesModal: React.FC<ExamplesModalProps> = ({
  open,
  onClose,
  examples,
  onSelectExample,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden"
          >
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-indigo-50 to-purple-50">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-6 h-6 text-indigo-600" />
                <div>
                  <h2 className="text-lg font-extrabold text-slate-800">
                    Example Projects Gallery
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pick any project to open, play, and customize!
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-white text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {examples.map((ex) => (
                <button
                  key={ex.id}
                  onClick={() => {
                    onSelectExample(ex.build());
                    onClose();
                  }}
                  className="group text-left p-4 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all bg-white flex items-start gap-3.5 cursor-pointer"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${ex.color} flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform`}
                  >
                    {ex.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600">
                      {ex.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {ex.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 mt-2">
                      <Play className="w-3 h-3 fill-current" /> Open Project
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  project: Project;
  onImportProject: (project: Project) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  open,
  onClose,
  project,
  onImportProject,
}) => {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const jsonString = JSON.stringify(project, null, 2);

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.toLowerCase().replace(/\s+/g, '-') || 'codecanvas-project'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.sprites)) {
          throw new Error('Invalid CodeCanvas project file.');
        }
        onImportProject(parsed);
        setError(null);
        onClose();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-800">
                Share & Backup Project
              </h2>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Export your project as a JSON file to share with friends, or import a saved project.
            </p>

            <div className="flex gap-2">
              <button
                onClick={handleDownload}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 rounded-xl cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Export JSON
              </button>
              <button
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm py-2.5 rounded-xl cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy JSON'}
              </button>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <label className="flex items-center justify-center gap-2 w-full border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-2xl py-4 text-sm font-bold text-slate-600 hover:text-indigo-600 cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                Import Project (.json)
                <input
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={handleImportFile}
                />
              </label>
              {error && <p className="text-xs text-rose-600 font-semibold mt-2">{error}</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface TutorialModalProps {
  open: boolean;
  onClose: () => void;
}

const TUTORIAL_STEPS = [
  {
    title: 'Welcome to CodeCanvas! 🎨',
    body: 'CodeCanvas lets you build animations, stories, and games by snapping colourful blocks together—no typing code required!',
  },
  {
    title: '1. Pick a Category & Drag Blocks 🧩',
    body: 'On the left, click any colourful category (like Events, Motion, or Looks) and drag blocks into the big central workspace.',
  },
  {
    title: '2. Start with a Yellow Event Block 🚩',
    body: 'Drag "when 🚩 clicked" from Events, then snap "move 10 steps" and "turn 15 degrees" underneath it inside a "repeat 10 times" loop!',
  },
  {
    title: '3. Click Play & Watch the Stage! ✨',
    body: 'Click the green Play button above the stage on the right to watch your character come to life. You can also add more sprites, backgrounds, and sounds below the stage.',
  },
];

export const TutorialModal: React.FC<TutorialModalProps> = ({ open, onClose }) => {
  const [step, setStep] = useState(0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                Step {step + 1} of {TUTORIAL_STEPS.length}
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-800">
                {TUTORIAL_STEPS[step].title}
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {TUTORIAL_STEPS[step].body}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-1.5">
                {TUTORIAL_STEPS.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 rounded-full transition-all ${
                      idx === step ? 'w-6 bg-indigo-600' : 'w-2 bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              {step < TUTORIAL_STEPS.length - 1 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-4 py-2 rounded-xl cursor-pointer"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setStep(0);
                    onClose();
                  }}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-4 py-2 rounded-xl cursor-pointer"
                >
                  Start Creating!
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
