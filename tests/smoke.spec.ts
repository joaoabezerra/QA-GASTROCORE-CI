import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - verificações iniciais', () => {
    test('deve carregar a página inicial com o título correto', async ({ page }) => {
        const resposta = await page.goto('/');

        expect(resposta?.ok()).toBeTruthy();
        await expect(page).toHaveTitle(/GastroCore ERP/);
    });

    test('deve informar a descrição do produto', async ({ page }) => {
        await page.goto('/');

        await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /CMV/);
    });

    test('deve disponibilizar o logotipo', async ({ request }) => {
        const resposta = await request.get('/gastrocore-logo.svg');

        expect(resposta.status()).toBe(200);
        expect(resposta.headers()['content-type']).toContain('svg');
    });
});
