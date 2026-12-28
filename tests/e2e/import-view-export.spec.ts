import { expect, test } from '@playwright/test';

test('opens the local DICOM tool shell', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Local DICOM JPEG Tool' })).toBeVisible();
  await expect(page).toHaveTitle('DICOM 转 JPG（本地批量转换） | Local DICOM JPEG Tool');
  await expect(page.getByText('DICOM 转 JPG · 本地处理 · 默认隐藏患者字段 · 非诊断', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: '选择 DICOM 文件' })).toBeVisible();
  await expect(page.getByTestId('dicom-viewport')).toContainText('未选择 DICOM');
  await expect(page.getByRole('button', { name: '选择导出文件夹' })).toBeVisible();
  await expect(page.getByRole('button', { name: '开始批量导出' })).toBeVisible();
  await expect(page.getByRole('link', { name: '使用说明 / User guide' })).toHaveCount(0);
  await expect(page.getByLabel('包含个人信息')).not.toBeChecked();
  await expect(page.getByText('当前会把 PatientName / PatientID 烧录到 JPEG。')).toBeHidden();
});

test('keeps the active mobile panel after a shell rerender', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const bottomTabs = page.locator('.bottom-tab-bar');
  const exportTab = bottomTabs.locator('.bottom-tab-btn').nth(2);
  const rightPanel = page.locator('.right-panel');

  await exportTab.click();

  await expect(rightPanel).toBeVisible();
  await expect(exportTab).toHaveClass(/bottom-tab-btn--active/);

  await page.getByLabel('语言').selectOption('en');
  await expect(page).toHaveTitle('DICOM to JPG (local batch conversion) | Local DICOM JPEG Tool');
  await expect(page.locator('.app-header p')).toContainText('Patient fields hidden by default');

  await expect(rightPanel).toBeVisible();
  await expect(exportTab).toHaveClass(/bottom-tab-btn--active/);
});

test('switches theme and updates the data-theme attribute', async ({ page }) => {
  await page.goto('/');

  const themeSelect = page.getByLabel('主题');
  await expect(themeSelect).toBeVisible();

  await themeSelect.selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await themeSelect.selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await themeSelect.selectOption('sci-fi');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'sci-fi');

  await themeSelect.selectOption('system');
  const dataTheme = await page.locator('html').getAttribute('data-theme');
  expect(dataTheme === 'light' || dataTheme === 'dark').toBe(true);
});

test.describe('static discovery entry', () => {
  test.use({ javaScriptEnabled: false });

  test('shows the bilingual non-diagnostic entry and guide without JavaScript', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Local DICOM JPEG Tool' })).toBeVisible();
    await expect(page).toHaveTitle('DICOM 转 JPG（本地批量转换） | Local DICOM JPEG Tool');
    await expect(page.getByText('默认隐藏患者字段不等于图像已脱敏', { exact: false })).toBeVisible();
    await expect(page.getByText('Enable JavaScript to open the application.', { exact: false })).toBeVisible();
    await expect(page.getByText('Pixel-embedded identifying information is not automatically removed.', { exact: false })).toBeVisible();
    await expect(page.getByRole('link', { name: '使用说明 / User guide' })).toHaveAttribute('href', 'https://github.com/blackkcold/dcmconverter#readme');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://blackkcold.github.io/dcmconverter/');
  });
});
