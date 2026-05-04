/**
 * Tool: sync-sheets
 * Sincroniza Google Sheets → transactions.json
 * Requiere: GOOGLE_SHEET_ID en config.json o variable de entorno
 */
const fs   = require('fs');
const path = require('path');

async function syncSheets(instanceName) {
  const config = JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', 'web', 'instances', instanceName, 'config.json'), 'utf8')
  );

  const sheetId = process.env.GOOGLE_SHEET_ID || config.google_sheet_id;

  if (!sheetId) {
    console.warn('⚠ GOOGLE_SHEET_ID no configurado — usando datos locales');
    return { status: 'offline', new_entries: 0 };
  }

  // TODO: implementar fetch real con Google Sheets API v4
  // URL: https://sheets.googleapis.com/v4/spreadsheets/{sheetId}/values/Sheet1
  // Auth: Service Account o API Key en env vars
  console.log(`→ Conectando con Google Sheets: ${sheetId}`);
  console.log('  [Implementar con Google Sheets API v4]');

  return { status: 'ok', new_entries: 0, message: 'Pendiente implementación API' };
}

if (require.main === module) {
  syncSheets(process.argv[2] || 'family').then(console.log).catch(console.error);
}

module.exports = { syncSheets };
