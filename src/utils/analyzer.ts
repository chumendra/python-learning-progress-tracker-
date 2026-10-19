import type { CodeMetrics } from '../types/blueprint.ts';

export function analyzePythonCode(code: string): CodeMetrics {
  const lines = code.split('\n');
  const totalLines = lines.length;

  let codeLines = 0;
  let commentLines = 0;
  let longLinesCount = 0;
  let tabsCount = 0;
  let trailingSpaceCount = 0;

  const functions: string[] = [];
  const classes: string[] = [];
  const imports: string[] = [];
  const issues: string[] = [];
  const suggestions: string[] = [];

  const hasDocstrings = /"""[\s\S]*?"""|'''[\s\S]*?'''/.test(code);
  const hasTryExcept = /\btry\s*:[\s\S]*?\bexcept(\s+[\w\s,()]+)?:/.test(code);

  const funcRegex = /^\s*def\s+([a-zA-Z0-9_]+)\s*\(/;
  const classRegex = /^\s*class\s+([a-zA-Z0-9_]+)/;
  const importRegex = /^\s*(?:import\s+([a-zA-Z0-9_]+)|from\s+([a-zA-Z0-9_]+)\s+import)/;

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    if (trimmed.startsWith('#')) {
      commentLines++;
    } else {
      codeLines++;
    }

    if (line.length > 88) {
      longLinesCount++;
    }

    if (/^\t+/.test(line)) {
      tabsCount++;
    }

    if (/\s+$/.test(line)) {
      trailingSpaceCount++;
    }

    const funcMatch = line.match(funcRegex);
    if (funcMatch) {
      const funcName = funcMatch[1];
      functions.push(funcName);
      // Check snake_case
      if (/[A-Z]/.test(funcName) && !funcName.startsWith('__')) {
        issues.push(`Line ${index + 1}: Function '${funcName}' should follow snake_case naming style.`);
      }
    }

    const classMatch = line.match(classRegex);
    if (classMatch) {
      const className = classMatch[1];
      classes.push(className);
      // Check PascalCase / CapWords
      if (/^[a-z]/.test(className) || className.includes('_')) {
        issues.push(`Line ${index + 1}: Class '${className}' should follow CapWords/PascalCase convention.`);
      }
    }

    const importMatch = line.match(importRegex);
    if (importMatch) {
      const pkg = importMatch[1] || importMatch[2];
      if (pkg && !imports.includes(pkg)) {
        imports.push(pkg);
      }
    }
  });

  // Calculate PEP 8 score
  let score = 100;

  if (tabsCount > 0) {
    score -= 15;
    issues.push(`PEP 8: Found ${tabsCount} line(s) indented with tabs instead of 4 spaces.`);
    suggestions.push('Replace tabs with 4 spaces for standardized Python indentation.');
  }

  if (longLinesCount > 0) {
    const penalty = Math.min(20, longLinesCount * 2);
    score -= penalty;
    issues.push(`PEP 8: Found ${longLinesCount} line(s) exceeding 88 characters.`);
    suggestions.push('Break long statements across multiple lines or use parenthesis formatting.');
  }

  if (trailingSpaceCount > 0) {
    score -= Math.min(10, trailingSpaceCount);
    issues.push(`PEP 8: Found ${trailingSpaceCount} line(s) with trailing whitespace.`);
  }

  if (!hasDocstrings) {
    score -= 15;
    suggestions.push('Add module, class, and function docstrings (PEP 257) for comprehensive documentation.');
  }

  if (classes.length > 0 && !hasTryExcept) {
    suggestions.push('Consider adding defensive error handling (try...except) for edge-case resilience.');
  }

  if (functions.length === 0 && classes.length === 0 && codeLines > 10) {
    suggestions.push('Refactor procedural code into modular functions with clear single responsibilities.');
  }

  const pep8Score = Math.max(0, Math.min(100, score));

  return {
    totalLines,
    codeLines,
    commentLines,
    functions,
    classes,
    imports,
    hasDocstrings,
    hasTryExcept,
    pep8Score,
    issues: issues.slice(0, 5), // top 5 issues
    suggestions: suggestions.slice(0, 4)
  };
}
