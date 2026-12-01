import { expect, test } from '@playwright/test';

test.describe('Ayuda, Rastreo, Auth, Accesibilidad y Responsividad (criteriosDePruebas §4.5 y §5)', () => {
  test('Centro de Ayuda renderiza FAQs y valida/envía ticket de soporte', async ({ page }) => {
    await page.goto('/src/pages/help.html');

    await expect(page.locator('#faq-list-root details').first()).toBeVisible();

    // Validación de campos vacíos/cortos
    await page.locator('#support-ticket-form button[type="submit"]').click();
    await expect(page.locator('#ticket-status')).toContainText(/Completa tu correo/i);

    // Envío válido
    await page.locator('#ticket-email').fill('docente@escuela.mx');
    await page.locator('#ticket-subject').fill('Consulta sobre factura escolar');
    await page.locator('#ticket-message').fill('Necesito confirmar los datos fiscales para facturar la lista escolar de primaria.');
    await page.locator('#support-ticket-form button[type="submit"]').click();

    await expect(page.locator('#ticket-status')).not.toContainText(/Completa tu correo/i);
    await expect(page.locator('#ticket-status')).not.toBeEmpty();
  });

  test('Rastreo de pedido localiza pedido demo y rechaza códigos inexistentes', async ({ page }) => {
    await page.goto('/src/pages/track-order.html');

    // Código inexistente
    await page.locator('#track-code').fill('LE-9999-XXXX');
    await page.locator('#track-order-form button[type="submit"]').click();
    await expect(page.locator('#track-result-root')).toContainText(/No encontramos|Ingresa el código/i);

    // Pedido demo válido
    await page.locator('#track-code').fill('LE-2026-0842');
    await page.locator('#track-order-form button[type="submit"]').click();
    await expect(page.locator('#track-result-root')).toContainText(/LE-2026-0842/i);
    await expect(page.locator('#track-result-root .timeline')).toBeVisible();
  });

  test('Páginas de autenticación (login y registro) cargan sin errores y tienen labels accesibles', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    for (const url of ['/src/pages/login.html', '/src/pages/register.html', '/src/pages/forgot-password.html']) {
      const res = await page.goto(url);
      expect(res?.status()).toBe(200);
      await expect(page.locator('a.skip-link')).toHaveAttribute('href', '#main-content');
      await expect(page.locator('main#main-content')).toBeVisible();
      await expect(page.locator('form label').first()).toBeVisible();
    }

    expect(pageErrors).toEqual([]);
  });

  test('Responsividad sin desbordamiento horizontal en móvil (375px), tableta (768px), intermedio (1036px) y escritorio (1280px)', async ({ page }) => {
    const viewports = [
      { name: 'mobile', width: 375, height: 812 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'intermediate', width: 1036, height: 794 },
      { name: 'desktop', width: 1280, height: 800 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/index.html');
      await expect(page.locator('#featured-products-root .product-card').first()).toBeVisible();

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - window.innerWidth;
      });
      expect(overflow, `Desbordamiento horizontal detectado en ${vp.name} (${vp.width}px)`).toBeLessThanOrEqual(2);
    }

    // Verificar que el widget flotante de ayuda no se superponga al botón "Agregar lista al carrito"
    for (const vp of [
      { name: 'mobile', width: 375, height: 812 },
      { name: 'desktop', width: 1280, height: 800 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/src/pages/list-builder.html');
      const addBtn = page.locator('#add-list-to-cart-btn');
      const helpBtn = page.locator('#help-widget-root button').first();
      await expect(addBtn).toBeVisible();
      await expect(helpBtn).toBeVisible();

      const btnBox = await addBtn.boundingBox();
      const helpBox = await helpBtn.boundingBox();
      const overlaps =
        btnBox &&
        helpBox &&
        btnBox.x < helpBox.x + helpBox.width &&
        btnBox.x + btnBox.width > helpBox.x &&
        btnBox.y < helpBox.y + helpBox.height &&
        btnBox.y + btnBox.height > helpBox.y;
      expect(Boolean(overlaps), `Solapamiento entre botón de carrito y widget de ayuda en ${vp.name}`).toBe(false);
    }

    // Verificar menú móvil en 375px
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/index.html');
    const mobileToggle = page.locator('.navbar__mobile-toggle');
    await expect(mobileToggle).toBeVisible();
    await expect(mobileToggle).toHaveAttribute('aria-expanded', 'false');
    await mobileToggle.click();
    await expect(mobileToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#mobile-nav-panel')).toBeVisible();
  });
});
