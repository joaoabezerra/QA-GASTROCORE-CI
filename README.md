# QA-GASTROCORE-CI

[![QA E2E](https://github.com/joaoabezerra/QA-GASTROCORE-CI/actions/workflows/qa-e2e.yml/badge.svg)](https://github.com/joaoabezerra/QA-GASTROCORE-CI/actions/workflows/qa-e2e.yml)

## Estratégia da esteira

Os testes rodam a cada push e pull request na `main`, manualmente (com escolha do navegador) e toda noite, para detectar falhas no ambiente.
A matriz cobre Chromium, Firefox e WebKit sem interromper os demais quando um falha, com limite de tempo e cancelamento de execuções antigas.
No CI há 2 retentativas, screenshot e trace para diagnóstico, e o relatório HTML fica disponível por 7 dias, mesmo com falha.

## Como rodar

```bash
npm ci
npx playwright install
npm test
```
