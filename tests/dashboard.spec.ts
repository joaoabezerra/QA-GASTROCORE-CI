import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

// RASCUNHO: depende de pages/login.page.ts (branch E2E-login)
test.describe('Dashboard', () => {
    test.skip(!process.env.E2E_EMAIL || !process.env.E2E_SENHA, 'Credenciais não configuradas');

    test('deve sair da tela de login com credenciais válidas', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.acessar();
        await loginPage.login(process.env.E2E_EMAIL!, process.env.E2E_SENHA!);

        await expect(loginPage.campoSenha()).toBeHidden();
    });
});
