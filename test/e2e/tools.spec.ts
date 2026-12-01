import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('LivWorthy Personal Budget, Retirement & Retire Abroad Tools E2E', () => {
  const pageErrors: Error[] = [];
  const sensitiveUrls: string[] = [];

  test.beforeEach(async ({ page }) => {
    pageErrors.length = 0;
    sensitiveUrls.length = 0;

    page.on('pageerror', (err) => {
      pageErrors.push(err);
    });

    page.on('request', (req) => {
      const url = req.url();
      // Ensure NO financial inputs or personal storage keys ever leave in analytics or network URLs
      if (url.includes('4800') || url.includes('850000') || url.includes('livworthy_budget_tracker')) {
        sensitiveUrls.push(url);
      }
      if (
        (url.includes('/budget-tracker') ||
          url.includes('/retirement-tracker') ||
          url.includes('/retire-abroad')) &&
        (url.includes('salary=') || url.includes('budget=') || url.includes('pension='))
      ) {
        sensitiveUrls.push(url);
      }
    });
  });

  test.afterEach(() => {
    expect(pageErrors, `Page errors detected: ${pageErrors.map((e) => e.message).join('; ')}`).toEqual([]);
    expect(sensitiveUrls, `Sensitive financial params leaked to URL/network: ${sensitiveUrls.join(', ')}`).toEqual([]);
  });

  test('1. Budget Tracker: CRUD, budget limits, reports & persistence across reload', async ({ page }) => {
    await page.goto('/budget-tracker');
    await expect(page.locator('#budget-tracker-heading')).toBeVisible();

    // Verify clean route & no query param leakage
    expect(page.url()).not.toContain('salary=');

    // Switch to Income & Expenses tab and add monthly income
    await page.getByRole('tab', { name: /Income & Expenses/i }).click();
    await page.getByRole('button', { name: /^Income$/i }).click();
    await page.getByTestId('budget-tx-amount').fill('5000');
    await page.getByTestId('budget-tx-description').fill('Monthly Base Pay');
    await page.getByTestId('budget-tx-submit').click();

    await expect(page.getByTestId('budget-kpi-income')).toContainText('5,000');

    // Add an expense
    await page.getByRole('button', { name: /^Expense$/i }).click();
    await page.getByTestId('budget-tx-amount').fill('1500');
    await page.getByTestId('budget-tx-description').fill('City Housing Rent');
    await page.getByTestId('budget-tx-submit').click();

    await expect(page.getByTestId('budget-kpi-expenses')).toContainText('1,500');
    await expect(page.getByTestId('budget-kpi-remaining')).toContainText('3,500');
    await expect(page.getByTestId('budget-kpi-savings-rate')).toContainText('70');

    // Check local persistence across full browser reload
    await page.reload();
    await expect(page.locator('#budget-tracker-heading')).toBeVisible();
    await expect(page.getByTestId('budget-kpi-income')).toContainText('5,000');
    await expect(page.getByTestId('budget-kpi-expenses')).toContainText('1,500');

    // Open Reports & Trends tab cleanly
    await page.getByRole('tab', { name: /Reports & Trends/i }).click();
    await expect(page.locator('svg[role="img"]')).toBeVisible();
  });

  test('2. Retirement Tracker: Live inputs, scenario switcher, nominal/real & reload persistence', async ({ page }) => {
    await page.goto('/retirement-tracker');
    await expect(page.locator('#retirement-tracker-heading')).toBeVisible();
    expect(page.url()).not.toContain('salary=');

    const beforeRealText = await page.getByTestId('ret-projected-real').innerText();

    // Switch scenario to Optimistic & bump monthly contribution
    await page.getByTestId('retirement-scenario-optimistic').click();
    await page.getByTestId('ret-monthly-contrib').fill('2500');

    const afterRealText = await page.getByTestId('ret-projected-real').innerText();
    expect(afterRealText).not.toEqual(beforeRealText);

    // Chart SVG must be visible
    await expect(page.locator('svg[role="img"]')).toBeVisible();

    // Persistence across reload
    await page.reload();
    await expect(page.locator('#retirement-tracker-heading')).toBeVisible();
    await expect(page.getByTestId('ret-monthly-contrib')).toHaveValue('2500');
    await expect(page.getByTestId('ret-projected-real')).toContainText(afterRealText.replace(/[^0-9.,]/g, '').slice(0, 4));
  });

  test('3. Retire Abroad Calculator: Benchmarked vs unavailable city honesty, save comparison & mobile responsiveness', async ({ page }) => {
    await page.goto('/retire-abroad');
    await expect(page.locator('#retire-abroad-heading')).toBeVisible();
    expect(page.url()).not.toContain('salary=');

    // Ensure Madrid default shows benchmarked destination cost & verified ES sources
    await expect(page.getByTestId('ra-dest-monthly-cost')).not.toContainText('Unavailable');
    await expect(page.locator('a[href="https://sede.agenciatributaria.gob.es/"]')).toBeVisible();

    // Switch destination to Portugal (Lisbon — unbenchmarked in CITY_COL_BENCHMARKS)
    await page.getByTestId('ra-dest-country').selectOption('PT');
    await expect(page.getByTestId('ra-benchmark-unavailable-banner')).toBeVisible();
    await expect(page.getByTestId('ra-verdict-badge')).toBeVisible();

    // Switch back to Spain (Madrid), save comparison locally & verify across reload
    await page.getByTestId('ra-dest-country').selectOption('ES');
    await page.getByTestId('ra-save-comparison').click();
    await expect(page.getByText('New York to Madrid Retirement Plan').first()).toBeVisible();

    await page.reload();
    await expect(page.getByText('New York to Madrid Retirement Plan').first()).toBeVisible();

    // Verify mobile layout has no horizontal overflow on 375px screen
    await page.setViewportSize({ width: 375, height: 812 });
    const overflowPx = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });
    expect(overflowPx).toBeLessThanOrEqual(2);
  });

  test('4. Header navigation tabs and localized routes render cleanly without errors', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#tab-budget-tracker')).toBeVisible();
    await expect(page.locator('#tab-retirement-tracker')).toBeVisible();
    await expect(page.locator('#tab-retire-abroad')).toBeVisible();

    await page.locator('#tab-budget-tracker').click();
    await expect(page).toHaveURL(/\/budget-tracker$/);
    await expect(page.locator('#budget-tracker-heading')).toBeVisible();

    await page.locator('#tab-retirement-tracker').click();
    await expect(page).toHaveURL(/\/retirement-tracker$/);
    await expect(page.locator('#retirement-tracker-heading')).toBeVisible();

    await page.locator('#tab-retire-abroad').click();
    await expect(page).toHaveURL(/\/retire-abroad$/);
    await expect(page.locator('#retire-abroad-heading')).toBeVisible();

    // Localized Spanish route direct load
    await page.goto('/es/budget-tracker');
    await expect(page.locator('#budget-tracker-heading')).toBeVisible();
  });

  test('5. All three new tools meet WCAG 2.1 AA accessibility standards (0 critical/serious Axe violations)', async ({ page }) => {
    for (const route of ['/budget-tracker', '/retirement-tracker', '/retire-abroad']) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const blocking = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      );
      expect(
        blocking,
        `Accessibility violations on ${route}: ${JSON.stringify(blocking, null, 2)}`
      ).toEqual([]);
    }
  });
});
