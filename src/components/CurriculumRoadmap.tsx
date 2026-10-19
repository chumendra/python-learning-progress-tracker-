import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Target,
  Clock,
  Layers,
  Sparkles,
  ArrowRight,
  Upload,
  BookOpen,
  FolderGit2,
  Code
} from 'lucide-react';
import { StepDefinition } from '../types/blueprint.ts';
import confetti from 'canvas-confetti';

interface CurriculumRoadmapProps {
  steps: StepDefinition[];
  activeStepId: number;
  setActiveStepId: (id: number) => void;
  completedTaskIds: Set<string>;
  onToggleTask: (taskId: string) => void;
  onSelectProjectForUpload: (stepId: number, projectKey: string) => void;
}

export const CurriculumRoadmap: React.FC<CurriculumRoadmapProps> = ({
  steps,
  activeStepId,
  setActiveStepId,
  completedTaskIds,
  onToggleTask,
  onSelectProjectForUpload
}) => {
  const [activeTab, setActiveTab] = useState<'modules' | 'resources' | 'timeline'>('modules');

  const currentStep = steps.find((s) => s.id === activeStepId) || steps[0];

  const handleTaskToggle = (taskId: string) => {
    onToggleTask(taskId);
    // If completing the last task of current step, trigger confetti
    const remainingTasks = currentStep.tasks.filter(
      (t) => t.id !== taskId && !completedTaskIds.has(t.id)
    );
    if (remainingTasks.length === 0 && !completedTaskIds.has(taskId)) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const getStepProgress = (step: StepDefinition) => {
    const total = step.tasks.length;
    const completed = step.tasks.filter((t) => completedTaskIds.has(t.id)).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  return (
    <div className="space-y-6">
      {/* 5-Step Progressive Mastery Framework Header & Cards (Page 2 Reference) */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              Curriculum Architecture
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
              5-Step Progressive Mastery Framework
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-xs sm:text-right">
            A structured, 5-stage strategic roadmap from syntax fundamentals to job-ready portfolio architecture.
          </p>
        </div>

        {/* 5 Cards Row (Exact replica of PDF page 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {steps.map((step) => {
            const isSelected = step.id === activeStepId;
            const progress = getStepProgress(step);
            const isDone = progress === 100;

            return (
              <button
                key={step.id}
                onClick={() => setActiveStepId(step.id)}
                className={`text-left p-4 rounded-xl transition-all cursor-pointer border relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-800/90 border-blue-500 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500/30'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50'
                }`}
              >
                {/* Top Step Pill & Progress */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: `${step.color}15`,
                        color: step.color,
                        border: `1px solid ${step.color}30`
                      }}
                    >
                      {step.stepNumber}
                    </span>
                    {isDone ? (
                      <span className="flex items-center text-[10px] text-emerald-400 font-semibold gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> 100%
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-medium">
                        {progress}%
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-sm text-white line-clamp-1">
                    {step.title.replace(/^Python /, '').replace(/ \(OOP\)/, '')}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {step.focus}
                  </p>
                </div>

                {/* Bottom Week Label */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-medium text-slate-300">{step.weeks}</span>
                  <span className="text-slate-500">{step.weeklyHours}h/wk</span>
                </div>

                {/* Progress bar under card */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: isDone ? '#10b981' : step.color
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Step Detailed View */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        {/* Step Banner */}
        <div className="p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider"
                  style={{
                    backgroundColor: `${currentStep.color}20`,
                    color: currentStep.color,
                    border: `1px solid ${currentStep.color}40`
                  }}
                >
                  {currentStep.stepNumber} • {currentStep.weeks}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Commitment: {currentStep.weeklyHours} Hours / week
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {currentStep.title}
              </h2>
              <p className="text-sm text-slate-300 mt-1 flex items-center gap-2">
                <span className="font-semibold text-slate-200">Core Focus:</span>
                <span>{currentStep.focus}</span>
              </p>
            </div>

            {/* Milestone Card */}
            <div className="bg-slate-900 border border-slate-700/80 rounded-xl p-4 md:max-w-xs shadow-md">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">
                <Target className="w-4 h-4 text-blue-400" />
                <span>Milestone Target</span>
              </div>
              <p className="text-sm font-semibold text-slate-100">
                {currentStep.milestoneTarget}
              </p>
              <div className="mt-2 text-xs text-slate-400 flex items-center justify-between">
                <span>Step Progress:</span>
                <span className="font-bold text-white">{getStepProgress(currentStep)}% Complete</span>
              </div>
            </div>
          </div>

          {/* 6 Core Pillars for Step 2 */}
          {currentStep.corePillars && (
            <div className="mt-5 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>6 Core Pillars of OOP</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentStep.corePillars.map((pillar, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sub Navigation */}
          <div className="flex gap-2 mt-6">
            <button
              onClick={() => setActiveTab('modules')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'modules'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-800/60'
              }`}
            >
              Required Modules & Deliverables ({currentStep.tasks.length})
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'resources'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-800/60'
              }`}
            >
              Learning Resources ({currentStep.resources.length})
            </button>
            <button
              onClick={() => setActiveTab('timeline')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'timeline'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-800/60'
              }`}
            >
              24-Week Timeline Guide
            </button>
          </div>
        </div>

        {/* Tab Body */}
        <div className="p-6">
          {activeTab === 'modules' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
                <span>Check off modules and projects as you finish them:</span>
                <span>
                  {currentStep.tasks.filter((t) => completedTaskIds.has(t.id)).length} of{' '}
                  {currentStep.tasks.length} completed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentStep.tasks.map((task) => {
                  const isChecked = completedTaskIds.has(task.id);
                  const isProject = task.category === 'project';
                  const isPractice = task.category === 'practice';
                  const isBranding = task.category === 'branding';

                  return (
                    <div
                      key={task.id}
                      className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                        isChecked
                          ? 'bg-slate-950/80 border-emerald-900/60'
                          : isProject
                          ? 'bg-slate-900/90 border-blue-900/50 hover:border-blue-700/60'
                          : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <button
                            onClick={() => handleTaskToggle(task.id)}
                            className="mt-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer flex-shrink-0"
                            aria-label={`Toggle ${task.title}`}
                          >
                            {isChecked ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            ) : (
                              <Circle className="w-5 h-5 text-slate-500 hover:text-slate-300" />
                            )}
                          </button>

                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4
                                className={`text-sm font-semibold ${
                                  isChecked ? 'line-through text-slate-400' : 'text-white'
                                }`}
                              >
                                {task.title}
                              </h4>
                              {isProject && (
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                  Deliverable Project
                                </span>
                              )}
                              {isPractice && (
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                  Practice Target
                                </span>
                              )}
                              {isBranding && (
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                                  GitHub Branding
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                              {task.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Bottom action for projects */}
                      {isProject && (
                        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                          <span className="text-[11px] text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Est: {task.estimatedHours} hrs
                          </span>
                          <button
                            onClick={() => onSelectProjectForUpload(currentStep.id, task.id)}
                            className="flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload / Inspect Code</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Core curated video playlists, documentation, and practice platforms recommended in the blueprint:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentStep.resources.map((res, i) => (
                  <a
                    key={i}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900/60 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span className="font-semibold text-blue-400 uppercase tracking-wider text-[10px]">
                          {res.creator} • {res.type}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 group-hover:text-blue-400 transition-colors" />
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                        {res.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {res.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-2 border-t border-slate-800/60 text-xs text-blue-400 flex items-center gap-1">
                      <span>Launch Learning Resource</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 border-b border-slate-800 text-slate-300 uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="py-3 px-4">Phase</th>
                      <th className="py-3 px-4">Weeks</th>
                      <th className="py-3 px-4">Primary Focus</th>
                      <th className="py-3 px-4 text-right">Weekly Commitment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr className={activeStepId === 1 ? 'bg-blue-900/20 text-white font-medium' : ''}>
                      <td className="py-3 px-4 font-bold text-blue-400">Step 1: Basics</td>
                      <td className="py-3 px-4">Weeks 1–4</td>
                      <td className="py-3 px-4">Syntax, Loops, HackerRank Track</td>
                      <td className="py-3 px-4 text-right">8–10 Hours / week</td>
                    </tr>
                    <tr className={activeStepId === 2 ? 'bg-purple-900/20 text-white font-medium' : ''}>
                      <td className="py-3 px-4 font-bold text-purple-400">Step 2: OOP</td>
                      <td className="py-3 px-4">Weeks 5–8</td>
                      <td className="py-3 px-4">Classes, Bank & Student Systems</td>
                      <td className="py-3 px-4 text-right">10 Hours / week</td>
                    </tr>
                    <tr className={activeStepId === 3 ? 'bg-emerald-900/20 text-white font-medium' : ''}>
                      <td className="py-3 px-4 font-bold text-emerald-400">Step 3: Files & Errors</td>
                      <td className="py-3 px-4">Weeks 9–12</td>
                      <td className="py-3 px-4">CSV/JSON, Pipeline Script</td>
                      <td className="py-3 px-4 text-right">8 Hours / week</td>
                    </tr>
                    <tr className={activeStepId === 4 ? 'bg-amber-900/20 text-white font-medium' : ''}>
                      <td className="py-3 px-4 font-bold text-amber-400">Step 4: Ecosystem</td>
                      <td className="py-3 px-4">Weeks 13–18</td>
                      <td className="py-3 px-4">Pandas, BS4, Flask REST API</td>
                      <td className="py-3 px-4 text-right">12 Hours / week</td>
                    </tr>
                    <tr className={activeStepId === 5 ? 'bg-cyan-900/20 text-white font-medium' : ''}>
                      <td className="py-3 px-4 font-bold text-cyan-400">Step 5: Portfolio</td>
                      <td className="py-3 px-4">Weeks 19–24</td>
                      <td className="py-3 px-4">Advanced Apps, GitHub Polish</td>
                      <td className="py-3 px-4 text-right">15 Hours / week</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Motivational callout matching Page 10 */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-900/50 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      Consistency Beats Intensity
                    </h4>
                    <p className="text-xs text-slate-300">
                      Follow the 5-step roadmap, build real-world projects, and publish your code daily.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded bg-blue-600/30 text-blue-300 border border-blue-500/30 whitespace-nowrap">
                  PYTHON 3.12+ READY
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
