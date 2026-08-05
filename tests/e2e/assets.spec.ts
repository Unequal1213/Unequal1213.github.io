import { expect, test } from '@playwright/test';
import sharp from 'sharp';

const routes = [
  '/',
  '/integrations/',
  '/cases/lead-gateway-platform/',
  '/cases/ai-support-copilot/',
  '/404.html',
] as const;

test('internal links and images resolve from the production preview', async ({ page, request }) => {
  const internalTargets = new Set<string>();
  const imageTargets = new Set<string>();

  for (const route of routes) {
    await page.goto(route);
    const links = await page
      .locator('a[href]')
      .evaluateAll(
        (anchors) =>
          anchors.map((anchor) => anchor.getAttribute('href')).filter(Boolean) as string[],
      );
    const images = await page
      .locator('img[src]')
      .evaluateAll(
        (elements) =>
          elements.map((element) => element.getAttribute('src')).filter(Boolean) as string[],
      );

    for (const href of links) {
      if (href.startsWith('/')) internalTargets.add(href.split('#')[0] || '/');
    }
    for (const src of images) imageTargets.add(src);
  }

  for (const target of internalTargets) {
    const response = await request.get(target);
    expect(response.status(), `internal link ${target}`).toBeLessThan(400);
  }
  for (const target of imageTargets) {
    const response = await request.get(target);
    expect(response.ok(), `image ${target}`).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\//);
  }
});

test('blank-target links use safe rel attributes', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const unsafeLinks = await page.locator('a[target="_blank"]').evaluateAll(
      (links) =>
        links.filter((link) => {
          const values = new Set((link.getAttribute('rel') ?? '').split(/\s+/));
          return !values.has('noopener') || !values.has('noreferrer');
        }).length,
    );
    expect(unsafeLinks, route).toBe(0);
  }
});

test('Open Graph PNG has release dimensions and metadata', async ({ page, request }) => {
  const metadata = await sharp('public/images/og/portfolio-cover.png').metadata();
  expect(metadata.format).toBe('png');
  expect(metadata.width).toBe(1200);
  expect(metadata.height).toBe(630);

  const response = await request.get('/images/og/portfolio-cover.png');
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('image/png');

  await page.goto('/');
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
  await expect(page.locator('meta[property="og:image:type"]')).toHaveAttribute(
    'content',
    'image/png',
  );
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
    'content',
    /Портфолио/,
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    'https://unequal1213.github.io/images/og/portfolio-cover.png',
  );
});
