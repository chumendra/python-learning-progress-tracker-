import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileCode,
  CheckCircle,
  AlertTriangle,
  Award,
  Layers,
  Code2,
  FileText,
  Sparkles,
  RefreshCw,
  FolderOpen
} from 'lucide-react';
import { SubmissionRecord, CodeMetrics } from '../types/blueprint.ts';
import { SAMPLE_CODE_SNIPPETS } from '../data/blueprintData.ts';
import { analyzePythonCode } from '../utils/analyzer.ts';
import confetti from 'canvas-confetti';

interface FileUploaderProps {
  submissions: SubmissionRecord[];
  onAddSubmission: (submission: SubmissionRecord) => void;
  preselectedStepId?: number;
  preselectedProjectKey?: string;
}

const PROJECT_OPTIONS = [
  { stepId: 1, key: 'cli_todo', title: 'Step 1: CLI To-Do App' },
  { stepId: 1, key: 'calculator', title: 'Step 1: Calculator (Boundary Tests)' },
  { stepId: 1, key: 'number_guesser', title: 'Step 1: Number Guessing Game' },
  { stepId: 2, key: 'bank_account', title: 'Step 2: Bank Account System (OOP)' },
  { stepId: 2, key: 'student_mgmt', title: 'Step 2: Student Management System (OOP)' },
  { stepId: 3, key: 'etl_pipeline', title: 'Step 3: Read → Process → Save Pipeline' },
  { stepId: 4, key: 'csv_tool', title: 'Step 4: Automated CSV Analysis Tool (Pandas)' },
  { stepId: 4, key: 'scraper', title: 'Step 4: Web Scraper to Plain Text/CSV (BS4)' },
  { stepId: 4, key: 'flask_api', title: 'Step 4: Flask REST API (GET & POST)' },
  { stepId: 5, key: 'full_rest_api', title: 'Step 5: Full REST API (Auth & Database)' },
  { stepId: 5, key: 'github_portfolio', title: 'Step 5: Structured GitHub Repositories' }
];

