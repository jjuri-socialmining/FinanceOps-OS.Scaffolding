/**
 * Tool: convert-currency
 * Convierte un monto a la moneda base de la instancia.
 */
function convertCurrency(amount, fromCurrency, rates, baseCurrency = 'CAD') {
  if (fromCurrency === baseCurrency) return amount;

  const rateKey = `${fromCurrency}_to_${baseCurrency}`;
  const rate = rates[rateKey];

  if (!rate) {
    throw new Error(`No hay tipo de cambio definido para ${fromCurrency} → ${baseCurrency}`);
  }

  return Math.round(amount * rate * 100) / 100;
}

function toBase(amount, currency, config) {
  return convertCurrency(amount, currency, config.currency.rates, config.currency.base);
}

module.exports = { convertCurrency, toBase };
