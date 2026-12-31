import { type Page } from '@playwright/test';

// RASCUNHO: seletores ainda não conferidos no GastroCore Lab
export class LoginPage {
    constructor(private readonly page: Page) {}

    campoEmail = () => this.page.getByLabel(/e-?mail/i);
    campoSenha = () => this.page.getByLabel(/senha/i).first();
    botaoEntrar = () => this.page.getByRole('button', { name: /entrar|acessar/i });

    async acessar(): Promise<void> {
        await this.page.goto('/');
    }

    async login(email: string, senha: string): Promise<void> {
        await this.campoEmail().fill(email);
        await this.campoSenha().fill(senha);
        await this.botaoEntrar().click();
    }
}
