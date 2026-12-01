import { expect, test } from '@playwright/test';

test.describe('Catálogo, Búsqueda, Filtros Técnicos y Anti-XSS (criteriosDePruebas §3.3 y §4.1)', () => {
  test('carga productos, permite filtrar por categoría/stock, ordenar y limpiar filtros', async ({ page }) => {
    await page.goto('/src/pages/catalog.html');

    const countEl = page.locator('#catalog-count');
    await expect(countEl).toContainText(/artículo/i);
    await expect(page.locator('#catalog-grid-root .product-card').first()).toBeVisible();

    const initialText = await countEl.textContent();

    // Filtrar por solo disponibles
    await page.locator('#filter-stock').check();
    await expect(page.locator('#catalog-grid-root .product-card').first()).toBeVisible();

    // Ordenar por menor precio
    await page.locator('#catalog-sort').selectOption('price_asc');
    await expect(page.locator('#catalog-sort')).toHaveValue('price_asc');

    // Filtrar por primera categoría disponible
    const catSelect = page.locator('#filter-category');
    const secondOptionValue = await catSelect.locator('option').nth(1).getAttribute('value');
    if (secondOptionValue) {
      await catSelect.selectOption(secondOptionValue);
      await expect(countEl).toContainText(/artículo/i);
    }

    // Limpiar filtros restaura el total inicial
    await page.locator('#filter-sidebar-root').getByRole('button', { name: 'Limpiar' }).click();
    await expect(countEl).toHaveText(initialText || '');
  });

  test('buscador del navbar filtra catálogo y navega a detalle de producto', async ({ page }) => {
    await page.goto('/index.html');

    const searchInput = page.locator('#navbar-root .navbar__search input[type="search"], #navbar-root .navbar__search input[type="text"]').first();
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Cuaderno');
    await searchInput.press('Enter');

    await expect(page).toHaveURL(/catalog\.html\?q=Cuaderno/i);
    await expect(page.locator('#catalog-grid-root .product-card').first()).toBeVisible();

    // Abrir detalle del primer producto
    const firstTitle = page.locator('#catalog-grid-root .product-card__title').first();
    const productName = (await firstTitle.textContent()) || '';
    await firstTitle.click();

    await expect(page).toHaveURL(/product\.html\?id=/i);
    await expect(page.locator('main')).toContainText(productName.trim());
  });

  test('protección anti-XSS en búsqueda: payload malicioso nunca ejecuta script', async ({ page }) => {
    const xssPayload = '<img src=x onerror="window.__xssTriggered=true"><script>window.__xssTriggered=true</script>';

    await page.goto(`/src/pages/catalog.html?q=${encodeURIComponent(xssPayload)}`);
    await expect(page.locator('#catalog-count')).toContainText(/0 artículos encontrados/i);

    const triggered = await page.evaluate(() => Boolean(window.__xssTriggered));
    expect(triggered).toBe(false);
  });
});
