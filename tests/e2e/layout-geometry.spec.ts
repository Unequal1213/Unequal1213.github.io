import { expect, test, type Locator } from '@playwright/test';

type Rectangle = { x: number; y: number; width: number; height: number };

const viewports = [
  { width: 320, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1490, height: 1024 },
  { width: 1536, height: 864 },
  { width: 1920, height: 1080 },
] as const;

const pageSections = [
  '.site-header',
  '.hero',
  '.evidence-strip',
  '.services',
  '.home-integrations',
  '.featured-cases',
  '.approach',
  '.process',
  '.technologies',
  '.about',
  '.contact',
  '.site-footer',
] as const;

const intersects = (first: Rectangle, second: Rectangle) =>
  first.x < second.x + second.width - 1 &&
  first.x + first.width > second.x + 1 &&
  first.y < second.y + second.height - 1 &&
  first.y + first.height > second.y + 1;

const expectBox = async (locator: Locator) => {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  return box as Rectangle;
};

const expectInsideHorizontally = (inner: Rectangle, outer: Rectangle) => {
  expect(inner.x).toBeGreaterThanOrEqual(outer.x - 1);
  expect(inner.x + inner.width).toBeLessThanOrEqual(outer.x + outer.width + 1);
};

for (const viewport of viewports) {
  test(`homepage geometry is stable at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');

    const contact = page.locator('#contacts');
    const technologies = page.locator('.technologies');
    await contact.scrollIntoViewIfNeeded();
    await expect(contact).toBeVisible();

    const contactContainerBox = await expectBox(contact.locator(':scope > .container'));
    const panelBox = await expectBox(contact.locator('.contact__panel'));
    const copyBox = await expectBox(contact.locator('.contact__copy'));
    const heading = contact.locator('h2');
    const headingBox = await expectBox(heading);
    const channelsBox = await expectBox(contact.locator('.contact-channels'));
    const cards = contact.locator('.contact-card');

    expectInsideHorizontally(panelBox, contactContainerBox);
    expectInsideHorizontally(channelsBox, panelBox);
    expect(intersects(copyBox, channelsBox)).toBe(false);
    expect(intersects(headingBox, channelsBox)).toBe(false);
    await expect(heading).toHaveCSS('overflow-wrap', 'normal');
    const headingGeometry = await heading.evaluate((element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
      overflowY: getComputedStyle(element).overflowY,
    }));
    expect(headingGeometry.scrollWidth).toBeLessThanOrEqual(headingGeometry.clientWidth + 1);
    expect(['hidden', 'clip']).not.toContain(headingGeometry.overflowY);

    for (let cardIndex = 0; cardIndex < (await cards.count()); cardIndex += 1) {
      const card = cards.nth(cardIndex);
      const cardBox = await expectBox(card);
      expectInsideHorizontally(cardBox, channelsBox);
      expectInsideHorizontally(cardBox, panelBox);
    }

    const textGeometry = await contact
      .locator('.contact-card__description, .contact-card__value')
      .evaluateAll((elements) =>
        elements.map((element) => ({
          text: element.textContent?.trim(),
          clientWidth: element.clientWidth,
          scrollWidth: element.scrollWidth,
          clientHeight: element.clientHeight,
          scrollHeight: element.scrollHeight,
        })),
      );
    for (const text of textGeometry) {
      expect(text.text?.length).toBeGreaterThan(0);
      expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth + 1);
      expect(text.scrollHeight).toBeLessThanOrEqual(text.clientHeight + 1);
    }

    const lastCardBox = await expectBox(cards.last());
    const footerBox = await expectBox(page.locator('.site-footer'));
    expect(footerBox.y).toBeGreaterThanOrEqual(lastCardBox.y + lastCardBox.height);

    await technologies.scrollIntoViewIfNeeded();
    await expect(technologies).toBeVisible();
    const technologyContainerBox = await expectBox(technologies.locator(':scope > .container'));
    const categories = technologies.locator('[data-technology-category]');

    for (let categoryIndex = 0; categoryIndex < (await categories.count()); categoryIndex += 1) {
      const category = categories.nth(categoryIndex);
      const categoryBox = await expectBox(category);
      const headerBox = await expectBox(category.locator('.technology-category__header'));
      const bodyBox = await expectBox(category.locator('.technology-category__body'));
      expectInsideHorizontally(categoryBox, technologyContainerBox);
      expectInsideHorizontally(headerBox, categoryBox);
      expectInsideHorizontally(bodyBox, categoryBox);
      expect(intersects(headerBox, bodyBox)).toBe(false);

      const items = category.locator('[data-technology-item]');
      for (let itemIndex = 0; itemIndex < (await items.count()); itemIndex += 1) {
        const item = items.nth(itemIndex);
        const itemBox = await expectBox(item);
        expect(itemBox.width).toBeGreaterThan(1);
        expectInsideHorizontally(itemBox, categoryBox);
        const clipping = await item.evaluate((element) => ({
          clientWidth: element.clientWidth,
          scrollWidth: element.scrollWidth,
          clientHeight: element.clientHeight,
          scrollHeight: element.scrollHeight,
        }));
        expect(clipping.scrollWidth).toBeLessThanOrEqual(clipping.clientWidth + 1);
        expect(clipping.scrollHeight).toBeLessThanOrEqual(clipping.clientHeight + 1);
      }
    }

    const aiCategory = technologies.locator('[data-technology-category="ai"]');
    await expect(aiCategory.locator('[data-technology-group]')).toHaveCount(2);
    await expect(aiCategory.locator('[data-technology-item]')).toHaveCount(13);
    await expect(
      aiCategory.locator('[data-technology-group="Инженерные возможности"]'),
    ).toContainText('Versioned prompts & schemas');

    if (viewport.width === 1440 || viewport.width === 1920) {
      const groups = aiCategory.locator('[data-technology-group]');
      const firstGroupBox = await expectBox(groups.nth(0));
      const secondGroupBox = await expectBox(groups.nth(1));
      expect(intersects(firstGroupBox, secondGroupBox)).toBe(false);
      expect(secondGroupBox.x).toBeGreaterThan(firstGroupBox.x + firstGroupBox.width);
    }

    for (const selector of pageSections) {
      const sectionBox = await expectBox(page.locator(selector));
      expect(sectionBox.x).toBeGreaterThanOrEqual(-1);
      expect(sectionBox.x + sectionBox.width).toBeLessThanOrEqual(viewport.width + 1);
    }

    await page.addStyleTag({ content: 'html, body { overflow-x: visible !important; }' });
    const overflow = await page.evaluate(() => ({
      rootScroll: document.documentElement.scrollWidth,
      rootClient: document.documentElement.clientWidth,
      bodyScroll: document.body.scrollWidth,
      bodyClient: document.body.clientWidth,
    }));
    expect(overflow.rootScroll).toBeLessThanOrEqual(overflow.rootClient + 1);
    expect(overflow.bodyScroll).toBeLessThanOrEqual(overflow.bodyClient + 1);
  });
}

test('AI technologies expose two named groups and the provider-selection note', async ({
  page,
}) => {
  await page.goto('/');
  const aiCategory = page.locator('[data-technology-category="ai"]');
  await aiCategory.scrollIntoViewIfNeeded();
  await expect(aiCategory).toBeVisible();
  await expect(aiCategory.locator('.technology-group__label')).toHaveText([
    'Провайдеры и API',
    'Инженерные возможности',
  ]);
  await expect(aiCategory.locator('.technology-category__note')).toHaveText(
    'Конкретный провайдер выбирается после проверки доступности API, тарифа и требований к данным.',
  );
});
