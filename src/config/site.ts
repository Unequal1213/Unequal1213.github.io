export type ContactType = 'telegram' | 'email' | 'marketplace' | 'services-profile';

export type ContactId = 'telegram' | 'email' | 'kwork' | 'yandex-services';

export interface ContactChannel {
  id: ContactId;
  label: string;
  value: string;
  description: string;
  href: string;
  type: ContactType;
  external: boolean;
  featured: boolean;
  order: number;
}

const contacts = [
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@chiwi_bang8',
    description: 'Самый быстрый способ обсудить задачу',
    href: 'https://t.me/chiwi_bang8',
    type: 'telegram',
    external: true,
    featured: true,
    order: 1,
  },
  {
    id: 'email',
    label: 'Email',
    value: 'lol.komar110@gmail.com',
    description: 'Для подробного описания проекта и материалов',
    href: 'mailto:lol.komar110@gmail.com',
    type: 'email',
    external: false,
    featured: true,
    order: 2,
  },
  {
    id: 'kwork',
    label: 'Kwork',
    value: 'Профиль на Kwork',
    description: 'Услуги, заказы и отзывы на площадке',
    href: 'https://kwork.ru/user/unequal',
    type: 'marketplace',
    external: true,
    featured: false,
    order: 3,
  },
  {
    id: 'yandex-services',
    label: 'Яндекс Услуги',
    value: 'Андрей Головин',
    description: 'Профиль исполнителя на платформе',
    href: 'https://uslugi.yandex.ru/profile/AndrejGolovin-3372621',
    type: 'services-profile',
    external: true,
    featured: false,
    order: 4,
  },
] as const satisfies readonly ContactChannel[];

export const siteConfig = {
  name: 'Andy Golovin',
  legalName: 'Андрей Головин',
  title: 'Backend-разработка, автоматизация и AI-решения для бизнеса',
  description:
    'Портфолио Андрея Головина: backend-системы, автоматизация процессов и AI-интеграции с прозрачной архитектурой и проверяемыми кейсами.',
  url: 'https://unequal1213.github.io',
  locale: 'ru_RU',
  github: 'https://github.com/Unequal1213',
  ogImage: {
    path: '/images/og/portfolio-cover.png',
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: 'Портфолио Andy Golovin: backend, автоматизация и AI-решения для бизнеса',
  },
  contacts,
} as const;
