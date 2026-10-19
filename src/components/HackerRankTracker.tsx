import React, { useState } from 'react';
import {
  Code2,
  CheckCircle2,
  Circle,
  Plus,
  ExternalLink,
  Filter,
  Trophy,
  Sparkles
} from 'lucide-react';
import { HackerRankProblem } from '../types/blueprint.ts';
import confetti from 'canvas-confetti';

interface HackerRankTrackerProps {
  problems: HackerRankProblem[];
  onToggleProblem: (id: string) => void;
  onAddProblem: (problem: Omit<HackerRankProblem, 'id'>) => void;
}

export const HackerRankTracker: React.FC<HackerRankTrackerProps> = ({
  problems,
  onToggleProblem,
  onAddProblem
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'pending'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDifficulty, setNewDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [newCategory, setNewCategory] = useState('Data Structures');

  const categories = ['All', 'Syntax', 'Control Flow', 'Iteration', 'Functions', 'Data Structures', 'Strings', 'Sets'];

  const completedCount = problems.filter((p) => p.completed).length;

  const filteredProblems = problems.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesStatus =
      filterStatus === 'all' ||
      (filterStatus === 'completed' && p.completed) ||
      (filterStatus === 'pending' && !p.completed);
    return matchesCat && matchesStatus;
  });

  const handleToggle = (id: string) => {
    onToggleProblem(id);
    const target = problems.find((p) => p.id === id);
    if (target && !target.completed && completedCount + 1 === 30) {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 }
      });
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddProblem({
      title: newTitle.trim(),
      difficulty: newDifficulty,
      category: newCategory,
      completed: true,
      completedAt: new Date().toISOString().split('T')[0]
    });
    setNewTitle('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              Step 01 Milestone Target
            </span>
            <span className="text-xs text-slate-400">Easy-Tier Python Track</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
            Solve 30+ HackerRank Challenges
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Complete foundational problem-solving exercises to cement syntax memory, flow control, and data structure manipulation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://www.hackerrank.com/domains/python"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>Open HackerRank</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Log Challenge Solved</span>
          </button>
        </div>
      </div>

      {/* Milestone Progress Bar Hero */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {completedCount}
              </span>
              <span className="text-slate-400 text-sm">/ 30 Challenges Solved</span>
              {completedCount >= 30 && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                  Target Achieved!
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {completedCount >= 30
                ? 'Congratulations! You have fulfilled the foundational problem solving milestone.'
                : `${30 - completedCount} challenges remaining to reach the 30+ milestone.`}
            </p>
          </div>
        </div>

        <div className="w-full md:max-w-xs space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Progress:</span>
            <span className="font-bold text-white">
              {Math.min(100, Math.round((completedCount / 30) * 100))}%
            </span>
          </div>
          <div className="bg-slate-950 rounded-full h-3 overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${Math.min(100, (completedCount / 30) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/50 p-3 rounded-xl border border-slate-800">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-1 self-end sm:self-auto text-xs">
          <span className="text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Filter:
          </span>
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              filterStatus === 'all' ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              filterStatus === 'completed' ? 'bg-slate-800 text-emerald-400 font-semibold' : 'text-slate-400'
            }`}
          >
            Solved
          </button>
          <button
            onClick={() => setFilterStatus('pending')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              filterStatus === 'pending' ? 'bg-slate-800 text-blue-400 font-semibold' : 'text-slate-400'
            }`}
          >
            Pending
          </button>
        </div>
      </div>

      {/* Challenge Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredProblems.map((prob) => (
          <div
            key={prob.id}
            onClick={() => handleToggle(prob.id)}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
              prob.completed
                ? 'bg-slate-950/80 border-emerald-950/60'
                : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="mt-0.5 text-slate-400">
              {prob.completed ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <Circle className="w-5 h-5 text-slate-600 hover:text-slate-400" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h4
                className={`text-xs sm:text-sm font-semibold truncate ${
                  prob.completed ? 'line-through text-slate-400' : 'text-slate-100'
                }`}
              >
                {prob.title}
              </h4>

              <div className="flex items-center gap-2 mt-1.5 text-[10px]">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                  {prob.category}
                </span>
                <span
                  className={`font-semibold ${
                    prob.difficulty === 'Easy'
                      ? 'text-emerald-400'
                      : prob.difficulty === 'Medium'
                      ? 'text-amber-400'
                      : 'text-rose-400'
                  }`}
                >
                  {prob.difficulty}
                </span>
                {prob.completedAt && (
                  <span className="text-slate-500 ml-auto">{prob.completedAt}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Problem Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Log Solved Challenge</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 mb-1 font-medium">Problem Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Itertools Permutations"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-medium">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {categories.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-medium">Difficulty</label>
                  <select
                    value={newDifficulty}
                    onChange={(e) => setNewDifficulty(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-500 cursor-pointer"
                >
                  Save Challenge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
