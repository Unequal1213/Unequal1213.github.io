import { expect, test } from '@playwright/test';

test('mobile menu exposes links, closes with Escape and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const toggle = page.locator('[data-menu-toggle]');
  const navigation = page.getByRole('navigation', { name: 'Основная навигация' });

  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAccessibleName('Открыть меню');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(navigation).toBeHidden();

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(toggle).toHaveAccessibleName('Закрыть меню');
  await expect(navigation).toBeVisible();
  await expect(navigation.getByRole('link', { name: 'Интеграции' })).toHaveAttribute(
    'href',
    '/integrations/',
  );
  await expect(navigation.getByRole('link', { name: 'Контакты' })).toHaveAttribute(
    'href',
    '/#contacts',
  );
  expect(await page.locator('body').evaluate((body) => getComputedStyle(body).overflowY)).not.toBe(
    'hidden',
  );

  const integrationsLink = navigation.getByRole('link', { name: 'Интеграции' });
  const linkBox = await integrationsLink.boundingBox();
  expect(linkBox).not.toBeNull();
  const topElementIsMenuLink = await page.evaluate(
    ({ x, y }) => {
      const element = document.elementFromPoint(x, y);
      return Boolean(element?.closest('#primary-navigation a'));
    },
    { x: linkBox!.x + linkBox!.width / 2, y: linkBox!.y + linkBox!.height / 2 },
  );
  expect(topElementIsMenuLink).toBe(true);

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toHaveAccessibleName('Открыть меню');
  await expect(toggle).toBeFocused();
  await expect(navigation).toBeHidden();

  await toggle.click();
  await navigation.getByRole('link', { name: 'Контакты' }).click();
  await expect(page).toHaveURL(/\/#contacts$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#contacts')).toBeInViewport();
});

test('closed mobile menu does not expose hidden links to keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const toggle = page.getByRole('button', { name: 'Открыть меню' });
  await toggle.focus();
  await page.keyboard.press('Tab');

  const focusInsideHiddenMenu = await page.evaluate(() =>
    Boolean(document.activeElement?.closest('#primary-navigation')),
  );
  expect(focusInsideHiddenMenu).toBe(false);
});

test('desktop keyboard order, skip link and focus indication are functional', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const expectedFocusNames = [
    'Перейти к содержанию',
    'Andy Golovin — главная',
    'Кейсы',
    'Услуги',
    'Интеграции',
    'Подход',
    'Обо мне',
    'Контакты',
    'Обсудить проект',
  ];

  for (const name of expectedFocusNames) {
    await page.keyboard.press('Tab');
    const accessibleName = await page.evaluate(() => {
      const element = document.activeElement;
      return element?.getAttribute('aria-label') || element?.textContent?.trim() || '';
    });
    expect(accessibleName).toContain(name);
  }

  await page.reload();
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Перейти к содержанию' });
  await expect(skipLink).toBeFocused();
  const outline = await skipLink.evaluate((element) => {
    const style = getComputedStyle(element);
    return { style: style.outlineStyle, width: Number.parseFloat(style.outlineWidth) };
  });
  expect(outline.style).not.toBe('none');
  expect(outline.width).toBeGreaterThan(0);
  await page.keyboard.press('Enter');
  await expect(page.locator('main#main-content')).toBeFocused();
});

test('contact cards are single safe links with exact public destinations', async ({ page }) => {
  await page.goto('/#contacts');

  const contacts = [
    {
      name: 'Открыть Telegram Андрея Головина',
      href: 'https://t.me/chiwi_bang8',
      external: true,
    },
    {
      name: 'Написать Андрею Головину по электронной почте',
      href: 'mailto:lol.komar110@gmail.com',
      external: false,
    },
    {
      name: 'Открыть профиль Андрея Головина на Kwork',
      href: 'https://kwork.ru/user/unequal',
      external: true,
    },
    {
      name: 'Открыть профиль Андрея Головина на Яндекс Услугах',
      href: 'https://uslugi.yandex.ru/profile/AndrejGolovin-3372621',
      external: true,
    },
  ] as const;

  await expect(page.locator('.contact-card')).toHaveCount(4);
  await expect(
    page.locator('.contact-card').locator('a, button, input, select, textarea'),
  ).toHaveCount(0);

  for (const contact of contacts) {
    const link = page.getByRole('link', { name: contact.name });
    await expect(link).toHaveAttribute('href', contact.href);
    if (contact.external) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    } else {
      await expect(link).not.toHaveAttribute('target', '_blank');
    }
  }
});

test('reduced motion leaves revealed content readable and navigation working', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const hiddenRevealCount = await page.locator('[data-reveal]').evaluateAll(
    (elements) =>
      elements.filter((element) => {
        const style = getComputedStyle(element);
        return style.opacity === '0' || style.visibility === 'hidden';
      }).length,
  );
  expect(hiddenRevealCount).toBe(0);
  const visibleSignals = await page
    .locator('.architecture-flow__signal span')
    .evaluateAll(
      (signals) => signals.filter((signal) => getComputedStyle(signal).display !== 'none').length,
    );
  expect(visibleSignals).toBe(0);

  const toggle = page.locator('[data-menu-toggle]');
  await expect(toggle).toHaveAccessibleName('Открыть меню');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
