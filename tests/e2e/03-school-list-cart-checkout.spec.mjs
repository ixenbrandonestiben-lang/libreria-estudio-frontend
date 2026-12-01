import { expect, test } from '@playwright/test';

test.describe('Cotizador de Listas, Carrito y Checkout (criteriosDePruebas §3.6 y §4.2-4.4)', () => {
  test('cotiza una lista escolar con coincidencias y no encontrados, agrega al carrito y persiste al recargar', async ({ page }) => {
    await page.goto('/src/pages/list-builder.html');

    await expect(page.locator('#school-list-rows-root')).toBeVisible();
    await expect(page.locator('#school-list-total')).not.toHaveText('$0.00');

    // Cotizar lista personalizada mezclando existentes y un artículo inexistente
    const rawList = [
      '2 Cuaderno profesional cuadro chico',
      '1 Calculadora científica',
      '1 Artículo imaginario inexistente xyz999',
    ].join('\n');

    await page.locator('#school-list-input').fill(rawList);
    await page.locator('#quote-list-btn').click();

    await expect(page.locator('#school-list-rows-root')).toContainText(/Cuaderno|Calculadora/i);
    await expect(page.locator('#school-list-total')).not.toHaveText('$0.00');

    // Agregar lista disponible al carrito -> abre drawer
    await page.locator('#add-list-to-cart-btn').click();
    const drawer = page.getByRole('dialog', { name: 'Carrito de compras' });
    await expect(drawer).toBeVisible();
    await expect(drawer.locator('.cart-drawer__item').first()).toBeVisible();

    // Cerrar con Escape (accesibilidad teclado)
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();

    // Recargar y verificar persistencia en el contador del carrito
    await page.reload();
    const cartCountText = await page.locator('.navbar__cart-count').textContent();
    expect(Number(cartCountText)).toBeGreaterThan(0);
  });

  test('checkout exige aceptar Términos y Condiciones y completa pedido válido', async ({ page }) => {
    // 1. Agregar un producto disponible desde catálogo
    await page.goto('/src/pages/catalog.html');
    const firstAddBtn = page.locator('#catalog-grid-root .product-card button:not([disabled])').first();
    await expect(firstAddBtn).toBeVisible();
    await firstAddBtn.click();

    // 2. Abrir carrito y navegar a checkout
    await page.locator('.navbar__cart-btn').click();
    const drawer = page.getByRole('dialog', { name: 'Carrito de compras' });
    await expect(drawer).toBeVisible();
    await drawer.getByRole('link', { name: 'Finalizar compra' }).click();

    await expect(page).toHaveURL(/checkout\.html/i);
    await expect(page.locator('#checkout-summary-root')).toContainText(/Total a pagar/i);

    // 3. Llenar datos válidos SIN marcar Términos y Condiciones -> debe bloquear
    await page.locator('#checkout-name').fill('María González');
    await page.locator('#checkout-email').fill('maria.gonzalez@ejemplo.mx');
    await page.locator('#checkout-phone').fill('5512345678');
    await page.locator('#checkout-street').fill('Av. Reforma 123, Col. Centro');
    await page.locator('#checkout-cp').fill('06000');
    await page.locator('#checkout-city').fill('Ciudad de México');
    await page.locator('#checkout-state').fill('CDMX');

    await page.locator('#checkout-form button[type="submit"]').click();
    await expect(page.locator('#checkout-error')).toContainText(/Términos y Condiciones/i);

    // 4. Aceptar Términos y Condiciones y confirmar pedido
    await page.locator('#checkout-form input[name="termsAccepted"]').check();
    await page.locator('#checkout-form button[type="submit"]').click();

    // Debe redirigir al historial de pedidos y vaciar carrito
    await expect(page).toHaveURL(/orders\.html/i);
    await expect(page.locator('.navbar__cart-count')).toHaveText('0');
  });
});
