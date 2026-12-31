import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test.describe('Login', () => {
    // Só roda quando as credenciais existem (Secrets do GitHub)
    test.skip(!process.env.E2E_EMAIL || !process.env.E2E_SENHA, 'Credenciais não configuradas');

    test('deve recusar senha incorreta', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.acessar();
        await loginPage.login(process.env.E2E_EMAIL!, 'senha-incorreta-123');

        await expect(loginPage.campoSenha()).toBeVisible();
    });
});
