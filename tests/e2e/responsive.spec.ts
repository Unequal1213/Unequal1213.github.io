import { expect, test } from '@playwright/test';

const viewports = [
  { width: 320, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
] as const;

const routes = [
  '/',
  '/integrations/',
  '/cases/lead-gateway-platform/',
  '/cases/ai-support-copilot/',
] as const;

for (const viewport of viewports) {
  test(`${viewport.width}x${viewport.height} has no layout overflow`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize(viewport);

    for (const route of routes) {
      await page.goto(route, { waitUntil: 'load' });

      const layout = await page.evaluate(() => {
        const root = document.documentElement;
        const body = document.body;
        const h1 = document.querySelector('h1')?.getBoundingClientRect();
        const footer = document.querySelector('footer.site-footer')?.getBoundingClientRect();
        return {
          rootScrollWidth: root.scrollWidth,
          rootClientWidth: root.clientWidth,
          bodyScrollWidth: body.scrollWidth,
          h1: h1 && { left: h1.left, right: h1.right },
          footer: footer && { left: footer.left, right: footer.right },
        };
      });

      expect(layout.rootScrollWidth, `${route} root overflow`).toBeLessThanOrEqual(
        layout.rootClientWidth,
      );
      expect(layout.bodyScrollWidth, `${route} body overflow`).toBeLessThanOrEqual(
        layout.rootClientWidth,
      );
      expect(layout.h1?.left ?? 0).toBeGreaterThanOrEqual(-1);
      expect(layout.h1?.right ?? 0).toBeLessThanOrEqual(viewport.width + 1);
      expect(layout.footer?.left ?? 0).toBeGreaterThanOrEqual(-1);
      expect(layout.footer?.right ?? 0).toBeLessThanOrEqual(viewport.width + 1);

      const buttonBoxes = await page.locator('.button:visible').evaluateAll((elements) =>
        elements.map((element) => {
          const box = element.getBoundingClientRect();
          return { left: box.left, right: box.right, height: box.height };
        }),
      );
      for (const box of buttonBoxes) {
        expect(box.left).toBeGreaterThanOrEqual(-1);
        expect(box.right).toBeLessThanOrEqual(viewport.width + 1);
        expect(box.height).toBeGreaterThanOrEqual(44);
      }

      if (route === '/integrations/') {
        const clippedLabels = await page
          .locator('.platform-wordmark')
          .evaluateAll(
            (labels) => labels.filter((label) => label.scrollWidth > label.clientWidth + 1).length,
          );
        expect(clippedLabels).toBe(0);
      }

      if (route === '/') {
        const email = page.locator('[data-contact="email"] .contact-card__value');
        await email.scrollIntoViewIfNeeded();
        const emailFits = await email.evaluate((element) => {
          const card = element.closest('.contact-card')?.getBoundingClientRect();
          const value = element.getBoundingClientRect();
          return Boolean(card && value.left >= card.left && value.right <= card.right + 1);
        });
        expect(emailFits).toBe(true);

        const overlaps = await page.locator('.contact-card').evaluateAll((cards) => {
          const boxes = cards.map((card) => card.getBoundingClientRect());
          let count = 0;
          for (let first = 0; first < boxes.length; first += 1) {
            for (let second = first + 1; second < boxes.length; second += 1) {
              const a = boxes[first];
              const b = boxes[second];
              if (!a || !b) continue;
              const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
              const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
              if (width > 1 && height > 1) count += 1;
            }
          }
          return count;
        });
        expect(overlaps).toBe(0);
      }

      const images = page.locator('img');
      for (let index = 0; index < (await images.count()); index += 1) {
        const image = images.nth(index);
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            image.evaluate((element) => {
              const imageElement = element as HTMLImageElement;
              return imageElement.complete && imageElement.naturalWidth > 0;
            }),
          )
          .toBe(true);
        const state = await image.evaluate((element) => {
          const imageElement = element as HTMLImageElement;
          const box = imageElement.getBoundingClientRect();
          return {
            complete: imageElement.complete,
            naturalWidth: imageElement.naturalWidth,
            withinViewport: box.left >= -1 && box.right <= document.documentElement.clientWidth + 1,
          };
        });
        expect(state.complete).toBe(true);
        expect(state.naturalWidth).toBeGreaterThan(0);
        expect(state.withinViewport).toBe(true);
      }
    }
  });
}

for (const viewport of [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
]) {
  test(`contacts anchor clears sticky header at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/#contacts');
    await expect(page.locator('#contacts')).toBeInViewport();

    const positions = await page.evaluate(() => {
      const header = document.querySelector('.site-header')?.getBoundingClientRect();
      const contacts = document.querySelector('#contacts')?.getBoundingClientRect();
      return { headerBottom: header?.bottom ?? 0, contactsTop: contacts?.top ?? 0 };
    });
    expect(positions.contactsTop).toBeGreaterThanOrEqual(positions.headerBottom - 1);
  });
}
