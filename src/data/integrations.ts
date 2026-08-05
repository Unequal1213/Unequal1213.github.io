export type IntegrationCategory =
  | 'crm-accounting'
  | 'marketplaces'
  | 'payments-documents'
  | 'communications'
  | 'ai-cloud'
  | 'marketing-hr';

export type IntegrationAccessLevel =
  'platform-api' | 'account-permissions' | 'partner-verification' | 'client-infrastructure';

export interface IntegrationPlatform {
  id: string;
  name: string;
  subtitle?: string;
  category: IntegrationCategory;
  summary: string;
  capabilities: readonly string[];
  accessLevel: IntegrationAccessLevel;
  accessNote?: string;
  scopeNote?: string;
  featured: boolean;
  order: number;
  officialDocsUrl?: string;
}

export interface IntegrationCategoryDefinition {
  id: IntegrationCategory;
  name: string;
  shortName: string;
  description: string;
  order: number;
}

export const integrationCategories = [
  {
    id: 'crm-accounting',
    name: 'CRM и учёт',
    shortName: 'CRM · учёт',
    description: 'Клиентские данные, сделки, задачи, товары, остатки и документы.',
    order: 1,
  },
  {
    id: 'marketplaces',
    name: 'Маркетплейсы',
    shortName: 'Маркетплейсы',
    description: 'Ассортимент, цены, остатки, заказы, сообщения и отчётность.',
    order: 2,
  },
  {
    id: 'payments-documents',
    name: 'Платежи, документы и данные',
    shortName: 'Платежи · ЭДО',
    description: 'Платёжные операции, электронные документы и проверка данных.',
    order: 3,
  },
  {
    id: 'communications',
    name: 'Коммуникации',
    shortName: 'Коммуникации',
    description: 'Боты, уведомления, мини-приложения и сценарии поддержки.',
    order: 4,
  },
  {
    id: 'ai-cloud',
    name: 'AI и облака',
    shortName: 'AI · облака',
    description: 'Языковые модели, речь, документы и AI-функции для бизнеса.',
    order: 5,
  },
  {
    id: 'marketing-hr',
    name: 'Маркетинг и HR',
    shortName: 'Маркетинг · HR',
    description: 'Реклама, аналитика, геосервисы и процессы найма.',
    order: 6,
  },
] as const satisfies readonly IntegrationCategoryDefinition[];

export const integrationAccessLabels = {
  'platform-api': 'API платформы',
  'account-permissions': 'Доступы аккаунта',
  'partner-verification': 'Подключение платформы',
  'client-infrastructure': 'Инфраструктура клиента',
} as const satisfies Record<IntegrationAccessLevel, string>;

