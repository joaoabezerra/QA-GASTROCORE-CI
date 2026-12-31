const fs = require('fs');

const navegador = process.argv[2];
let texto = `### Testes E2E - ${navegador}\n\n`;

if (fs.existsSync('results.json')) {
    const { stats } = JSON.parse(fs.readFileSync('results.json', 'utf8'));
    texto += '| Passaram | Falharam | Instáveis | Ignorados |\n|---|---|---|---|\n';
    texto += `| ${stats.expected} | ${stats.unexpected} | ${stats.flaky} | ${stats.skipped} |\n`;
} else {
    texto += 'Os testes não geraram resultado. Confira o log do job.\n';
}

fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto);
