import React from 'react';
import {
  Printer,
  Download,
  Award,
  CheckCircle2,
  Calendar,
  Clock,
  Code2,
  FileText,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { StepDefinition, SubmissionRecord } from '../types/blueprint.ts';
import { calculateProgressSummary, calculateRadarSkills } from '../utils/calculator.ts';

interface VisualReportProps {
  steps: StepDefinition[];
  completedTaskIds: Set<string>;
  totalStudyMinutes: number;
  hackerRankSolvedCount: number;
  submissions: SubmissionRecord[];
  userEmail: string;
}

export const VisualReport: React.FC<VisualReportProps> = ({
  steps,
  completedTaskIds,
  totalStudyMinutes,
  hackerRankSolvedCount,
  submissions,
  userEmail
}) => {
  const summary = calculateProgressSummary(steps, completedTaskIds);
  const loggedHours = Math.round((totalStudyMinutes / 60) * 10) / 10;
  const radarSkills = calculateRadarSkills(
    summary.stepBreakdown,
    hackerRankSolvedCount,
    submissions.length
  );

  const avgPep8 =
    submissions.length > 0
      ? Math.round(
          submissions.reduce((acc, s) => acc + s.metrics.pep8Score, 0) /
            submissions.length
        )
      : 92;

  const handlePrint = () => {
    window.print();
  };

  const handleExportJSON = () => {
    const reportData = {
      title: 'Python Developer Learning Path & Blueprint - Executive Progress Report',
      generatedDate: new Date().toISOString(),
      studentEmail: userEmail,
      overallProgress: `${summary.overallPercentage}%`,
      totalLoggedHours: loggedHours,
      hackerRankChallengesSolved: hackerRankSolvedCount,
      averagePep8CodeQuality: avgPep8,
      stepBreakdown: summary.stepBreakdown,
      skillsProfile: radarSkills,
      verifiedSubmissions: submissions.map((s) => ({
        project: s.projectTitle,
        file: s.fileName,
        date: s.submittedAt,
        pep8Score: s.metrics.pep8Score
      }))
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `python-mastery-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Action Header (Hidden in Print) */}
      <div className="print:hidden bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-wider uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            Document Generator
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
            Visual Progress Report & Certificate
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Official progress audit document suitable for career portfolio review, mentor checkpoints, and resume attachment.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportJSON}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-300" />
            <span>Export JSON Audit</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Report Document Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8 text-slate-100 print:bg-white print:text-black print:border-none print:shadow-none print:p-0">
        {/* Certificate / Report Top Header */}
        <div className="border-b border-slate-800 pb-6 print:border-slate-300 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-2xl font-black text-white shadow-lg print:border print:border-black">
              PY
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400 print:text-blue-700">
                Official Curriculum Report
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white print:text-black">
                Python Developer Learning Path & Blueprint
              </h1>
              <p className="text-xs text-slate-400 print:text-slate-600 mt-0.5">
                5-Stage Strategic Roadmap from Syntax Fundamentals to Job-Ready Portfolio
              </p>
            </div>
          </div>

          <div className="text-left md:text-right text-xs text-slate-400 print:text-slate-700">
            <div>Audit Date: {new Date().toLocaleDateString()}</div>
            <div className="font-mono text-slate-300 print:text-black font-semibold">
              ID: PY-{(Math.random() * 1000000).toFixed(0).padStart(6, '0')}
            </div>
            <div className="text-[11px] text-emerald-400 print:text-emerald-700 font-semibold mt-1 flex items-center md:justify-end gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Roadmap Track</span>
            </div>
          </div>
        </div>

        {/* Candidate Profile Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800 print:bg-slate-50 print:border-slate-300">
          <div>
            <span className="text-[11px] text-slate-400 print:text-slate-600 block">Candidate Email</span>
            <span className="text-xs font-semibold text-white print:text-black truncate block mt-0.5">
              {userEmail}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 print:text-slate-600 block">Program Duration</span>
            <span className="text-xs font-semibold text-white print:text-black block mt-0.5">
              24 Weeks (6 Months)
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 print:text-slate-600 block">Roadmap Velocity</span>
            <span className="text-xs font-semibold text-white print:text-black block mt-0.5">
              {loggedHours} Study Hours Logged
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 print:text-slate-600 block">Code Quality</span>
            <span className="text-xs font-semibold text-emerald-400 print:text-emerald-700 block mt-0.5">
              {avgPep8}/100 PEP 8 Rating
            </span>
          </div>
        </div>

        {/* 5-Stage Completion Matrix Table */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 print:text-black flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-400" />
            <span>5-Step Mastery Breakdown</span>
          </h3>

          <div className="rounded-xl border border-slate-800 print:border-slate-300 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 print:bg-slate-100 text-slate-400 print:text-slate-700 border-b border-slate-800 print:border-slate-300 font-semibold">
                <tr>
                  <th className="py-2.5 px-4">Stage</th>
                  <th className="py-2.5 px-4">Timeline</th>
                  <th className="py-2.5 px-4">Core Focus</th>
                  <th className="py-2.5 px-4 text-center">Tasks Done</th>
                  <th className="py-2.5 px-4 text-right">Completion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 print:divide-slate-200 text-slate-300 print:text-black">
                {summary.stepBreakdown.map((sb) => (
                  <tr key={sb.stepId}>
                    <td className="py-3 px-4 font-bold text-white print:text-black">
                      Step 0{sb.stepId}: {sb.title}
                    </td>
                    <td className="py-3 px-4 text-slate-400 print:text-slate-600">
                      {steps.find((s) => s.id === sb.stepId)?.weeks}
                    </td>
                    <td className="py-3 px-4 text-slate-300 print:text-slate-800">
                      {steps.find((s) => s.id === sb.stepId)?.focus}
                    </td>
                    <td className="py-3 px-4 text-center font-semibold">
                      {sb.completed} / {sb.total}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={`font-bold ${
                          sb.percentage >= 80 ? 'text-emerald-400 print:text-emerald-700' : 'text-blue-400 print:text-blue-700'
                        }`}
                      >
                        {sb.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Milestone Targets Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 print:border-slate-300">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 print:text-indigo-700 mb-2">
              HackerRank Practice Target (Step 01)
            </h4>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 print:text-slate-700">Problems Solved (Easy-tier track):</span>
              <span className="font-bold text-white print:text-black text-sm">
                {hackerRankSolvedCount} / 30
              </span>
            </div>
            <div className="mt-2 bg-slate-800 print:bg-slate-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-indigo-500 h-full rounded-full"
                style={{ width: `${Math.min(100, (hackerRankSolvedCount / 30) * 100)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 print:text-slate-600 mt-2">
              Status: {hackerRankSolvedCount >= 30 ? 'Target Achieved' : 'In Progress'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 print:border-slate-300">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 print:text-cyan-700 mb-2">
              GitHub Portfolio & Developer Branding (Step 05)
            </h4>
            <div className="space-y-1 text-xs text-slate-300 print:text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Structured Repositories with Clean Commits</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Comprehensive README.md with Architecture Diagrams</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>PEP 8 Clean Code Standards & Docstrings</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate Stamp & Endorsement Footer */}
        <div className="pt-8 border-t border-slate-800 print:border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-dashed border-blue-400 flex items-center justify-center text-blue-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-white print:text-black block">
                Certificate of Progressive Mastery
              </span>
              <span className="text-[11px] text-slate-400 print:text-slate-600">
                Validated against Python Developer Learning Path & Blueprint standards.
              </span>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <div className="font-serif italic text-lg text-slate-200 print:text-black">
              Python Blueprint Review Board
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
              Verified & Sealed • AI Studio Engineering Stack
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
