export const technologyGroups = [
  { name: 'Backend', items: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'REST API'] },
  { name: 'Data', items: ['PostgreSQL', 'SQLite', 'CSV', 'XLSX'] },
  {
    name: 'AI',
    items: [
      'OpenAI-compatible APIs',
      'Groq',
      'Structured Outputs',
      'Pydantic',
      'versioned schemas',
    ],
  },
  { name: 'Infrastructure', items: ['Docker', 'GitHub Actions', 'Linux', 'Nginx'] },
  { name: 'Automation', items: ['Telegram', 'CRM integrations', 'webhooks', 'external APIs'] },
] as const;
