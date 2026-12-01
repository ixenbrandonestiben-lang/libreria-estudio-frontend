import { expect, test } from '@playwright/test';

test.describe('Inicio, Cookies, Legal y SEO (criteriosDePruebas §3.5-3.6)', () => {
  test('carga la página principal sin errores de consola y renderiza secciones clave', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/index.html');

    await expect(page).toHaveTitle(/Librería Estudio/i);
    await expect(page.locator('#navbar-root')).toBeVisible();
    await expect(page.locator('#hero-root')).toBeVisible();
    await expect(page.locator('#categories-root')).toBeVisible();
    await expect(page.locator('#featured-products-root .product-card').first()).toBeVisible();
    await expect(page.locator('#footer-root')).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test('banner de cookies respeta rechazo de opcionales, persiste y permite reconfigurar desde footer', async ({ page }) => {
    await page.goto('/index.html');

    const banner = page.getByRole('region', { name: 'Aviso de cookies' });
    await expect(banner).toBeVisible();

    await banner.getByRole('button', { name: 'Rechazar opcionales' }).click();
    await expect(banner).toBeHidden();

    // Verificar persistencia al recargar
    await page.reload();
    await expect(page.getByRole('region', { name: 'Aviso de cookies' })).toBeHidden();

    // Verificar que se puede reabrir el modal de preferencias desde el footer
    await page.locator('#footer-root').getByRole('button', { name: 'Configurar Cookies' }).click();
    const modal = page.locator('#cookie-modal-root [role="dialog"]');
    await expect(modal).toBeVisible();
  });

  test('páginas legales y archivos SEO (robots.txt y sitemap.xml) responden 200 OK', async ({ page, request }) => {
    const legalPages = [
      { url: '/src/pages/terms.html', heading: /Términos/i },
      { url: '/src/pages/privacy.html', heading: /Privacidad/i },
      { url: '/src/pages/cookies-policy.html', heading: /Cookies/i },
    ];

    for (const item of legalPages) {
      const response = await page.goto(item.url);
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toContainText(item.heading);
    }

    const robotsRes = await request.get('/public/robots.txt');
    expect(robotsRes.status()).toBe(200);

    const sitemapRes = await request.get('/public/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
  });
});
