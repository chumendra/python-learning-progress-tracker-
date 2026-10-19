import type { StepDefinition } from '../types/blueprint.ts';

export interface ProgressSummary {
  overallPercentage: number;
  totalTasks: number;
  completedTasks: number;
  totalRequiredMilestones: number;
  completedRequiredMilestones: number;
  stepBreakdown: {
    stepId: number;
    title: string;
    completed: number;
    total: number;
    percentage: number;
  }[];
}

export interface RadarSkill {
  subject: string;
  score: number; // 0 - 100
  fullMark: 100;
  level: string;
}

export function calculateProgressSummary(
  steps: StepDefinition[],
  completedTaskIds: Set<string>
): ProgressSummary {
  let totalTasks = 0;
  let completedTasks = 0;
  let totalRequiredMilestones = 0;
  let completedRequiredMilestones = 0;

  const stepBreakdown = steps.map((step) => {
    const total = step.tasks.length;
    let completed = 0;

    for (const task of step.tasks) {
      totalTasks++;
      if (task.requiredForMilestone) {
        totalRequiredMilestones++;
      }
      if (completedTaskIds.has(task.id)) {
        completedTasks++;
        completed++;
        if (task.requiredForMilestone) {
          completedRequiredMilestones++;
        }
      }
    }

    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return {
      stepId: step.id,
      title: step.title,
      completed,
      total,
      percentage
    };
  });

  const overallPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    overallPercentage,
    totalTasks,
    completedTasks,
    totalRequiredMilestones,
    completedRequiredMilestones,
    stepBreakdown
  };
}

export function calculateRadarSkills(
  stepBreakdown: { stepId: number; percentage: number }[],
  hackerRankSolvedCount: number,
  submissionsCount: number
): RadarSkill[] {
  // Step 1 maps to Syntax & Logic
  const s1 = stepBreakdown.find((s) => s.stepId === 1)?.percentage || 0;
  // Step 2 maps to OOP & Architecture
  const s2 = stepBreakdown.find((s) => s.stepId === 2)?.percentage || 0;
  // Step 3 maps to I/O & Exception Handling
  const s3 = stepBreakdown.find((s) => s.stepId === 3)?.percentage || 0;
  // Step 4 maps to Data Science & Scraping
  const s4 = stepBreakdown.find((s) => s.stepId === 4)?.percentage || 0;
  // Step 5 maps to Production APIs & Portfolio
  const s5 = stepBreakdown.find((s) => s.stepId === 5)?.percentage || 0;

  // Bonus factoring for practice & code uploads
  const hrBonus = Math.min(20, Math.round((hackerRankSolvedCount / 30) * 20));
  const subBonus = Math.min(15, submissionsCount * 3);

  const getLevel = (score: number) => {
    if (score >= 85) return 'Mastery';
    if (score >= 60) return 'Proficient';
    if (score >= 35) return 'Intermediate';
    if (score > 0) return 'Novice';
    return 'Not Started';
  };

  const skills: RadarSkill[] = [
    {
      subject: 'Syntax & Logic',
      score: Math.min(100, Math.round(s1 * 0.8 + hrBonus)),
      fullMark: 100,
      level: ''
    },
    {
      subject: 'OOP & Patterns',
      score: Math.min(100, Math.round(s2 * 0.9 + (submissionsCount > 0 ? 10 : 0))),
      fullMark: 100,
      level: ''
    },
    {
      subject: 'I/O & Robust Errors',
      score: Math.min(100, Math.round(s3 * 0.9 + subBonus)),
      fullMark: 100,
      level: ''
    },
    {
      subject: 'Data & Web Scraping',
      score: Math.min(100, Math.round(s4 * 0.95)),
      fullMark: 100,
      level: ''
    },
    {
      subject: 'REST APIs & Portfolio',
      score: Math.min(100, Math.round(s5 * 0.9 + (submissionsCount >= 3 ? 10 : 0))),
      fullMark: 100,
      level: ''
    }
  ];

  return skills.map((item) => ({ ...item, level: getLevel(item.score) }));
}

export function calculateWeeklyVelocity(
  loggedMinutes: number,
  targetWeeklyHours: number
): {
  loggedHours: number;
  targetHours: number;
  percentage: number;
  isOnTrack: boolean;
} {
  const loggedHours = Math.round((loggedMinutes / 60) * 10) / 10;
  const percentage =
    targetWeeklyHours > 0
      ? Math.min(100, Math.round((loggedHours / targetWeeklyHours) * 100))
      : 0;
  return {
    loggedHours,
    targetHours: targetWeeklyHours,
    percentage,
    isOnTrack: percentage >= 75
  };
}
