# /txn — Registrar transacción rápida

## Uso
```
/txn family ingreso 1637 "Aporte quincenal"
/txn personal-business egreso 500 "Honorarios contador" professional
/txn inc egreso 800 "Software licencias" subscriptions 2026-05-10
```

## Formato
```
/txn [instancia] [tipo] [monto] [descripción] [categoría?] [fecha?] [moneda?]
```

## Instrucciones para Claude
1. Parsear argumentos
2. Ejecutar: `node tools/write-transaction.js`
3. Si el monto cambia el balance >10% → invocar agente `risk-analyst`
4. Confirmar con balance actualizado del mes
