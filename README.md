# Andy Golovin — portfolio

Профессиональное портфолио о backend-разработке, автоматизации процессов и AI-решениях для бизнеса. Сайт показывает подход к проектированию и два проверяемых публичных кейса без вымышленных результатов и закрытых клиентских данных.

**Статус:** Phase 2B — GitHub Pages publication configured.

Production target: <https://unequal1213.github.io/>

## Стек

- Astro 7 и строгий TypeScript;
- Tailwind CSS 4 через официальный Vite plugin;
- loader-based Astro Content Collections;
- MDX для подробного описания кейсов;
- локальные variable fonts Manrope и JetBrains Mono;
- ESLint, Prettier, Astro Check;
- GitHub Actions для статических и Chromium browser-проверок;
- Playwright и axe-core для release QA.

В проекте нет клиентских UI-фреймворков, анимационных библиотек, аналитики и внешних шрифтовых CDN.

## Локальный запуск

Release/CI runtime — Node.js 24 LTS. Локальная разработка поддерживается на совместимых Node.js
24–26; перед релизом обязательна проверка на Node.js 24. Файлы `.nvmrc` и `.node-version`
фиксируют release baseline без автоматической установки runtime.

```bash
npm ci
npm run dev
```

После запуска Astro выведет локальный адрес. Production-сборку можно проверить командами:

```bash
npm run build
npm run preview
```

Для первого browser-запуска установите только Chromium:

```bash
npx playwright install chromium
```

## Команды качества

```bash
npm run lint
npm run format:check
npm run check
npm run build
npm run validate
npm run test:e2e
npm run test:a11y
npm run release:check
```

`npm run validate` последовательно выполняет lint, проверку форматирования, Astro Check и production build.
`npm run release:check` добавляет Chromium E2E и axe-проверки против production preview.

Browser tests находятся в `tests/e2e/` и проверяют страницы, навигацию, контакты, responsive
layout, reduced motion, assets, metadata и accessibility. Автоматический axe scan выявляет
только машинно проверяемую часть проблем и не гарантирует полное соответствие WCAG; перед
публикацией также требуется ручная проверка клавиатуры, чтения контента и визуального порядка.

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
  images/og/        # social preview
scripts/
  generate-og.mjs   # воспроизводимая генерация OG PNG
tests/e2e/          # Chromium Playwright и axe release checks
```

## Social preview

Open Graph image воспроизводимо создаётся локально без внешних API и CDN:

```bash
npm run generate:og
```

Скрипт использует `sharp`, не запускается автоматически при установке и не меняет изображение во
время обычной разработки.

## Publication

Публикация настроена через GitHub Actions: ветка `main` является publication branch, а build
выполняется на Node.js 24. CI и deployment остаются отдельными workflow. Deployment использует
стандартные GitHub Pages permissions и OIDC, не содержит пользовательских secrets и не создаёт
ветку `gh-pages`. Custom domain пока не настроен.

## Content workflow

Каждый кейс хранится в `src/content/cases/` и проходит Zod-валидацию схемы во время сборки. Для нового кейса:

1. Создать MDX-файл с уникальным `slug`.
2. Заполнить задачу, решение, результат, технологии, возможности и проверяемые evidence.
3. Добавлять только подтверждённые публичные ссылки и разрешённые изображения.
4. Выполнить `npm run validate`.

## Ограничения Phase 2B

- успешная публикация подтверждается только после прохождения GitHub Actions и live-проверки;
- контактная форма и серверная обработка не реализованы;
- аналитика и внешние trackers не подключены;
- browser gate покрывает Chromium, но не заявляет проверку всех браузеров;
- custom domain не настроен.

## Post-publication

После подтверждённого deployment статус можно обновить отдельной документационной правкой на
`Phase 2B — published` без изменения publication commit.

## Security

Не добавляйте в репозиторий API keys, токены, `.env`, закрытые URL, клиентские данные и материалы без разрешения на публикацию. Для текущего статического сайта переменные окружения не требуются.
