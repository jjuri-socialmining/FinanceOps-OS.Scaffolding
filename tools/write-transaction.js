/**
 * Tool: write-transaction
 * Agrega una transacción a transactions.json de la instancia.
 * Nunca sobreescribe — solo append.
 */
const fs   = require('fs');
const path = require('path');

function writeTransaction(instanceName, transaction) {
  const filePath = path.join(__dirname, '..', 'web', 'instances', instanceName, 'transactions.json');

  if (!fs.existsSync(filePath)) {
    throw new Error(`transactions.json no encontrado para instancia '${instanceName}'`);
  }

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  const entry = {
    id:       Date.now() + '_' + instanceName,
    fecha:    transaction.fecha || new Date().toISOString().split('T')[0],
    tipo:     transaction.tipo,
    monto:    parseFloat(transaction.monto),
    moneda:   transaction.moneda || 'CAD',
    desc:     transaction.desc,
    cat:      transaction.cat || 'other',
    instance: instanceName
  };

  if (!['ingreso', 'egreso'].includes(entry.tipo)) {
    throw new Error("tipo debe ser 'ingreso' o 'egreso'");
  }
  if (isNaN(entry.monto) || entry.monto <= 0) {
    throw new Error('monto debe ser un número positivo');
  }

  data.push(entry);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  console.log(`✓ Transacción agregada: ${entry.tipo} $${entry.monto} ${entry.moneda} — ${entry.desc}`);
  return entry;
}

// CLI: node tools/write-transaction.js family egreso 3431 "Arriendo mayo" housing
if (require.main === module) {
  const [,, inst, tipo, monto, desc, cat] = process.argv;
  writeTransaction(inst, { tipo, monto, desc, cat });
}

module.exports = { writeTransaction };
