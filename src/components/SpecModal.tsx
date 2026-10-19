import React, { useState } from 'react';
import { X, FileText, Layers, CheckSquare, Sparkles } from 'lucide-react';

interface SpecModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SpecModal: React.FC<SpecModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'prd' | 'architecture' | 'plan'>('prd');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] shadow-2xl flex flex-col text-slate-100 overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Engineering Specifications & Architecture</h3>
              <p className="text-xs text-slate-400">Step-by-step PRD, System Architecture, and Implementation Blueprint</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-5 py-3 bg-slate-900 border-b border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('prd')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'prd'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white bg-slate-950'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>1. Product Requirement Document (PRD)</span>
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'architecture'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white bg-slate-950'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>2. System Architecture Design</span>
          </button>
          <button
            onClick={() => setActiveTab('plan')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'plan'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white bg-slate-950'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>3. Implementation Plan & Progress</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs leading-relaxed text-slate-300">
          {activeTab === 'prd' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-200">
                <h4 className="font-bold text-sm text-blue-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Product Requirement Document (PRD) Summary
                </h4>
                <p className="mt-1">
                  Engineered to precisely mirror the reference 5-Stage Blueprint: from syntax fundamentals to production portfolio architecture over 24 weeks.
                </p>
              </div>

              <div className="space-y-3">
                <h5 className="font-bold text-slate-100 text-sm">1. Target Audience & Goals</h5>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Target Audience:</strong> Beginners to Aspiring Python Developers.</li>
                  <li><strong>Duration:</strong> 24 Weeks (6 Months) with structured weekly hour commitments (8 to 15 hrs/week).</li>
                  <li><strong>Core Focus:</strong> Hands-on projects, automated code analysis, GitHub portfolio showcase, and PEP 8 compliance.</li>
                </ul>

                <h5 className="font-bold text-slate-100 text-sm mt-4">2. The 5 Progressive Framework Stages</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="font-bold text-blue-400">Step 01: Python Fundamentals & Logic</span>
                    <p className="text-slate-400 mt-1">Weeks 1-4 (8-10 hrs/wk) • 30+ HackerRank Problems target • Variables, Control Flow, Iteration, Functions, Data Structures.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="font-bold text-purple-400">Step 02: Object-Oriented Programming (OOP)</span>
                    <p className="text-slate-400 mt-1">Weeks 5-8 (10 hrs/wk) • 6 Pillars • Bank Account System & Student Management System deliverables.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="font-bold text-emerald-400">Step 03: File Handling & Exceptions</span>
                    <p className="text-slate-400 mt-1">Weeks 9-12 (8 hrs/wk) • Plain text, CSV, JSON • Automated Read → Process → Save Data Pipeline script.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="font-bold text-amber-400">Step 04: Ecosystem (Data, Scraping & APIs)</span>
                    <p className="text-slate-400 mt-1">Weeks 13-18 (12 hrs/wk) • Automated CSV Analysis Tool (Pandas) • Web Scraper (BS4) • Flask REST API.</p>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="font-bold text-cyan-400">Step 05: Project Portfolio Matrix & GitHub Branding</span>
                  <p className="text-slate-400 mt-1">Weeks 19-24 (15 hrs/wk) • 6 Projects (3 Beginner Foundations + 3 Advanced Production) • Clean commit histories, Comprehensive README.md with architecture diagrams, and PEP 8 style standards.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <h4 className="font-bold text-sm text-white">Full-Stack Architecture Overview</h4>
                <p className="text-slate-400">
                  Built with React 19 frontend, Node.js runtime, Firebase Cloud Firestore enterprise database for real-time document sync, and client/server AST code auditing.
                </p>
              </div>

              <div className="space-y-3">
                <h5 className="font-bold text-slate-100 text-sm">Key Architectural Components</h5>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <strong className="text-blue-400">1. Client Tier (React 19 + Tailwind v4):</strong>
                    <p className="text-slate-400 mt-1">Component-driven modular UI supporting real-time reactive updates, interactive milestone checklists, SVG radar charts, and print styling.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <strong className="text-purple-400">2. Persistence Tier (Firestore + ABAC Rules):</strong>
                    <p className="text-slate-400 mt-1">Real-time collections for user profiles, step progression, code submissions, study timer sessions, and HackerRank problem logs with offline caching.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <strong className="text-emerald-400">3. Code Inspection & PEP 8 Engine:</strong>
                    <p className="text-slate-400 mt-1">Static analyzer evaluating Python syntax structure, classes, functions, docstrings, imports, exception handling, and PEP 8 style compliance.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <strong className="text-amber-400">4. Reporting & Certificate Generator:</strong>
                    <p className="text-slate-400 mt-1">Generates printable executive audit reports and verifiable certificates with unique tracking IDs.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'plan' && (
            <div className="space-y-4">
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-white">Implementation Milestones & Execution</h4>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-slate-950 border border-emerald-900/60 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <div>
                      <strong className="text-white">Phase 1: PRD & Database Setup</strong>
                      <p className="text-slate-400">Provisioned Firebase Firestore database, defined `firebase-blueprint.json` and deployed security rules.</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-emerald-900/60 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <div>
                      <strong className="text-white">Phase 2: Core Data Models & Static Content</strong>
                      <p className="text-slate-400">Extracted and structured all 5 steps, weekly commitments, core modules, resources, and project deliverables from PDF.</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-emerald-900/60 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <div>
                      <strong className="text-white">Phase 3: Logic Engine & Automated Unit Testing</strong>
                      <p className="text-slate-400">Implemented AST/PEP 8 analyzer, progress calculator, velocity metrics, and verified with `node --test`.</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-emerald-900/60 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <div>
                      <strong className="text-white">Phase 4: Full Interactive UI Suite</strong>
                      <p className="text-slate-400">Curriculum roadmap, file uploader, live analytics dashboard, printable visual progress report, and HackerRank tracker.</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-emerald-900/60 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <div>
                      <strong className="text-white">Phase 5: Real-World Testing & Verification</strong>
                      <p className="text-slate-400">Verified via compilation, unit testing, and headless browser user journeys.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs cursor-pointer"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};
