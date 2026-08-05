import { expect, test, type Page } from '@playwright/test';

const pages = [
  {
    path: '/',
    status: 200,
    title: 'Backend-разработка, автоматизация и AI-решения для бизнеса',
    robots: 'index, follow',
  },
  {
    path: '/integrations/',
    status: 200,
    title: 'Интеграции с российскими сервисами — Andy Golovin',
    robots: 'index, follow',
  },
  {
    path: '/cases/lead-gateway-platform/',
    status: 200,
    title: 'Lead Gateway Platform — Andy Golovin',
    robots: 'index, follow',
  },
  {
    path: '/cases/ai-support-copilot/',
    status: 200,
    title: 'AI Support Copilot — Andy Golovin',
    robots: 'index, follow',
  },
  {
    path: '/404.html',
    status: 200,
    title: 'Страница не найдена — Andy Golovin',
    robots: 'noindex, follow',
  },
  {
    path: '/release-candidate-missing-page/',
    status: 404,
    title: 'Страница не найдена — Andy Golovin',
    robots: 'noindex, follow',
  },
] as const;

function observeRuntime(page: Page) {
  const consoleProblems: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      consoleProblems.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  return { consoleProblems, pageErrors };
}

for (const pageCase of pages) {
  test(`${pageCase.path} has complete production metadata and landmarks`, async ({ page }) => {
    const runtime = observeRuntime(page);
    const response = await page.goto(pageCase.path, { waitUntil: 'load' });

    expect(response?.status()).toBe(pageCase.status);
    await expect(page).toHaveTitle(pageCase.title);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.locator('header.site-header')).toHaveCount(1);
    await expect(page.locator('main#main-content')).toHaveCount(1);
    await expect(page.locator('footer.site-footer')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S+/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', pageCase.robots);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /^https:\/\/unequal1213\.github\.io\//,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://unequal1213.github.io/images/og/portfolio-cover.png',
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    );
    await expect(page.locator('a[href=""], a:not([href])')).toHaveCount(0);
    // Chromium reports the expected 404 document response as a console network error.
    const unexpectedConsoleProblems = runtime.consoleProblems.filter(
      (problem) =>
        !(
          pageCase.status === 404 &&
          problem ===
            'error: Failed to load resource: the server responded with a status of 404 (Not Found)'
        ),
    );
    expect(unexpectedConsoleProblems).toEqual([]);
    expect(runtime.pageErrors).toEqual([]);
  });
}
