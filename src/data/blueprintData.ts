import type { StepDefinition, HackerRankProblem } from '../types/blueprint.ts';

export const BLUEPRINT_STEPS: StepDefinition[] = [
  {
    id: 1,
    stepNumber: 'STEP 01',
    title: 'Python Fundamentals & Logic',
    weeks: 'Weeks 1–4',
    weekRange: [1, 4],
    focus: 'Core syntax & problem solving',
    weeklyHours: 9, // 8-10 hours
    milestoneTarget: 'Solve 30+ HackerRank Problems',
    color: '#3b82f6', // blue
    resources: [
      {
        title: 'Corey Schafer (Beginner Series)',
        creator: 'Corey Schafer',
        type: 'video',
        description: 'Comprehensive walkthrough of Python syntax, data types, conditionals, and functions.',
        url: 'https://youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyMTDIRhPZLUGoLq'
      },
      {
        title: 'Tech with Tim (Python Basics)',
        creator: 'Tech with Tim',
        type: 'video',
        description: 'Hands-on beginner coding exercises, logic flow, and fundamentals.',
        url: 'https://youtube.com/playlist?list=PLzMcBGfZo4-mFu00qxl0a67kpem69ZaHS'
      },
      {
        title: 'HackerRank Python Track',
        creator: 'HackerRank',
        type: 'practice',
        description: 'Solve Easy-tier challenges on the HackerRank Python Track to cement syntax memory.',
        url: 'https://www.hackerrank.com/domains/python'
      }
    ],
    tasks: [
      {
        id: 's1-t1',
        title: 'Variables & Data Types',
        description: 'Strings, Integers, Floats, Booleans, type casting and string formatting.',
        category: 'core_module',
        estimatedHours: 6,
        requiredForMilestone: true
      },
      {
        id: 's1-t2',
        title: 'Control Flow & Conditionals',
        description: 'If-Else Conditionals, chained elif blocks, boolean logic & logical operators (and, or, not).',
        category: 'core_module',
        estimatedHours: 6,
        requiredForMilestone: true
      },
      {
        id: 's1-t3',
        title: 'Iteration & Loops',
        description: 'For Loops, While Loops, Range operations, break, continue, and loop else clauses.',
        category: 'core_module',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's1-t4',
        title: 'Functions & Scope',
        description: 'Positional & keyword arguments, return values, *args, **kwargs, and LEGB variable scope rules.',
        category: 'core_module',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's1-t5',
        title: 'Core Data Structures',
        description: 'Lists, Tuples, Sets, Dictionaries, list comprehensions, and dictionary methods.',
        category: 'core_module',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's1-t6',
        title: 'HackerRank 30+ Easy Challenges',
        description: 'Complete 30+ easy problem-solving tasks targeting arithmetic, string split/join, nested lists, and runner-up scores.',
        category: 'practice',
        estimatedHours: 12,
        requiredForMilestone: true
      }
    ]
  },
  {
    id: 2,
    stepNumber: 'STEP 02',
    title: 'Object-Oriented Programming (OOP)',
    weeks: 'Weeks 5–8',
    weekRange: [5, 8],
    focus: 'Classes, objects & design patterns',
    weeklyHours: 10,
    milestoneTarget: 'Build Bank Account & Student Management Systems',
    color: '#8b5cf6', // purple
    corePillars: [
      'Classes & Instances',
      'Objects & State',
      'Inheritance',
      'Encapsulation',
      'Polymorphism',
      'Abstraction'
    ],
    resources: [
      {
        title: 'Corey Schafer OOP Series',
        creator: 'Corey Schafer',
        type: 'video',
        description: 'YouTube playlist with real-world class architecture, classmethods, staticmethods, and special dunder methods.',
        url: 'https://youtube.com/playlist?list=PL-osiE80TeTsqhIuOqKhwlXsIBIdSeYtc'
      }
    ],
    tasks: [
      {
        id: 's2-t1',
        title: 'Classes, Instances & Attributes',
        description: 'Defining __init__, instance variables vs class variables, self binding, and object creation.',
        category: 'core_module',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's2-t2',
        title: 'Inheritance & super()',
        description: 'Single and multiple inheritance, method overriding, super() hierarchy, and class composition.',
        category: 'core_module',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's2-t3',
        title: 'Encapsulation & Property Decorators',
        description: 'Private/protected attributes (_ vs __), getter/setter @property decorators, and data validation.',
        category: 'core_module',
        estimatedHours: 6,
        requiredForMilestone: true
      },
      {
        id: 's2-t4',
        title: 'Polymorphism & Abstraction',
        description: 'Duck typing, abstract base classes (abc.ABC, @abstractmethod), and uniform interfaces.',
        category: 'core_module',
        estimatedHours: 6,
        requiredForMilestone: true
      },
      {
        id: 's2-t5',
        title: 'Project 1: Bank Account System',
        description: 'Build robust BankAccount class hierarchy (SavingsAccount, CheckingAccount) with transaction history, overdraft protection, and interest calculations.',
        category: 'project',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's2-t6',
        title: 'Project 2: Student Management System',
        description: 'Build Course, Student, and Gradebook classes handling course enrollment logic, GPA calculations, and student attendance.',
        category: 'project',
        estimatedHours: 8,
        requiredForMilestone: true
      }
    ]
  },
  {
    id: 3,
    stepNumber: 'STEP 03',
    title: 'File Handling & Robust Exception Control',
    weeks: 'Weeks 9–12',
    weekRange: [9, 12],
    focus: 'Files, CSV, JSON & exceptions',
    weeklyHours: 8,
    milestoneTarget: 'Build Automated Read → Process → Save Data Pipeline',
    color: '#10b981', // emerald
    resources: [
      {
        title: 'Working with Files & Context Managers',
        creator: 'Corey Schafer',
        type: 'video',
        description: 'Reading, writing text files with "with open" context managers and buffer handling.',
        url: 'https://youtube.com/watch?v=Uh2ebFW8OYM'
      },
      {
        title: 'Python Error Handling: Try, Except, Finally',
        creator: 'Real Python',
        type: 'documentation',
        description: 'Comprehensive guide to catching built-in exceptions and authoring custom exception hierarchies.',
        url: 'https://realpython.com/python-exceptions/'
      }
    ],
    tasks: [
      {
        id: 's3-t1',
        title: 'I/O Operations (Plain Text, CSV, JSON)',
        description: 'Reading and writing plain text files, structured CSV datasets using csv.reader/DictWriter, and JSON serialization (json.dumps/loads) seamlessly.',
        category: 'core_module',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's3-t2',
        title: 'Exception Handling Architecture',
        description: 'Try-Except-Finally blocks, catching specific exception types, raising custom exceptions, and defensive error logging.',
        category: 'core_module',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's3-t3',
        title: 'Context Managers & with Statement',
        description: 'Implementing custom context managers with __enter__ and __exit__ to ensure guaranteed cleanup of file descriptors.',
        category: 'core_module',
        estimatedHours: 6,
        requiredForMilestone: false
      },
      {
        id: 's3-t4',
        title: 'Pipeline Project: Automated Data Processing Script',
        description: 'Build an automated Data Processing Script following the pattern: Read CSV/JSON -> Process/Clean/Transform -> Save output to formatted report.',
        category: 'project',
        estimatedHours: 10,
        requiredForMilestone: true
      }
    ]
  },
  {
    id: 4,
    stepNumber: 'STEP 04',
    title: 'Ecosystem: Data, Scraping & APIs',
    weeks: 'Weeks 13–18',
    weekRange: [13, 18],
    focus: 'NumPy, Pandas, Flask & Scraping',
    weeklyHours: 12,
    milestoneTarget: 'Deliver CSV Tool, Web Scraper, and Flask REST API',
    color: '#f59e0b', // amber
    resources: [
      {
        title: 'Keith Galli: Pandas & Data Analysis Course',
        creator: 'Keith Galli',
        type: 'video',
        description: 'NumPy arrays, Pandas DataFrames, data wrangling, filtering, grouping, and statistical cleaning.',
        url: 'https://youtube.com/watch?v=vmEHCJofslg'
      },
      {
        title: 'Tech with Tim: BeautifulSoup Web Scraping',
        creator: 'Tech with Tim',
        type: 'video',
        description: 'Beautiful Soup 4, HTTP requests, HTML parsing, CSS selectors, and DOM traversal.',
        url: 'https://youtube.com/watch?v=gRLHr664dX8'
      },
      {
        title: 'Traversy Media: Flask Crash Course & REST API',
        creator: 'Traversy Media',
        type: 'video',
        description: 'Flask crash course, routing, HTTP verbs (GET, POST, PUT, DELETE), status codes, and JSON payloads.',
        url: 'https://youtube.com/watch?v=Z1RJmh_Opok'
      }
    ],
    tasks: [
      {
        id: 's4-t1',
        title: '1. Data Analysis with NumPy & Pandas',
        description: 'Master DataFrames, Series, Boolean indexing, missing value interpolation, groupby operations, and summary statistics.',
        category: 'core_module',
        estimatedHours: 16,
        requiredForMilestone: true
      },
      {
        id: 's4-t2',
        title: 'Deliverable: Automated CSV Analysis Tool',
        description: 'Build an automated script that ingests any structured CSV dataset, computes descriptive statistics, and outputs a visual/text summary.',
        category: 'project',
        estimatedHours: 12,
        requiredForMilestone: true
      },
      {
        id: 's4-t3',
        title: '2. Web Scraping with BeautifulSoup 4',
        description: 'Learn requests session management, user-agents, BeautifulSoup tag navigation, DOM traversal, and rate limiting.',
        category: 'core_module',
        estimatedHours: 14,
        requiredForMilestone: true
      },
      {
        id: 's4-t4',
        title: 'Deliverable: Web Scraper to Plain Text/CSV',
        description: 'Build a production scraper that extracts multi-page product/article data, cleans raw HTML, and exports structured CSV.',
        category: 'project',
        estimatedHours: 12,
        requiredForMilestone: true
      },
      {
        id: 's4-t5',
        title: '3. Web APIs with Flask',
        description: 'Flask routing, request params, JSON request payloads, status codes, blueprints, and RESTful endpoint design.',
        category: 'core_module',
        estimatedHours: 14,
        requiredForMilestone: true
      },
      {
        id: 's4-t6',
        title: 'Deliverable: Flask REST API (GET & POST Endpoints)',
        description: 'Deliver an interactive Flask REST API with GET & POST endpoints, input validation, and proper HTTP error responses.',
        category: 'project',
        estimatedHours: 12,
        requiredForMilestone: true
      }
    ]
  },
  {
    id: 5,
    stepNumber: 'STEP 05',
    title: 'Project Portfolio Matrix & GitHub Branding',
    weeks: 'Weeks 19–24',
    weekRange: [19, 24],
    focus: 'Production projects & GitHub showcase',
    weeklyHours: 15,
    milestoneTarget: '6 Projects Published + Structured GitHub Repositories',
    color: '#06b6d4', // cyan
    resources: [
      {
        title: 'GitHub Developer Branding & Readme Guide',
        creator: 'GitHub Docs',
        type: 'documentation',
        description: 'Writing comprehensive READMEs, code architecture diagrams, badges, and installation steps.',
        url: 'https://docs.github.com/en/get-started'
      },
      {
        title: 'PEP 8 — Style Guide for Python Code',
        creator: 'Python Software Foundation',
        type: 'documentation',
        description: 'The official convention guide for Python code formatting, docstrings, and clean architecture.',
        url: 'https://peps.python.org/pep-0008/'
      }
    ],
    tasks: [
      {
        id: 's5-t1',
        title: 'Beginner 1: CLI To-Do App',
        description: 'Build interactive CLI To-Do application featuring full CRUD actions, task priorities, and local file persistence.',
        category: 'project',
        estimatedHours: 10,
        requiredForMilestone: true
      },
      {
        id: 's5-t2',
        title: 'Beginner 2: Advanced Calculator',
        description: 'Mathematical expression evaluator with functions, error recovery, and comprehensive boundary condition tests.',
        category: 'project',
        estimatedHours: 8,
        requiredForMilestone: true
      },
      {
        id: 's5-t3',
        title: 'Beginner 3: Number Guessing Game',
        description: 'Interactive CLI game demonstrating logic control flow, high-score tracking, and difficulty settings.',
        category: 'project',
        estimatedHours: 6,
        requiredForMilestone: true
      },
      {
        id: 's5-t4',
        title: 'Advanced 1: Automated Web Scraper',
        description: 'Dynamic web scraper with pagination, error retry backoff, and clean CSV export ready for cloud deployment.',
        category: 'project',
        estimatedHours: 16,
        requiredForMilestone: true
      },
      {
        id: 's5-t5',
        title: 'Advanced 2: Full REST API with Auth & Database',
        description: 'Complete production REST API with token authentication, database integration, CRUD endpoints, and auto-generated API docs.',
        category: 'project',
        estimatedHours: 20,
        requiredForMilestone: true
      },
      {
        id: 's5-t6',
        title: 'Advanced 3: Data Processing Pipeline (ETL)',
        description: 'Automated ETL pipeline that parses incoming data feeds, applies validation transformations, and writes out cleaned analytical tables.',
        category: 'project',
        estimatedHours: 18,
        requiredForMilestone: true
      },
      {
        id: 's5-t7',
        title: 'GitHub Portfolio & Developer Branding',
        description: 'Structured repositories with clean commit histories, comprehensive README.md with architecture diagrams, and PEP 8 style standards.',
        category: 'branding',
        estimatedHours: 12,
        requiredForMilestone: true
      }
    ]
  }
];

