import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzePythonCode } from './analyzer.ts';

test('analyzePythonCode extracts classes, functions, and imports', () => {
  const pythonCode = `"""Sample module docstring."""
import csv
import json
from datetime import datetime

class BankAccount:
    """A bank account."""
    def __init__(self, owner: str):
        self.owner = owner

    def deposit_funds(self, amount: float):
        try:
            return amount
        except Exception:
            return 0
`;

  const metrics = analyzePythonCode(pythonCode);
  assert.equal(metrics.classes.includes('BankAccount'), true);
  assert.equal(metrics.functions.includes('__init__'), true);
  assert.equal(metrics.functions.includes('deposit_funds'), true);
  assert.equal(metrics.imports.includes('csv'), true);
  assert.equal(metrics.imports.includes('json'), true);
  assert.equal(metrics.hasDocstrings, true);
  assert.equal(metrics.hasTryExcept, true);
  assert.equal(metrics.pep8Score >= 80, true);
});

test('analyzePythonCode catches tabs and non-snake_case functions', () => {
  const sloppyCode = `class bad_name:
\tdef BadFunctionName():
\t\tpass
`;
  const metrics = analyzePythonCode(sloppyCode);
  assert.equal(metrics.pep8Score < 100, true);
  assert.equal(metrics.issues.some(i => i.includes('tabs')), true);
  assert.equal(metrics.issues.some(i => i.includes('snake_case') || i.includes('CapWords')), true);
});