export const integrations: readonly IntegrationPlatform[] = [
  {
    id: 'bitrix24',
    name: 'Битрикс24',
    category: 'crm-accounting',
    summary: 'Можно связать CRM-процессы с внутренними сервисами и рабочими кабинетами.',
    capabilities: [
      'лиды и сделки',
      'контакты',
      'задачи',
      'вебхуки',
      'синхронизация с внутренними системами',
    ],
    accessLevel: 'account-permissions',
    featured: true,
    order: 1,
  },
  {
    id: 'amocrm',
    name: 'amoCRM',
    category: 'crm-accounting',
    summary: 'Можно подключить воронки и события CRM к внешним бизнес-процессам.',
    capabilities: ['сделки и воронки', 'задачи', 'события', 'вебхуки', 'внешние интеграции'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 2,
  },
  {
    id: 'moysklad',
    name: 'МойСклад',
    category: 'crm-accounting',
    summary: 'Можно синхронизировать товарный и документальный контур с другими системами.',
    capabilities: ['товары', 'остатки', 'заказы', 'документы', 'контрагенты'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 3,
  },
  {
    id: '1c',
    name: '1С',
    category: 'crm-accounting',
    summary: 'Интеграции с 1С через API, веб-сервисы, OData и файловый обмен.',
    capabilities: [
      'обмен через REST/OData',
      'веб-сервисы',
      'файловый обмен',
      'синхронизация с внешними системами',
    ],
    accessLevel: 'client-infrastructure',
    scopeNote: 'На сайте не заявляется разработка конфигураций 1С.',
    featured: true,
    order: 4,
  },
  {
    id: 'ozon-seller',
    name: 'Ozon Seller',
    category: 'marketplaces',
    summary: 'Можно автоматизировать обмен данными между кабинетом продавца и учётной системой.',
    capabilities: ['товары', 'цены', 'остатки', 'заказы', 'отчёты'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 5,
  },
  {
    id: 'wildberries',
    name: 'Wildberries',
    category: 'marketplaces',
    summary: 'Можно связать операции продавца с каталогом, складом и аналитикой.',
    capabilities: ['карточки товаров', 'цены и скидки', 'остатки', 'заказы', 'аналитика'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 6,
  },
  {
    id: 'yandex-market',
    name: 'Яндекс Маркет',
    category: 'marketplaces',
    summary: 'Можно синхронизировать ассортимент и заказы с внутренними сервисами продавца.',
    capabilities: ['ассортимент', 'цены', 'остатки', 'заказы', 'API-уведомления'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 7,
  },
  {
    id: 'avito',
    name: 'Авито',
    category: 'marketplaces',
    summary: 'Можно подключить работу с объявлениями и обращениями к внутреннему контуру.',
    capabilities: ['объявления', 'автозагрузка', 'сообщения', 'статистика', 'CRM-интеграции'],
    accessLevel: 'account-permissions',
    accessNote: 'Доступность методов зависит от типа аккаунта и разрешений Avito API.',
    featured: true,
    order: 8,
  },
  {
    id: 'yookassa',
    name: 'ЮKassa',
    category: 'payments-documents',
    summary: 'Можно встроить платёжный сценарий и передачу статусов в бизнес-систему.',
    capabilities: ['платежи', 'возвраты', 'чеки', 'вебхуки', 'статусы операций'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 9,
  },
  {
    id: 'tbank',
    name: 'T-Банк',
    category: 'payments-documents',
    summary: 'Можно связать интернет-эквайринг с заказами и операционным учётом.',
    capabilities: ['интернет-эквайринг', 'платежи', 'возвраты', 'статусы', 'чеки'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 10,
  },
  {
    id: 'kontur-diadoc',
    name: 'Контур.Диадок',
    category: 'payments-documents',
    summary: 'Можно автоматизировать передачу и обработку событий электронного документооборота.',
    capabilities: [
      'электронные документы',
      'события документооборота',
      'контрагенты',
      'статусы',
      'автоматизация обработки',
    ],
    accessLevel: 'client-infrastructure',
    accessNote:
      'Для работы требуется оформленный API-доступ и инфраструктура клиента для электронной подписи.',
    featured: true,
    order: 11,
  },
  {
    id: 'dadata',
    name: 'DaData',
    category: 'payments-documents',
    summary:
      'Можно проверять, дополнять и стандартизировать данные в формах и внутренних системах.',
    capabilities: [
      'подсказки адресов',
      'проверка компаний',
      'ИНН и ОГРН',
      'стандартизация ФИО',
      'очистка контактных данных',
    ],
    accessLevel: 'platform-api',
    featured: false,
    order: 12,
  },
  {
    id: 'vk',
    name: 'VK',
    category: 'communications',
    summary: 'Можно встроить коммуникационные сценарии платформы в процессы компании.',
    capabilities: [
      'чат-боты',
      'сообщества',
      'мини-приложения',
      'формы и уведомления',
      'CRM-интеграции',
    ],
    accessLevel: 'account-permissions',
    featured: true,
    order: 13,
  },
  {
    id: 'max',
    name: 'MAX',
    category: 'communications',
    summary: 'Можно разработать бот-сценарии и связать обращения с CRM или сервисом поддержки.',
    capabilities: [
      'чат-боты',
      'мини-приложения',
      'вебхуки',
      'сценарии поддержки',
      'CRM-интеграции',
    ],
    accessLevel: 'partner-verification',
    accessNote: 'Требуется подключение и верификация на платформе MAX для партнёров.',
    featured: true,
    order: 14,
  },
  {
    id: 'yandex-cloud',
    name: 'Yandex Cloud',
    subtitle: 'YandexGPT · SpeechKit · Vision · Translate',
    category: 'ai-cloud',
    summary: 'Можно подключить облачные AI-сервисы к документам, обращениям и внутренним данным.',
    capabilities: [
      'AI-ассистенты',
      'классификация',
      'распознавание речи',
      'OCR',
      'обработка текста',
    ],
    accessLevel: 'account-permissions',
    featured: true,
    order: 15,
  },
  {
    id: 'gigachat',
    name: 'GigaChat',
    category: 'ai-cloud',
    summary: 'Можно встроить языковую модель в ассистентов и внутренние рабочие процессы.',
    capabilities: [
      'генерация текста',
      'AI-ассистенты',
      'работа с файлами',
      'функции',
      'интеграция с внутренними сервисами',
    ],
    accessLevel: 'account-permissions',
    featured: true,
    order: 16,
  },
  {
    id: 'cloud-ru',
    name: 'Cloud.ru',
    subtitle: 'Evolution Foundation Models',
    category: 'ai-cloud',
    summary: 'Можно подключить модели через совместимый API и собрать прикладной AI-контур.',
    capabilities: [
      'OpenAI-compatible API',
      'LLM-интеграции',
      'RAG',
      'обработка документов',
      'AI-функции для бизнеса',
    ],
    accessLevel: 'account-permissions',
    featured: true,
    order: 17,
  },
  {
    id: 'yandex-direct',
    name: 'Яндекс Директ',
    category: 'marketing-hr',
    summary: 'Можно автоматизировать управление рекламными данными и регулярной отчётностью.',
    capabilities: ['кампании', 'объявления', 'ставки', 'статистика', 'автоматические отчёты'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 18,
  },
  {
    id: 'yandex-metrica',
    name: 'Яндекс Метрика',
    category: 'marketing-hr',
    summary: 'Можно передавать данные аналитики в отчёты и внутренние панели управления.',
    capabilities: ['отчёты', 'цели', 'аналитика', 'выгрузка данных', 'dashboard-интеграции'],
    accessLevel: 'account-permissions',
    featured: true,
    order: 19,
  },
  {
    id: 'yandex-maps',
    name: 'Яндекс Карты',
    category: 'marketing-hr',
    summary: 'Можно добавить геоданные и картографические сценарии в веб-сервис или кабинет.',
    capabilities: ['карты', 'адреса', 'геокодирование', 'маршруты', 'отображение объектов'],
    accessLevel: 'account-permissions',
    accessNote: 'Коммерческое использование и лимиты зависят от выбранного тарифа.',
    featured: true,
    order: 20,
  },
  {
    id: 'hh-ru',
    name: 'hh.ru',
    category: 'marketing-hr',
    summary: 'Можно связать доступные рекрутинговые данные с внутренним HR-процессом.',
    capabilities: ['вакансии', 'отклики', 'резюме', 'OAuth', 'HR-интеграции'],
    accessLevel: 'account-permissions',
    featured: false,
    order: 21,
  },
] as const;

export const getIntegrationsByCategory = (category: IntegrationCategory) =>
  integrations
    .filter((integration) => integration.category === category)
    .sort((first, second) => first.order - second.order);
