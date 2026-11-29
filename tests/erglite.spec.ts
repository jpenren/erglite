import { test, expect } from '@playwright/test';

test.describe('ErgLite UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:1420');
    await page.waitForSelector('.shell', { timeout: 10000 });
  });

  test('should load home screen', async ({ page }) => {
    await expect(page.locator('main >> text=Ready to ride?')).toBeVisible();
    await expect(page.locator('main >> text=Structured training with no subscription')).toBeVisible();
    await expect(page.locator('nav >> text=ErgLite').first()).toBeVisible();
  });

  test('should navigate to devices screen', async ({ page }) => {
    await page.click('nav >> text=Devices');
    await expect(page.locator('text=No trainer connected')).toBeVisible();
    await expect(page.locator('text=Connect your trainer')).toBeVisible();
  });

  test('should navigate to library screen', async ({ page }) => {
    await page.click('nav >> text=Library');
    await expect(page.locator('.chip:has-text("By time")').first()).toBeVisible();
    await expect(page.locator('text=Sweet Spot 3×8')).toBeVisible();
  });

  test('should navigate to routes screen', async ({ page }) => {
    await page.click('nav >> text=Routes');
    await expect(page.locator('h1:has-text("Routes")')).toBeVisible();
  });

  test('should navigate to history screen', async ({ page }) => {
    await page.click('nav >> text=History');
    await expect(page.locator('h1:has-text("History")')).toBeVisible();
  });

  test('should navigate to settings', async ({ page }) => {
    await page.click('nav >> text=Settings');
    await expect(page.locator('text=Profile')).toBeVisible();
  });

  test('should have working sidebar navigation', async ({ page }) => {
    const navItems = ['Home', 'Devices', 'Library', 'Routes', 'History', 'Settings'];
    for (const item of navItems) {
      await page.click(`nav >> text=${item}`);
      await page.waitForTimeout(200);
    }
  });

  test('should show quick start free ride on home', async ({ page }) => {
    await expect(page.locator('main >> text=Free ride')).toBeVisible();
    await expect(page.locator('main >> text=Start riding')).toBeVisible();
  });

  test('should show sample workouts on home', async ({ page }) => {
    await expect(page.locator('main >> h3:has-text("Sweet Spot 3×8")')).toBeVisible();
    await expect(page.locator('main >> h3:has-text("VO2max 4×4")')).toBeVisible();
    await expect(page.locator('main >> h3:has-text("Endurance 60")')).toBeVisible();
  });
});

test.describe('ErgLite Library', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:1420');
    await page.waitForSelector('.shell', { timeout: 10000 });
    await page.click('nav >> text=Library');
    await expect(page.locator('.chip:has-text("By time")').first()).toBeVisible();
  });

  test('should show workout cards', async ({ page }) => {
    await expect(page.locator('text=Sweet Spot 3×8')).toBeVisible();
    await expect(page.locator('text=VO2max 4×4')).toBeVisible();
    await expect(page.locator('text=Endurance 60')).toBeVisible();
  });

  test('should have edit and ride buttons on workouts', async ({ page }) => {
    await expect(page.locator('button:has-text("Ride")').first()).toBeVisible();
    await expect(page.locator('button:has-text("Edit")').first()).toBeVisible();
  });

  test('should switch to routes tab', async ({ page }) => {
    // The tab might be labeled differently - try multiple selectors
    const routesTab = page.locator('button:has-text("Routes"), .chip:has-text("By distance"), [role="tab"]:has-text("Routes")').first();
    await routesTab.click();
    await expect(page.locator('h1:has-text("Routes")')).toBeVisible();
  });
});

test.describe('ErgLite Workout Editor', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:1420');
    await page.waitForSelector('.shell', { timeout: 10000 });
    await page.click('nav >> text=Library');
    await page.click('text=New workout');
    await page.waitForTimeout(500);
  });

  test('should open workout editor', async ({ page }) => {
    // Check for editor title
    await expect(page.getByText('Workout editor')).toBeVisible({ timeout: 5000 });
    // Check for block type buttons (the "+" buttons)
    await expect(page.getByRole('button', { name: '+ Warm-up' })).toBeVisible();
    await expect(page.getByRole('button', { name: '+ Steady' })).toBeVisible();
  });

  test('should show block details when clicked', async ({ page }) => {
    await expect(page.getByText('Workout editor')).toBeVisible();
    // Click on first block to expand details
    await page.getByRole('button', { name: /1 Warm-up/ }).first().click();
    await expect(page.getByText('Name')).toBeVisible();
    await expect(page.getByText('Duration (min)')).toBeVisible();
  });
});

test.describe('ErgLite Devices', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:1420');
    await page.waitForSelector('.shell', { timeout: 10000 });
    await page.click('nav >> text=Devices');
  });

  test('should show trainer connection status', async ({ page }) => {
    await expect(page.locator('text=No trainer connected')).toBeVisible();
    await expect(page.locator('text=Connect your trainer')).toBeVisible();
  });
});

test.describe('ErgLite Settings', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:1420');
    await page.waitForSelector('.shell', { timeout: 10000 });
    await page.click('nav >> text=Settings');
  });

  test('should show profile settings', async ({ page }) => {
    await expect(page.locator('text=Profile')).toBeVisible();
    await expect(page.locator('text=FTP')).toBeVisible();
  });

  test('should show physics settings', async ({ page }) => {
    await expect(page.locator('text=Physics')).toBeVisible();
    await expect(page.locator('text=Rolling resistance')).toBeVisible();
  });

  test('should show language setting', async ({ page }) => {
    await expect(page.locator('text=Language')).toBeVisible();
    await expect(page.getByRole('button', { name: 'English' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Español' })).toBeVisible();
  });

  test('should show theme setting', async ({ page }) => {
    await expect(page.locator('text=Theme')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Dark' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Light' })).toBeVisible();
  });

  test('should show data info', async ({ page }) => {
    // Use the heading specifically
    await expect(page.getByRole('heading', { name: 'Data' })).toBeVisible();
    await expect(page.locator('text=local SQLite database')).toBeVisible();
  });
});

