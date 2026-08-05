export type TechnologyGroup = {
  label?: string;
  items: readonly string[];
};

export type TechnologyCategory = {
  id: string;
  index: string;
  title: string;
  groups: readonly TechnologyGroup[];
  note?: string;
};

export const technologyCategories: readonly TechnologyCategory[] = [
  {
    id: 'backend',
    index: '01',
    title: 'Backend',
    groups: [{ items: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'REST API'] }],
  },
  {
    id: 'data',
    index: '02',
    title: 'Data',
    groups: [{ items: ['PostgreSQL', 'SQLite', 'CSV', 'XLSX'] }],
  },
  {
    id: 'ai',
    index: '03',
    title: 'AI',
    groups: [
      {
        label: 'Провайдеры и API',
        items: [
          'OpenAI-compatible APIs',
          'Groq',
          'Yandex AI Studio',
          'GigaChat API',
          'Cloud.ru Foundation Models',
          'OpenRouter',
        ],
      },
      {
        label: 'Инженерные возможности',
        items: [
          'Structured Outputs',
          'Function calling',
          'Embeddings & RAG',
          'Pydantic validation',
          'Versioned prompts & schemas',
          'PII masking',
          'Fallback & audit',
        ],
      },
    ],
    note: 'Конкретный провайдер выбирается после проверки доступности API, тарифа и требований к данным.',
  },
  {
    id: 'infrastructure',
    index: '04',
    title: 'Infrastructure',
    groups: [{ items: ['Docker', 'GitHub Actions', 'Linux', 'Nginx'] }],
  },
  {
    id: 'automation',
    index: '05',
    title: 'Automation',
    groups: [{ items: ['Telegram', 'CRM integrations', 'webhooks', 'external APIs'] }],
  },
] as const;