export const INITIAL_HACKERRANK_PROBLEMS: HackerRankProblem[] = [
  { id: 'hr-1', title: 'Say "Hello, World!" With Python', difficulty: 'Easy', category: 'Syntax', completed: true, completedAt: '2026-09-01' },
  { id: 'hr-2', title: 'Python If-Else', difficulty: 'Easy', category: 'Control Flow', completed: true, completedAt: '2026-09-02' },
  { id: 'hr-3', title: 'Arithmetic Operators', difficulty: 'Easy', category: 'Syntax', completed: true, completedAt: '2026-09-03' },
  { id: 'hr-4', title: 'Python: Division', difficulty: 'Easy', category: 'Syntax', completed: true, completedAt: '2026-09-04' },
  { id: 'hr-5', title: 'Loops & Range Iteration', difficulty: 'Easy', category: 'Iteration', completed: true, completedAt: '2026-09-05' },
  { id: 'hr-6', title: 'Write a Function (Leap Year)', difficulty: 'Easy', category: 'Functions', completed: true, completedAt: '2026-09-06' },
  { id: 'hr-7', title: 'Print Function (String Building)', difficulty: 'Easy', category: 'Syntax', completed: true, completedAt: '2026-09-07' },
  { id: 'hr-8', title: 'List Comprehensions (3D Grid)', difficulty: 'Easy', category: 'Data Structures', completed: true, completedAt: '2026-09-09' },
  { id: 'hr-9', title: 'Find the Runner-Up Score!', difficulty: 'Easy', category: 'Data Structures', completed: true, completedAt: '2026-09-10' },
  { id: 'hr-10', title: 'Nested Lists (Second Lowest Grade)', difficulty: 'Easy', category: 'Data Structures', completed: true, completedAt: '2026-09-12' },
  { id: 'hr-11', title: 'Finding the Percentage (Dicts)', difficulty: 'Easy', category: 'Data Structures', completed: true, completedAt: '2026-09-14' },
  { id: 'hr-12', title: 'Lists & Array Mutations', difficulty: 'Easy', category: 'Data Structures', completed: true, completedAt: '2026-09-16' },
  { id: 'hr-13', title: 'Tuples & Hash Invariance', difficulty: 'Easy', category: 'Data Structures', completed: true, completedAt: '2026-09-17' },
  { id: 'hr-14', title: 'sWAP cASE', difficulty: 'Easy', category: 'Strings', completed: true, completedAt: '2026-09-19' },
  { id: 'hr-15', title: 'String Split and Join', difficulty: 'Easy', category: 'Strings', completed: true, completedAt: '2026-09-20' },
  { id: 'hr-16', title: 'What\'s Your Name?', difficulty: 'Easy', category: 'Strings', completed: true, completedAt: '2026-09-21' },
  { id: 'hr-17', title: 'Mutations (String indexing)', difficulty: 'Easy', category: 'Strings', completed: true, completedAt: '2026-09-22' },
  { id: 'hr-18', title: 'Find a Substring', difficulty: 'Easy', category: 'Strings', completed: true, completedAt: '2026-09-24' },
  { id: 'hr-19', title: 'String Validators (isalnum, isalpha)', difficulty: 'Easy', category: 'Strings', completed: false },
  { id: 'hr-20', title: 'Text Alignment (ljust, center, rjust)', difficulty: 'Easy', category: 'Strings', completed: false },
  { id: 'hr-21', title: 'Text Wrap (textwrap module)', difficulty: 'Easy', category: 'Strings', completed: false },
  { id: 'hr-22', title: 'Designer Door Mat', difficulty: 'Easy', category: 'Strings', completed: false },
  { id: 'hr-23', title: 'String Formatting (oct, hex, bin)', difficulty: 'Easy', category: 'Strings', completed: false },
  { id: 'hr-24', title: 'Capitalize!', difficulty: 'Easy', category: 'Strings', completed: false },
  { id: 'hr-25', title: 'Introduction to Sets', difficulty: 'Easy', category: 'Sets', completed: false },
  { id: 'hr-26', title: 'No Idea! (Happiness score)', difficulty: 'Medium', category: 'Sets', completed: false },
  { id: 'hr-27', title: 'Symmetric Difference', difficulty: 'Easy', category: 'Sets', completed: false },
  { id: 'hr-28', title: 'Set .add() Unique Stamps', difficulty: 'Easy', category: 'Sets', completed: false },
  { id: 'hr-29', title: 'Set .union() Operation', difficulty: 'Easy', category: 'Sets', completed: false },
  { id: 'hr-30', title: 'Set .intersection() Operation', difficulty: 'Easy', category: 'Sets', completed: false },
  { id: 'hr-31', title: 'Check Subset', difficulty: 'Easy', category: 'Sets', completed: false },
  { id: 'hr-32', title: 'The Captain\'s Room', difficulty: 'Easy', category: 'Sets', completed: false }
];