test.describe('ErgLite Session', () => {
  test.beforeEach(async ({ page }) => {
    // Fake timers: the mock backend drives the session with
    // setTimeout/setInterval, so frozen virtual time makes the countdown
    // deterministic instead of racing the 3-second real countdown.
    await page.clock.install();
    await page.goto('http://localhost:1420');
    await page.waitForSelector('.shell', { timeout: 10000 });
    await page.clock.pauseAt(new Date(Date.now() + 10_000));
    // Ride the first workout card (Sweet Spot 3x8); the mock backend
    // auto-connects the virtual trainer (700 ms) and starts a countdown.
    await page.locator('article.card button:has-text("Ride")').first().click();
    await page.clock.runFor(750); // connect + session start + first tick ("Get ready 2")
    await page.waitForSelector('.ses', { timeout: 10000 });
  });

  test('should skip block during countdown', async ({ page }) => {
    await expect(page.locator('.ses .overlay')).toBeVisible();
    await page.locator('footer button:has-text("Skip block")').click();
    await page.clock.runFor(1000); // next tick broadcasts the new segment
    // The block indicator moves on to the next segment...
    await expect(page.locator('.ses header p.muted')).toContainText('Block 2');
    // ...the countdown keeps running on the new block...
    await expect(page.locator('.ses .overlay')).toBeVisible();
    // ...and the profile cursor sits at the start of the new block.
    await expect(page.locator('.ses .chart svg polygon').first()).toHaveClass(/past/);
  });

  test('should skip block while running', async ({ page }) => {
    await page.clock.runFor(2500); // countdown runs out -> running
    await expect(page.locator('.ses .overlay')).toBeHidden();
    await page.locator('footer button:has-text("Skip block")').click();
    await page.clock.runFor(1000);
    await expect(page.locator('.ses header p.muted')).toContainText('Block 2');
    await expect(page.locator('.ses .overlay')).toBeHidden();
  });

  test('should move the profile cursor to the next block when skipping', async ({ page }) => {
    await page.clock.runFor(2500); // running
    // Right edge of the first block in the chart's 0-1000 viewBox space.
    const firstBlockEndX = await page.evaluate(() => {
      const pts = document.querySelector('.ses .chart svg polygon')?.getAttribute('points') ?? '';
      return +(pts.trim().split(/\s+/).pop() ?? '0,0').split(',')[0];
    });
    const cursorX = () =>
      page.locator('.ses .chart svg .cursor').getAttribute('x1').then((x) => +(x ?? 0));
    // Before the skip the cursor is inside the first block...
    expect(await cursorX()).toBeLessThan(firstBlockEndX);
    await page.locator('footer button:has-text("Skip block")').click();
    await page.clock.runFor(1000); // next tick broadcasts the new segment
    // ...and after it the cursor jumps to the start of the next block,
    // dimming the skipped block as "past".
    expect(await cursorX()).toBeGreaterThanOrEqual(firstBlockEndX);
    await expect(page.locator('.ses .chart svg polygon').first()).toHaveClass(/past/);
  });

  test('should skip block while paused', async ({ page }) => {
    await page.clock.runFor(2500); // running
    await page.locator('footer button.main').click(); // pause
    await page.clock.runFor(1000); // next tick broadcasts the paused state
    await expect(page.locator('.ses .overlay')).toBeVisible();
    await page.locator('footer button:has-text("Skip block")').click();
    await page.clock.runFor(1000);
    await expect(page.locator('.ses header p.muted')).toContainText('Block 2');
    // Still paused: the overlay keeps offering the resume button.
    await expect(page.locator('.ses .overlay button:has-text("Resume")')).toBeVisible();
  });

  test('should keep footer controls visible on short HiDPI-like viewports', async ({ page }) => {
    // 1360x860 device px at 1.5x scaling (e.g. 144 dpi) => 907x573 CSS px.
    await page.setViewportSize({ width: 907, height: 573 });
    const box = await page.locator('.ses footer').boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(573);
  });
});

test.describe('ErgLite Fullscreen', () => {
  test('should toggle with F12 on home and during a session, and resync after external exit', async ({ page }) => {
    await page.goto('http://localhost:1420');
    await page.waitForSelector('.shell', { timeout: 10000 });
    const isFullscreen = () => page.evaluate(() => !!document.fullscreenElement);

    await page.keyboard.press('F12');
    await expect.poll(isFullscreen).toBe(true);
    await expect(page.locator('header button[aria-label="Exit fullscreen"]')).toBeVisible();

    // The Home listener is gone in a session, but F12 must still toggle.
    await page.locator('article.card button:has-text("Ride")').first().click();
    await page.waitForSelector('.ses', { timeout: 10000 });
    await page.keyboard.press('F12');
    await expect.poll(isFullscreen).toBe(false);

    // Exiting outside the UI (ESC equivalent) must resync the button state.
    await page.keyboard.press('F12');
    await expect.poll(isFullscreen).toBe(true);
    await page.evaluate(() => document.exitFullscreen());
    await expect.poll(isFullscreen).toBe(false);
    await page.evaluate(() => { location.hash = '#/home'; });
    await expect(page.locator('header button[aria-label="Fullscreen"]')).toBeVisible();
  });
});