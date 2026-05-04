#!/usr/bin/env node
/**
 * Script: parse-sheets
 * Descarga datos de Google Sheets y los convierte a transactions.json
 * Uso: node scripts/parse-sheets.js --instance family
 * Requiere: GOOGLE_SHEET_ID en config.json o variable de entorno
 */
const { syncSheets } = require('../tools/sync-sheets');
const args = process.argv.slice(2);
const instIdx = args.indexOf('--instance');
const instance = instIdx !== -1 ? args[instIdx + 1] : 'family';

console.log(`Sincronizando instancia: ${instance}`);
syncSheets(instance).then(result => {
  console.log('Resultado:', result);
}).catch(e => {
  console.error('Error:', e.message);
  process.exit(1);
});
