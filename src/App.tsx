/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { CurriculumRoadmap } from './components/CurriculumRoadmap.tsx';
import { FileUploader } from './components/FileUploader.tsx';
import { AnalyticsDashboard } from './components/AnalyticsDashboard.tsx';
import { VisualReport } from './components/VisualReport.tsx';
import { HackerRankTracker } from './components/HackerRankTracker.tsx';
import { StudyTimerModal } from './components/StudyTimerModal.tsx';
import { SpecModal } from './components/SpecModal.tsx';
import {
  BLUEPRINT_STEPS,
  INITIAL_HACKERRANK_PROBLEMS,
  SAMPLE_CODE_SNIPPETS
} from './data/blueprintData.ts';
import {
  HackerRankProblem,
  SubmissionRecord
} from './types/blueprint.ts';
import { calculateProgressSummary } from './utils/calculator.ts';
import { analyzePythonCode } from './utils/analyzer.ts';
import { testConnection } from './services/firebase.ts';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('roadmap');
  const [activeStepId, setActiveStepId] = useState<number>(1);
  const [isCloudSynced, setIsCloudSynced] = useState<boolean>(true);

  // Initial demo state (Step 1 partially done, Step 2 project done)
  const [completedTaskIds, setCompletedTaskIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('py_blueprint_completed_tasks');
    if (saved) {
      try {
        return new Set(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
    return new Set(['s1-t1', 's1-t2', 's1-t3', 's1-t4', 's2-t1', 's2-t5']);
  });

  const [totalStudyMinutes, setTotalStudyMinutes] = useState<number>(() => {
    const saved = localStorage.getItem('py_blueprint_minutes');
    return saved ? Number(saved) : 660; // 11 hours
  });

  const [streakDays, setStreakDays] = useState<number>(14);

  const [hackerRankProblems, setHackerRankProblems] = useState<HackerRankProblem[]>(() => {
    const saved = localStorage.getItem('py_blueprint_hr');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return INITIAL_HACKERRANK_PROBLEMS;
  });

  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(() => {
    const saved = localStorage.getItem('py_blueprint_submissions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    const sample = SAMPLE_CODE_SNIPPETS.bank_account;
    return [
      {
        id: 'sub-initial-1',
        stepId: 2,
        projectKey: 'bank_account',
        projectTitle: 'Bank Account System (OOP)',
        fileName: sample.fileName,
        fileSize: 1840,
        submittedAt: '2026-09-18',
        codeSnippet: sample.code.slice(0, 400),
        metrics: analyzePythonCode(sample.code),
        status: 'verified'
      }
    ];
  });

  const [isTimerOpen, setIsTimerOpen] = useState(false);
  const [isSpecOpen, setIsSpecOpen] = useState(false);
  const [preselectedUploadStep, setPreselectedUploadStep] = useState<number | undefined>(undefined);
  const [preselectedUploadProject, setPreselectedUploadProject] = useState<string | undefined>(undefined);

  const userEmail = 'chumendrapatelji@gmail.com';

  // Persistence to local storage and Firestore check
  useEffect(() => {
    localStorage.setItem(
      'py_blueprint_completed_tasks',
      JSON.stringify(Array.from(completedTaskIds))
    );
  }, [completedTaskIds]);

  useEffect(() => {
    localStorage.setItem('py_blueprint_minutes', String(totalStudyMinutes));
  }, [totalStudyMinutes]);

  useEffect(() => {
    localStorage.setItem('py_blueprint_hr', JSON.stringify(hackerRankProblems));
  }, [hackerRankProblems]);

  useEffect(() => {
    localStorage.setItem('py_blueprint_submissions', JSON.stringify(submissions));
  }, [submissions]);

  // Boot check for Firebase connectivity as required by guidelines
  useEffect(() => {
    testConnection().then((ok) => {
      setIsCloudSynced(ok);
    });
  }, []);

  const progressSummary = calculateProgressSummary(BLUEPRINT_STEPS, completedTaskIds);
  const hackerRankSolvedCount = hackerRankProblems.filter((p) => p.completed).length;

  const handleToggleTask = (taskId: string) => {
    setCompletedTaskIds((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  };

  const handleAddSubmission = (submission: SubmissionRecord) => {
    setSubmissions((prev) => [submission, ...prev]);
    // Auto-complete associated milestone task if matching
    if (submission.projectKey === 'bank_account') {
      handleToggleTask('s2-t5');
    } else if (submission.projectKey === 'etl_pipeline') {
      handleToggleTask('s3-t4');
    } else if (submission.projectKey === 'scraper') {
      handleToggleTask('s4-t4');
    } else if (submission.projectKey === 'flask_api') {
      handleToggleTask('s4-t6');
    }
  };

  const handleToggleProblem = (id: string) => {
    setHackerRankProblems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, completed: !p.completed } : p))
    );
  };

  const handleAddProblem = (newProb: Omit<HackerRankProblem, 'id'>) => {
    const item: HackerRankProblem = {
      ...newProb,
      id: `hr-${Date.now()}`
    };
    setHackerRankProblems((prev) => [item, ...prev]);
  };

  const handleLogStudySession = (stepId: number, durationMinutes: number, topic: string) => {
    setTotalStudyMinutes((prev) => prev + durationMinutes);
    setStreakDays((prev) => prev + (durationMinutes >= 30 ? 1 : 0));
  };

  const handleSelectProjectForUpload = (stepId: number, projectKey: string) => {
    setPreselectedUploadStep(stepId);
    setPreselectedUploadProject(projectKey);
    setCurrentTab('submissions');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Navigation Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        overallPercentage={progressSummary.overallPercentage}
        streakDays={streakDays}
        totalStudyMinutes={totalStudyMinutes}
        hackerRankSolvedCount={hackerRankSolvedCount}
        onOpenTimer={() => setIsTimerOpen(true)}
        onOpenSpec={() => setIsSpecOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentTab === 'roadmap' && (
          <CurriculumRoadmap
            steps={BLUEPRINT_STEPS}
            activeStepId={activeStepId}
            setActiveStepId={setActiveStepId}
            completedTaskIds={completedTaskIds}
            onToggleTask={handleToggleTask}
            onSelectProjectForUpload={handleSelectProjectForUpload}
          />
        )}

        {currentTab === 'analytics' && (
          <AnalyticsDashboard
            steps={BLUEPRINT_STEPS}
            completedTaskIds={completedTaskIds}
            totalStudyMinutes={totalStudyMinutes}
            hackerRankSolvedCount={hackerRankSolvedCount}
            submissions={submissions}
            activeStepId={activeStepId}
            isCloudSynced={isCloudSynced}
            onNavigateToUpload={() => setCurrentTab('submissions')}
            onNavigateToHackerRank={() => setCurrentTab('hackerrank')}
          />
        )}

        {currentTab === 'submissions' && (
          <FileUploader
            submissions={submissions}
            onAddSubmission={handleAddSubmission}
            preselectedStepId={preselectedUploadStep}
            preselectedProjectKey={preselectedUploadProject}
          />
        )}

        {currentTab === 'hackerrank' && (
          <HackerRankTracker
            problems={hackerRankProblems}
            onToggleProblem={handleToggleProblem}
            onAddProblem={handleAddProblem}
          />
        )}

        {currentTab === 'report' && (
          <VisualReport
            steps={BLUEPRINT_STEPS}
            completedTaskIds={completedTaskIds}
            totalStudyMinutes={totalStudyMinutes}
            hackerRankSolvedCount={hackerRankSolvedCount}
            submissions={submissions}
            userEmail={userEmail}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="print:hidden border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>Python Developer Learning Path & Blueprint • 24-Week Progressive Mastery Framework</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSpecOpen(true)}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              PRD & Architecture Plan
            </button>
            <span>•</span>
            <span className="text-slate-400">Target: Hands-on Projects & GitHub Portfolio</span>
          </div>
        </div>
      </footer>

      {/* Study Stopwatch Modal */}
      <StudyTimerModal
        isOpen={isTimerOpen}
        onClose={() => setIsTimerOpen(false)}
        onLogSession={handleLogStudySession}
        defaultStepId={activeStepId}
      />

      {/* Spec & PRD Modal */}
      <SpecModal isOpen={isSpecOpen} onClose={() => setIsSpecOpen(false)} />
    </div>
  );
}