export const SAMPLE_CODE_SNIPPETS: { [key: string]: { fileName: string; stepId: number; title: string; code: string } } = {
  bank_account: {
    fileName: 'bank_account_system.py',
    stepId: 2,
    title: 'Bank Account System (OOP)',
    code: `"""Bank Account System - Demonstrates 6 Core OOP Pillars.
Includes interest calculation, transaction ledger, and inheritance hierarchy.
"""
from typing import List, Dict, Any
from datetime import datetime


class InsufficientFundsError(Exception):
    """Custom exception raised when an account withdrawal exceeds available balance."""
    pass


class BankAccount:
    """Base class for bank accounts implementing core encapsulation and transaction logic."""
    interest_rate: float = 0.01

    def __init__(self, account_number: str, holder_name: str, initial_balance: float = 0.0) -> None:
        self.account_number = account_number
        self.holder_name = holder_name
        self._balance = max(0.0, float(initial_balance))
        self._transactions: List[Dict[str, Any]] = []
        self._record_transaction("OPENING_BALANCE", self._balance)

    @property
    def balance(self) -> float:
        """Encapsulated balance getter."""
        return self._balance

    def deposit(self, amount: float) -> float:
        """Deposit funds into account."""
        if amount <= 0:
            raise ValueError("Deposit amount must be positive.")
        self._balance += amount
        self._record_transaction("DEPOSIT", amount)
        return self._balance

    def withdraw(self, amount: float) -> float:
        """Withdraw funds from account with safety checks."""
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive.")
        if amount > self._balance:
            raise InsufficientFundsError(f"Cannot withdraw \${amount:.2f}; balance is \${self._balance:.2f}")
        self._balance -= amount
        self._record_transaction("WITHDRAWAL", -amount)
        return self._balance

    def apply_interest(self) -> float:
        """Apply annual percentage yield interest to current balance."""
        interest = self._balance * self.interest_rate
        self._balance += interest
        self._record_transaction("INTEREST", interest)
        return interest

    def _record_transaction(self, tx_type: str, amount: float) -> None:
        self._transactions.append({
            "timestamp": datetime.utcnow().isoformat(),
            "type": tx_type,
            "amount": amount,
            "running_balance": self._balance
        })


class SavingsAccount(BankAccount):
    """Savings account offering higher interest rate and monthly withdrawal limits."""
    interest_rate: float = 0.045

    def __init__(self, account_number: str, holder_name: str, initial_balance: float = 100.0) -> None:
        super().__init__(account_number, holder_name, initial_balance)
`
  },
  scraper: {
    fileName: 'web_scraper.py',
    stepId: 4,
    title: 'Automated Web Scraper (BeautifulSoup)',
    code: `"""Production Web Scraper to Plain Text/CSV.
Extracts multi-page book catalog data with defensive error handling and rate limiting.
"""
import csv
import time
import logging
from typing import List, Dict, Any

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")

class CatalogScraper:
    """Scrapes structured product listings and outputs clean datasets."""

    def __init__(self, base_url: str, output_csv: str) -> None:
        self.base_url = base_url
        self.output_csv = output_csv
        self.records: List[Dict[str, Any]] = []

    def fetch_page(self, page_num: int) -> str:
        """Simulate fetching HTML with retry logic."""
        logging.info("Requesting page %d from %s", page_num, self.base_url)
        time.sleep(0.1)  # Respectful crawling rate limit
        return f"<html><body><div class='product'><h3>Python Mastery Vol {page_num}</h3><p class='price'>\$49.99</p></div></body></html>"

    def parse_products(self, html: str) -> List[Dict[str, str]]:
        """Extract title and price elements from parsed DOM."""
        # Simulated parsing representation
        return [{"title": "Python Developer Roadmap", "price": "49.99", "in_stock": "True"}]

    def export_csv(self) -> None:
        """Write collected records into structured CSV."""
        if not self.records:
            logging.warning("No records to export.")
            return

        with open(self.output_csv, mode="w", newline="", encoding="utf-8") as f:
            fieldnames = ["title", "price", "in_stock"]
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(self.records)
        logging.info("Successfully exported %d records to %s", len(self.records), self.output_csv)
`
  },
  etl_pipeline: {
    fileName: 'data_processing_pipeline.py',
    stepId: 3,
    title: 'Data Processing Script (Read → Process → Save)',
    code: `"""Automated Data Processing Pipeline: Read -> Process -> Save.
Cleans raw telemetry feeds, handles corrupted records gracefully, and saves reports.
"""
import json
import csv
import logging
from typing import List, Dict, Any

logging.basicConfig(level=logging.INFO)

def read_source_data(filepath: str) -> List[Dict[str, Any]]:
    """Read structured raw records with exception handling."""
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        logging.error("Source file not found: %s", filepath)
        return []
    except json.JSONDecodeError as err:
        logging.error("Invalid JSON syntax: %s", err)
        return []

def clean_and_transform(records: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Process records: filter invalid rows, calculate summary metrics."""
    cleaned = []
    for item in records:
        if not item.get("user_id"):
            continue
        try:
            score = float(item.get("score", 0.0))
            cleaned.append({
                "user_id": item["user_id"],
                "normalized_score": min(100.0, max(0.0, score)),
                "status": "VALID"
            })
        except (ValueError, TypeError):
            continue
    return cleaned

def save_output_report(records: List[Dict[str, Any]], destination: str) -> bool:
    """Save clean records to destination file."""
    try:
        with open(destination, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=["user_id", "normalized_score", "status"])
            writer.writeheader()
            writer.writerows(records)
        logging.info("Saved %d records to %s", len(records), destination)
        return True
    except IOError as err:
        logging.error("Failed to write output: %s", err)
        return False
`
  }
};
