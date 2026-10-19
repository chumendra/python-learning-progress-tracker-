import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Clock,
  Award,
  CheckCircle2,
  FolderGit2,
  Cpu,
  Layers,
  Sparkles,
  Database,
  ArrowUpRight
} from 'lucide-react';
import { StepDefinition, SubmissionRecord } from '../types/blueprint.ts';
import { calculateRadarSkills, calculateWeeklyVelocity } from '../utils/calculator.ts';

interface AnalyticsDashboardProps {
  steps: StepDefinition[];
  completedTaskIds: Set<string>;
  totalStudyMinutes: number;
  hackerRankSolvedCount: number;
  submissions: SubmissionRecord[];
  activeStepId: number;
  isCloudSynced: boolean;
  onNavigateToUpload: () => void;
  onNavigateToHackerRank: () => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  steps,
  completedTaskIds,
  totalStudyMinutes,
  hackerRankSolvedCount,
  submissions,
  activeStepId,
  isCloudSynced,
  onNavigateToUpload,
  onNavigateToHackerRank
}) => {
  const currentStep = steps.find((s) => s.id === activeStepId) || steps[0];

  const stepBreakdown = steps.map((step) => {
    const total = step.tasks.length;
    const completed = step.tasks.filter((t) => completedTaskIds.has(t.id)).length;
    return {
      stepId: step.id,
      title: step.title,
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
      color: step.color
    };
  });

  const radarSkills = calculateRadarSkills(
    stepBreakdown,
    hackerRankSolvedCount,
    submissions.length
  );

  const velocity = calculateWeeklyVelocity(
    totalStudyMinutes,
    currentStep.weeklyHours
  );

  // SVG Radar chart calculation
  const renderRadarChart = () => {
    const size = 300;
    const center = size / 2;
    const radius = 100;
    const count = radarSkills.length;
    const angleStep = (Math.PI * 2) / count;

    // Helper to get coordinates
    const getCoords = (value: number, index: number) => {
      const angle = index * angleStep - Math.PI / 2;
      const r = (value / 100) * radius;
      return {
        x: center + r * Math.cos(angle),
        y: center + r * Math.sin(angle)
      };
    };

    // Concentric polygons for background grid
    const levels = [0.25, 0.5, 0.75, 1.0];

    // Data points polygon
    const points = radarSkills
      .map((skill, i) => {
        const c = getCoords(skill.score, i);
        return `${c.x},${c.y}`;
      })
      .join(' ');

    return (
      <div className="flex flex-col items-center justify-center p-2">
        <svg width={size} height={size} className="overflow-visible">
          {/* Concentric grid circles */}
          {levels.map((lvl, idx) => (
            <polygon
              key={idx}
              points={radarSkills
                .map((_, i) => {
                  const angle = i * angleStep - Math.PI / 2;
                  const r = lvl * radius;
                  return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
                })
                .join(' ')}
              fill="none"
              stroke="#334155"
              strokeDasharray={lvl === 1 ? 'none' : '3 3'}
              strokeWidth="1"
            />
          ))}

          {/* Radial axis lines */}
          {radarSkills.map((_, i) => {
            const c = getCoords(100, i);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={c.x}
                y2={c.y}
                stroke="#334155"
                strokeWidth="1"
              />
            );
          })}

          {/* Filled radar data shape */}
          <polygon
            points={points}
            fill="rgba(59, 130, 246, 0.35)"
            stroke="#3b82f6"
            strokeWidth="2.5"
            className="transition-all duration-700 ease-out"
          />

          {/* Markers and Labels */}
          {radarSkills.map((skill, i) => {
            const c = getCoords(skill.score, i);
            const labelCoord = getCoords(118, i);
            return (
              <g key={i}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r="4"
                  fill="#60a5fa"
                  stroke="#1e3a8a"
                  strokeWidth="2"
                />
                <text
                  x={labelCoord.x}
                  y={labelCoord.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#94a3b8"
                  fontSize="10"
                  fontWeight="600"
                  className="select-none"
                >
                  {skill.subject} ({skill.score}%)
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  // Required Portfolio Matrix from Page 7
  const beginnerProjects = [
    { title: 'CLI To-Do App', req: 'CRUD with local persistence', status: completedTaskIds.has('s5-t1') },
    { title: 'Calculator', req: 'Functions & boundary tests', status: completedTaskIds.has('s5-t2') },
    { title: 'Number Guessing Game', req: 'Logic control flow', status: completedTaskIds.has('s5-t3') }
  ];

  const advancedProjects = [
    { title: 'Automated Web Scraper', req: 'Dynamic scraping with BS4', status: completedTaskIds.has('s5-t4') },
    { title: 'Full REST API', req: 'Auth & database integration', status: completedTaskIds.has('s5-t5') },
    { title: 'Data Processing Pipeline', req: 'Automated ETL scripts', status: completedTaskIds.has('s5-t6') }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner with Real-Time Database Indicator */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              Real-Time Analytics Engine
            </span>
            <div className="flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <Database className="w-3 h-3 animate-pulse" />
              <span>{isCloudSynced ? 'Cloud Firestore Synchronized' : 'Offline Cache Active'}</span>
            </div>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
            Progress Intelligence & Velocity Analytics
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onNavigateToUpload}
            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>Submit Deliverable</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Stat Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Velocity */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Weekly Study Velocity</span>
            <Clock className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{velocity.loggedHours} hrs</span>
            <span className="text-xs text-slate-500">/ {velocity.targetHours}h target</span>
          </div>
          <div className="mt-3 bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full ${velocity.isOnTrack ? 'bg-emerald-400' : 'bg-amber-400'}`}
              style={{ width: `${velocity.percentage}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            {velocity.isOnTrack ? '✓ On track for active week' : 'Needs attention to meet weekly blueprint target'}
          </p>
        </div>

        {/* Card 2: HackerRank 30+ */}
        <div
          onClick={onNavigateToHackerRank}
          className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md hover:border-slate-700 cursor-pointer transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>HackerRank Milestone</span>
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{hackerRankSolvedCount}</span>
            <span className="text-xs text-slate-500">/ 30+ problems</span>
          </div>
          <div className="mt-3 bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full"
              style={{ width: `${Math.min(100, (hackerRankSolvedCount / 30) * 100)}%` }}
            />
          </div>
          <p className="text-[11px] text-indigo-300 mt-2 flex items-center gap-1">
            <span>Click to manage challenge logs</span>
            <ArrowUpRight className="w-3 h-3" />
          </p>
        </div>

        {/* Card 3: Code Artifacts */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Verified Code Submissions</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{submissions.length}</span>
            <span className="text-xs text-slate-500">deliverables</span>
          </div>
          <div className="mt-3 bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${Math.min(100, (submissions.length / 6) * 100)}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Average PEP 8: {submissions.length > 0 ? Math.round(submissions.reduce((a, b) => a + b.metrics.pep8Score, 0) / submissions.length) : 0} pts
          </p>
        </div>

        {/* Card 4: Portfolio Readiness */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>GitHub Portfolio Index</span>
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">
              {Math.round(
                ((beginnerProjects.filter((p) => p.status).length +
                  advancedProjects.filter((p) => p.status).length) /
                  6) *
                  100
              )}%
            </span>
            <span className="text-xs text-slate-500">6 Core Projects</span>
          </div>
          <div className="mt-3 bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full bg-cyan-500 rounded-full"
              style={{
                width: `${
                  ((beginnerProjects.filter((p) => p.status).length +
                    advancedProjects.filter((p) => p.status).length) /
                    6) *
                  100
                }%`
              }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            {beginnerProjects.filter((p) => p.status).length + advancedProjects.filter((p) => p.status).length} / 6 projects ready for commit
          </p>
        </div>
      </div>

      {/* Main Grid: 5-Stage Breakdown vs Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: 5-Stage Progress Bars (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Stage-by-Stage Mastery
              </span>
              <h3 className="text-base font-bold text-white">
                5 Progressive Milestones
              </h3>
            </div>
            <span className="text-xs text-slate-400">24-Week Timeline</span>
          </div>

          <div className="space-y-4">
            {stepBreakdown.map((sb) => (
              <div key={sb.stepId} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: sb.color }}
                    />
                    <span className="font-semibold text-slate-200">
                      Step 0{sb.stepId}: {sb.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span>
                      {sb.completed}/{sb.total} tasks
                    </span>
                    <span className="font-bold text-white min-w-8 text-right">
                      {sb.percentage}%
                    </span>
                  </div>
                </div>

                <div className="bg-slate-950 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${sb.percentage}%`,
                      backgroundColor: sb.percentage === 100 ? '#10b981' : sb.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* GitHub Developer Branding Matrix (Page 8 Reference) */}
          <div className="mt-6 pt-5 border-t border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <FolderGit2 className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                GitHub Portfolio & Developer Branding Standards (Step 05)
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">Structured Repositories</span>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Upload all 5 step projects with clean commit histories and isolated virtualenvs.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">Comprehensive README.md</span>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Include installation guides, API routes, and code architecture diagrams.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">Clean Code Standards</span>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Adhere to PEP 8 style guides with proper docstrings, type hints, and tests.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 5-Axis Radar Skills Chart (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
                  Radar Distribution
                </span>
                <h3 className="text-base font-bold text-white">
                  Skill Mastery Profile
                </h3>
              </div>
              <Sparkles className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-xs text-slate-400 mb-2">
              Evaluates breadth across core Python competencies from your submissions and practice.
            </p>
          </div>

          {/* SVG Radar */}
          {renderRadarChart()}

          {/* Radar Legend */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-slate-800">
            {radarSkills.map((sk, i) => (
              <div key={i} className="flex items-center justify-between p-1.5 rounded bg-slate-950/40 text-[11px]">
                <span className="text-slate-400 truncate mr-1">{sk.subject}:</span>
                <span className="font-bold text-blue-300">{sk.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Portfolio Matrix (Page 7 Reference) */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
              Deliverables Matrix
            </span>
            <h3 className="text-lg font-bold text-white tracking-tight">
              Project Portfolio Matrix (Page 7 Blueprint)
            </h3>
          </div>
          <span className="text-xs text-slate-400">Step 05 Production Readiness</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Column A: Beginner Foundations */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Beginner Foundations
              </span>
              <span className="text-xs text-slate-500">Focus: Syntax & Error-free Execution</span>
            </div>
            <div className="space-y-2">
              {beginnerProjects.map((p, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-slate-900/70 border border-slate-800/80 flex items-center justify-between text-xs"
                >
                  <div>
                    <h5 className="font-semibold text-white">{p.title}</h5>
                    <p className="text-slate-400 text-[11px]">{p.req}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      p.status
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {p.status ? '✓ Ready' : 'Incomplete'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Column B: Advanced Production */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                Advanced Production
              </span>
              <span className="text-xs text-slate-500">Focus: Modular Design & API Docs</span>
            </div>
            <div className="space-y-2">
              {advancedProjects.map((p, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-slate-900/70 border border-slate-800/80 flex items-center justify-between text-xs"
                >
                  <div>
                    <h5 className="font-semibold text-white">{p.title}</h5>
                    <p className="text-slate-400 text-[11px]">{p.req}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      p.status
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {p.status ? '★ Production Ready' : 'In Development'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
