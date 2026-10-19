import React from 'react';
import {
  BookOpen,
  BarChart3,
  UploadCloud,
  FileCheck2,
  Clock,
  Flame,
  CheckCircle2,
  FileText,
  Code2
} from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  overallPercentage: number;
  streakDays: number;
  totalStudyMinutes: number;
  hackerRankSolvedCount: number;
  onOpenTimer: () => void;
  onOpenSpec: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  overallPercentage,
  streakDays,
  totalStudyMinutes,
  hackerRankSolvedCount,
  onOpenTimer,
  onOpenSpec
}) => {
  const loggedHours = Math.round((totalStudyMinutes / 60) * 10) / 10;

  const tabs = [
    { id: 'roadmap', label: 'Curriculum Roadmap', icon: BookOpen },
    { id: 'analytics', label: 'Real-Time Analytics', icon: BarChart3 },
    { id: 'submissions', label: 'File Upload & Inspector', icon: UploadCloud },
    { id: 'hackerrank', label: 'HackerRank (30+)', icon: Code2, badge: `${hackerRankSolvedCount}/30` },
    { id: 'report', label: 'Progress Report', icon: FileCheck2 },
    { id: 'spec', label: 'PRD & Architecture', icon: FileText }
  ];

  return (
    <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar with branding and quick stats */}
        <div className="py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-b border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-blue-500/20">
              PY
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  24-Week Blueprint
                </span>
                <span className="text-xs text-slate-400">Python 3.12+ Ready</span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Python Developer Learning Path & Blueprint
              </h1>
            </div>
          </div>

          {/* Quick Stats Badges */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-slate-400">Streak:</span>
              <span className="font-semibold text-slate-200">{streakDays} Days</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-slate-400">Logged:</span>
              <span className="font-semibold text-slate-200">{loggedHours} hrs</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-400">HackerRank:</span>
              <span className="font-semibold text-slate-200">{hackerRankSolvedCount}/30</span>
            </div>

            <button
              onClick={onOpenTimer}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition-all font-medium cursor-pointer"
              title="Open Study Stopwatch"
            >
              <Clock className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span>Log Study</span>
            </button>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="py-2 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2 w-full max-w-md">
            <span>Overall Roadmap Progress</span>
            <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
            <span className="font-bold text-slate-200 min-w-8 text-right">{overallPercentage}%</span>
          </div>

          <button
            onClick={onOpenSpec}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View PRD & Architecture Spec</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2 scrollbar-none" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'spec') {
                    onOpenSpec();
                  } else {
                    setCurrentTab(tab.id);
                  }
                }}
                className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-blue-700 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