export const FileUploader: React.FC<FileUploaderProps> = ({
  submissions,
  onAddSubmission,
  preselectedStepId,
  preselectedProjectKey
}) => {
  const [selectedProject, setSelectedProject] = useState(
    preselectedProjectKey || 'bank_account'
  );
  const [currentStepId, setCurrentStepId] = useState<number>(
    preselectedStepId || 2
  );
  const [codeContent, setCodeContent] = useState<string>(
    SAMPLE_CODE_SNIPPETS.bank_account.code
  );
  const [fileName, setFileName] = useState<string>(
    SAMPLE_CODE_SNIPPETS.bank_account.fileName
  );
  const [metrics, setMetrics] = useState<CodeMetrics>(
    analyzePythonCode(SAMPLE_CODE_SNIPPETS.bank_account.code)
  );
  const [isDragging, setIsDragging] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCodeChange = (newCode: string, name: string) => {
    setCodeContent(newCode);
    setFileName(name);
    const analyzed = analyzePythonCode(newCode);
    setMetrics(analyzed);
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      handleCodeChange(content, file.name);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleLoadSample = (sampleKey: 'bank_account' | 'scraper' | 'etl_pipeline') => {
    const sample = SAMPLE_CODE_SNIPPETS[sampleKey];
    setSelectedProject(sampleKey);
    setCurrentStepId(sample.stepId);
    handleCodeChange(sample.code, sample.fileName);
  };

  const handleSubmit = () => {
    const proj = PROJECT_OPTIONS.find((p) => p.key === selectedProject) || {
      stepId: currentStepId,
      key: selectedProject,
      title: 'Project Submission'
    };

    const newRecord: SubmissionRecord = {
      id: `sub-${Date.now()}`,
      stepId: proj.stepId,
      projectKey: proj.key,
      projectTitle: proj.title,
      fileName,
      fileSize: new Blob([codeContent]).size,
      submittedAt: new Date().toISOString().split('T')[0],
      codeSnippet: codeContent.slice(0, 500),
      metrics,
      status: metrics.pep8Score >= 70 ? 'verified' : 'needs_revision'
    };

    onAddSubmission(newRecord);

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 }
    });

    setFeedbackMsg(`Successfully verified and submitted '${fileName}'!`);
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 75) return 'text-blue-400 border-blue-500/30 bg-blue-500/10';
    if (score >= 60) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  const getGrade = (score: number) => {
    if (score >= 95) return 'A+';
    if (score >= 88) return 'A';
    if (score >= 78) return 'B';
    if (score >= 68) return 'C';
    return 'D';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-wider uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            Automated Code Auditor
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
            Project Code Submission & File Inspector
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Upload your Python scripts (`.py`, `.csv`, `.json`, `.md`), run live AST & PEP 8 compliance audits, and link artifacts directly to your 5-step milestone deliverables.
          </p>
        </div>

        {/* Quick Sample Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400">Load Blueprint Samples:</span>
          <button
            onClick={() => handleLoadSample('bank_account')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-500/30 transition-colors cursor-pointer"
          >
            Bank Account (OOP)
          </button>
          <button
            onClick={() => handleLoadSample('etl_pipeline')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 transition-colors cursor-pointer"
          >
            Data Pipeline (ETL)
          </button>
          <button
            onClick={() => handleLoadSample('scraper')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 transition-colors cursor-pointer"
          >
            Web Scraper (BS4)
          </button>
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs flex items-center gap-2 shadow-lg animate-in fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Main Grid: Upload & Editor / Live Metrics Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Drag & Drop Zone and Code Editor (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Target Deliverable Selector */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label htmlFor="project-select" className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-blue-400" />
              <span>Assigning to Roadmap Deliverable:</span>
            </label>
            <select
              id="project-select"
              value={selectedProject}
              onChange={(e) => {
                setSelectedProject(e.target.value);
                const match = PROJECT_OPTIONS.find((p) => p.key === e.target.value);
                if (match) setCurrentStepId(match.stepId);
              }}
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {PROJECT_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.title}
                </option>
              ))}
            </select>
          </div>

          {/* Drag and Drop Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
              isDragging
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/40'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
              accept=".py,.csv,.json,.md,.txt"
              className="hidden"
            />
            <UploadCloud className="w-10 h-10 text-blue-400 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-white">
              Drag & Drop Python script or click to browse
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Supports `.py`, `.csv`, `.json`, `.md`. Maximum file size 5MB.
            </p>
          </div>

          {/* Code Editor / Preview Box */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
            <div className="bg-slate-900/90 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-400" />
                <span className="font-mono font-semibold">{fileName}</span>
              </div>
              <span className="text-slate-500">{metrics.totalLines} lines</span>
            </div>
            <textarea
              value={codeContent}
              onChange={(e) => handleCodeChange(e.target.value, fileName)}
              rows={16}
              aria-label="Python code editor"
              className="w-full bg-slate-950 text-slate-200 font-mono text-xs p-4 focus:outline-none resize-y leading-relaxed border-none"
              placeholder="# Paste or type Python code here..."
            />
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => handleCodeChange(SAMPLE_CODE_SNIPPETS.bank_account.code, 'bank_account.py')}
              className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset to default</span>
            </button>
            <button
              onClick={handleSubmit}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2 cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Submit & Verify Deliverable</span>
            </button>
          </div>
        </div>

        {/* Right Column: Code Inspection & PEP 8 Audit Panel (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                Live Audit Results
              </span>
              <h3 className="text-lg font-bold text-white tracking-tight">
                PEP 8 & Quality Scorecard
              </h3>
            </div>

            {/* Scorecard Hero */}
            <div className={`p-4 rounded-xl border flex items-center justify-between ${getScoreColor(metrics.pep8Score)}`}>
              <div>
                <span className="text-xs font-medium">Compliance Grade</span>
                <div className="text-3xl font-extrabold tracking-tight mt-0.5">
                  {metrics.pep8Score} / 100
                </div>
                <span className="text-xs font-semibold">
                  {metrics.pep8Score >= 80 ? 'Verified Production Ready' : 'Revisions Recommended'}
                </span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-slate-950/40 border border-current flex items-center justify-center text-2xl font-black">
                {getGrade(metrics.pep8Score)}
              </div>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">Total Code Lines:</span>
                <div className="text-base font-bold text-white mt-0.5">
                  {metrics.codeLines} <span className="text-slate-500 text-xs font-normal">({metrics.commentLines} comments)</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">Classes Defined:</span>
                <div className="text-base font-bold text-white mt-0.5">
                  {metrics.classes.length}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">Functions / Methods:</span>
                <div className="text-base font-bold text-white mt-0.5">
                  {metrics.functions.length}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">Modules Imported:</span>
                <div className="text-base font-bold text-white mt-0.5">
                  {metrics.imports.length}
                </div>
              </div>
            </div>

            {/* AST Checks */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Architecture Checks
              </span>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/40">
                  <span className="text-slate-300">PEP 257 Docstrings</span>
                  {metrics.hasDocstrings ? (
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Present
                    </span>
                  ) : (
                    <span className="text-rose-400 font-semibold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Missing
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/40">
                  <span className="text-slate-300">Defensive Exception Handling</span>
                  {metrics.hasTryExcept ? (
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Present
                    </span>
                  ) : (
                    <span className="text-amber-400 font-semibold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Not Detected
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Issues and Suggestions */}
            {metrics.issues.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>PEP 8 Issues Found ({metrics.issues.length})</span>
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {metrics.issues.map((issue, idx) => (
                    <li key={idx} className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-amber-200">
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {metrics.suggestions.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Improvement Recommendations</span>
                </span>
                <ul className="space-y-1 text-xs text-slate-400">
                  {metrics.suggestions.map((sug, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-blue-400 font-bold">•</span>
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submissions History */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 className="text-base font-bold text-white mb-3">
          Verified Deliverables & Uploaded Code Artifacts ({submissions.length})
        </h3>
        {submissions.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-500">
            No code submissions logged yet. Use the editor above to audit and submit your first project deliverable!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {submissions.map((sub) => (
              <div
                key={sub.id}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-blue-400">Step 0{sub.stepId}</span>
                    <span className="text-slate-500">{sub.submittedAt}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{sub.projectTitle}</h4>
                  <div className="flex items-center gap-2 mt-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 font-mono">
                      {sub.fileName}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-semibold text-[10px] ${
                        sub.status === 'verified'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      PEP 8: {sub.metrics.pep8Score} pts
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                  <span>{sub.metrics.classes.length} classes, {sub.metrics.functions.length} functions</span>
                  <span className="text-emerald-400 font-medium">✓ Verified</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
