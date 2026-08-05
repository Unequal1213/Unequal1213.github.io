# Andy Golovin — portfolio

Профессиональное портфолио о backend-разработке, автоматизации процессов и AI-решениях для бизнеса. Сайт показывает подход к проектированию и два проверяемых публичных кейса без вымышленных результатов и закрытых клиентских данных.

**Статус:** Phase 1 — foundation and first visual implementation.

Будущий основной URL: <https://unequal1213.github.io>

## Стек

- Astro 7 и строгий TypeScript;
- Tailwind CSS 4 через официальный Vite plugin;
- loader-based Astro Content Collections;
- MDX для подробного описания кейсов;
- локальные variable fonts Manrope и JetBrains Mono;
- ESLint, Prettier, Astro Check;
- GitHub Actions для непрерывной проверки.

В проекте нет клиентских UI-фреймворков, анимационных библиотек, аналитики и внешних шрифтовых CDN.

## Локальный запуск

Требуется Node.js `>=22.12.0 <27` и npm 11.

```bash
npm ci
npm run dev
```

После запуска Astro выведет локальный адрес. Production-сборку можно проверить командами:

```bash
npm run build
npm run preview
```

## Команды качества

```bash
npm run lint
npm run format:check
npm run check
npm run build
npm run validate
```

`npm run validate` последовательно выполняет lint, проверку форматирования, Astro Check и production build.

## Структура

```text
src/
  components/
    common/         # header, footer, общие композиции
    home/           # секции главной страницы
    cases/          # editorial preview кейсов
  config/site.ts    # metadata и только реально настроенные контакты
  content/cases/    # MDX-источники кейсов
  content.config.ts # типизированная loader-based коллекция cases
  data/             # услуги, процесс, принципы и технологии
  layouts/          # общая HTML/SEO-обвязка
  pages/            # главная, case routes и 404
  styles/           # токены и глобальная дизайн-система
public/
  images/cases/     # утверждённые публичные case assets
```

## Content workflow

Каждый кейс хранится в `src/content/cases/` и проходит Zod-валидацию схемы во время сборки. Для нового кейса:

1. Создать MDX-файл с уникальным `slug`.
2. Заполнить задачу, решение, результат, технологии, возможности и проверяемые evidence.
3. Добавлять только подтверждённые публичные ссылки и разрешённые изображения.
4. Выполнить `npm run validate`.

## Ограничения Phase 1

- deployment workflow намеренно отсутствует;
- контактная форма и серверная обработка не реализованы;
- из контактов опубликован только GitHub;
- аналитика и внешние trackers не подключены;
- Open Graph image пока не добавлен;
- публичный URL станет доступен только после отдельной фазы deployment.

## Planned phases

1. Визуальный review и корректировки контента.
2. Lighthouse и расширенный accessibility audit.
3. Социальное preview-изображение и дополнительные подтверждённые контакты.
4. Отдельный GitHub Pages deployment workflow и запуск.

## Security

Не добавляйте в репозиторий API keys, токены, `.env`, закрытые URL, клиентские данные и материалы без разрешения на публикацию. Для статической Phase 1 переменные окружения не требуются.
