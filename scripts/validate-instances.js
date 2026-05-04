#!/usr/bin/env node
/**
 * Script: validate-instances
 * Valida que todas las instancias tienen la estructura correcta.
 */
const fs   = require('fs');
const path = require('path');

const instancesDir = path.join(__dirname, '..', 'web', 'instances');
const instances = fs.readdirSync(instancesDir).filter(d =>
  fs.statSync(path.join(instancesDir, d)).isDirectory()
);

let allOk = true;

instances.forEach(inst => {
  const dir = path.join(instancesDir, inst);
  const required = ['config.json', 'recurring.json', 'transactions.json'];
  required.forEach(file => {
    const fp = path.join(dir, file);
    if (!fs.existsSync(fp)) {
      console.error(`✗ ${inst}/${file} — FALTA`);
      allOk = false;
    } else {
      try { JSON.parse(fs.readFileSync(fp, 'utf8')); console.log(`✓ ${inst}/${file}`); }
      catch(e) { console.error(`✗ ${inst}/${file} — JSON INVÁLIDO: ${e.message}`); allOk = false; }
    }
  });
});

if (allOk) console.log('\n✓ Todas las instancias son válidas');
else { console.error('\n✗ Hay errores — corrige antes de hacer push'); process.exit(1); }
