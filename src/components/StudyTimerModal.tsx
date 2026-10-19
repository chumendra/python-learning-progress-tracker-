import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Clock, Check, X } from 'lucide-react';
import { BLUEPRINT_STEPS } from '../data/blueprintData.ts';

interface StudyTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogSession: (stepId: number, durationMinutes: number, topic: string) => void;
  defaultStepId: number;
}

export const StudyTimerModal: React.FC<StudyTimerModalProps> = ({
  isOpen,
  onClose,
  onLogSession,
  defaultStepId
}) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [selectedStep, setSelectedStep] = useState(defaultStepId);
  const [topic, setTopic] = useState('');
  const [manualMinutes, setManualMinutes] = useState('');

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  if (!isOpen) return null;

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSaveTimer = () => {
    const minutesToLog = Math.max(1, Math.round(seconds / 60));
    onLogSession(selectedStep, minutesToLog, topic || 'Roadmap Module Study');
    setSeconds(0);
    setIsActive(false);
    onClose();
  };

  const handleManualAdd = (mins: number) => {
    onLogSession(selectedStep, mins, topic || `Self-directed ${mins}m Session`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-5 text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">Study Velocity Stopwatch</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stopwatch Display */}
        <div className="text-center py-4 bg-slate-950 rounded-2xl border border-slate-800">
          <div className="text-5xl font-mono font-black text-white tracking-wider">
            {formatTime(seconds)}
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isActive ? 'Session in progress...' : 'Timer paused'}
          </p>

          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              onClick={() => setIsActive(!isActive)}
              className={`p-3 rounded-full font-bold cursor-pointer transition-all ${
                isActive
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'
              }`}
            >
              {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <button
              onClick={() => {
                setIsActive(false);
                setSeconds(0);
              }}
              className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Association Settings */}
        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Attribute to Blueprint Step:</label>
            <select
              value={selectedStep}
              onChange={(e) => setSelectedStep(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {BLUEPRINT_STEPS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.stepNumber}: {s.title} ({s.weeklyHours}h/wk target)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Topic or Focus Area:</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. OOP Inheritance & Abstract Classes"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {seconds > 30 && (
            <button
              onClick={handleSaveTimer}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-600/20"
            >
              <Check className="w-4 h-4" />
              <span>Log Stopwatch Time ({Math.max(1, Math.round(seconds / 60))} mins)</span>
            </button>
          )}

          {/* Quick manual logging presets */}
          <div className="pt-3 border-t border-slate-800">
            <span className="text-[11px] text-slate-400 block mb-2">Or quick-log completed hours:</span>
            <div className="flex gap-2">
              <button
                onClick={() => handleManualAdd(30)}
                className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
              >
                +30 min
              </button>
              <button
                onClick={() => handleManualAdd(60)}
                className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
              >
                +1 hour
              </button>
              <button
                onClick={() => handleManualAdd(120)}
                className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
              >
                +2 hours
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
