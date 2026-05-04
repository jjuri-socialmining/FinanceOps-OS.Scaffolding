#!/usr/bin/env node
/**
 * Script: init-instance
 * Crea una nueva instancia financiera desde plantillas.
 * Uso: node scripts/init-instance.js --name "mi-empresa"
 */
const fs   = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const nameIdx = args.indexOf('--name');
const name = nameIdx !== -1 ? args[nameIdx + 1] : null;

if (!name) {
  console.log('Uso: node scripts/init-instance.js --name "nombre-instancia"');
  console.log('El nombre debe ser solo minúsculas y guiones (ej: my-company)');
  process.exit(0);
}

if (!/^[a-z0-9-]+$/.test(name)) {
  console.error('✗ Nombre inválido. Solo minúsculas, números y guiones.');
  process.exit(1);
}

const instanceDir = path.join(__dirname, '..', 'web', 'instances', name);

if (fs.existsSync(instanceDir)) {
  console.error(`✗ La instancia '${name}' ya existe. Elimínala primero si quieres recrearla.`);
  process.exit(1);
}

fs.mkdirSync(instanceDir, { recursive: true });

// Copiar templates
const templates = ['config', 'recurring'];
templates.forEach(t => {
  const src = path.join(__dirname, '..', 'templates', `${t}.template.json`);
  const dst = path.join(instanceDir, `${t}.json`);
  let content = JSON.parse(fs.readFileSync(src, 'utf8'));
  // Limpiar comentarios de ejemplo
  if (content.income) content.income = content.income.filter(i => !i._example);
  if (content.expenses) content.expenses = content.expenses.filter(e => !e._example);
  if (content.instance) { content.instance.name = name; content.instance.description = name; }
  if (content._comment) delete content._comment;
  fs.writeFileSync(dst, JSON.stringify(content, null, 2));
});

fs.writeFileSync(path.join(instanceDir, 'transactions.json'), '[]');

console.log(`✓ Instancia '${name}' creada en web/instances/${name}/`);
console.log('');
console.log('Próximos pasos:');
console.log(`  1. Edita web/instances/${name}/config.json → agrega tus cuentas y tasas`);
console.log(`  2. Edita web/instances/${name}/recurring.json → agrega ingresos y egresos fijos`);
console.log(`  3. Agrega "${name}" al selector en web/index.html`);
console.log(`  4. Corre: npm run dev`);
