export type StepStatus = 'not_started' | 'in_progress' | 'completed';

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  category: 'core_module' | 'project' | 'practice' | 'branding';
  estimatedHours?: number;
  requiredForMilestone?: boolean;
}

export interface ResourceLink {
  title: string;
  creator: string;
  type: 'video' | 'practice' | 'documentation';
  description: string;
  url: string;
}

export interface StepDefinition {
  id: number;
  stepNumber: string; // e.g. "STEP 01"
  title: string;
  weeks: string; // e.g. "Weeks 1-4"
  weekRange: [number, number]; // [1, 4]
  focus: string;
  weeklyHours: number; // e.g. 10
  milestoneTarget: string;
  corePillars?: string[];
  resources: ResourceLink[];
  tasks: TaskItem[];
  color: string;
}

export interface CodeMetrics {
  totalLines: number;
  codeLines: number;
  commentLines: number;
  functions: string[];
  classes: string[];
  imports: string[];
  hasDocstrings: boolean;
  hasTryExcept: boolean;
  pep8Score: number;
  issues: string[];
  suggestions: string[];
}

export interface SubmissionRecord {
  id: string;
  stepId: number;
  projectKey: string;
  projectTitle: string;
  fileName: string;
  fileSize: number;
  submittedAt: string;
  codeSnippet: string;
  metrics: CodeMetrics;
  status: 'verified' | 'needs_revision';
}

export interface HackerRankProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  completed: boolean;
  completedAt?: string;
}

export interface StudySession {
  id: string;
  stepId: number;
  durationMinutes: number;
  topic: string;
  timestamp: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  startDate: string;
  streakDays: number;
}
