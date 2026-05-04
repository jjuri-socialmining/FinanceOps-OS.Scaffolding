# FINANCEOPS-OS — Claude File Essentials
> Financial Operating System · Family · Personal Business · INC-ready
> Arquitectura WAT: Workflows · Agents · Tools

---

## WHY

Sistema operativo financiero para controlar ingresos, egresos, riesgo
y obligaciones fiscales en múltiples entidades desde una sola arquitectura.
Reemplaza planillas manuales con flujo continuo de datos y alertas proactivas.

Metodología: Lean Sigma — eliminar desperdicio de información, flujo continuo,
mejora incremental. Replicable desde 0 para cualquier entidad nueva.

---

## WHAT — Arquitectura WAT

```
FINANCEOPS-OS/
│
├── CLAUDE.md                        ← leer primero — contexto completo
├── README.md
├── package.json
│
├── workflows/                       ← W: ORQUESTACIÓN (qué pasa y en qué orden)
│   ├── monthly-close.md             ← cierre mensual end-to-end
│   ├── onboard-instance.md          ← crear nueva entidad desde 0
│   ├── risk-alert.md                ← flujo de alerta de riesgo
│   └── tax-report.md                ← generación reporte fiscal
│
├── .claude/agents/                  ← A: AGENTES ESPECIALIZADOS (subagentes)
│   ├── data-sync.md                 ← sincroniza Google Sheets → JSON
│   ├── risk-analyst.md              ← calcula y explica el score de riesgo
│   ├── tax-preparer.md              ← prepara declaraciones e impuestos
│   ├── vault-writer.md              ← genera y actualiza notas Obsidian
│   └── report-builder.md            ← construye reportes ejecutivos
│
├── .claude/commands/                ← slash commands (accesos directos)
│   ├── reporte.md                   ← /reporte [instancia]
│   ├── txn.md                       ← /txn [instancia] [tipo] [monto]
│   ├── vencimientos.md              ← /vencimientos [instancia]
│   ├── riesgo.md                    ← /riesgo [instancia]
│   └── init-instancia.md            ← /init-instancia
│
├── tools/                           ← T: HERRAMIENTAS ATÓMICAS (funciones)
│   ├── read-instance.js             ← leer datos de una instancia
│   ├── write-transaction.js         ← escribir transacción en JSON
│   ├── calculate-risk.js            ← calcular score de riesgo
│   ├── convert-currency.js          ← conversión multi-moneda
│   ├── get-due-dates.js             ← obtener vencimientos próximos
│   └── sync-sheets.js               ← leer Google Sheets via API
│
├── web/                             ← dashboard GitHub Pages
│   ├── index.html
│   ├── js/
│   │   ├── finance.js               ← MOTOR CENTRAL (lógica compartida)
│   │   ├── charts.js
│   │   └── risk.js
│   ├── css/style.css
│   └── instances/
│       ├── family/                  ← entidad 1
│       ├── personal-business/       ← entidad 2
│       └── inc/                     ← entidad 3
│
├── vault/FinanceOps/                ← Obsidian PKM
│   ├── _templates/
│   ├── _instances/
│   └── Dashboard.md
│
├── scripts/                         ← automatizaciones Node.js
│   ├── init-instance.js
│   ├── parse-sheets.js
│   ├── generate-vault-notes.js
│   └── build-report.js
│
├── templates/                       ← plantillas JSON para nuevas instancias
│   ├── config.template.json
│   ├── recurring.template.json
│   └── transactions.template.json
│
└── .github/workflows/               ← CI/CD
    ├── deploy.yml
    └── sync-data.yml
```

---

## SEPARACIÓN WAT — regla de oro

| Capa | Carpeta | Pregunta que responde | Ejemplo |
|------|---------|----------------------|---------|
| **Workflow** | `workflows/` | ¿Qué proceso completo ocurre? | Cierre mensual: sync → calcular → reportar → notificar |
| **Agent** | `.claude/agents/` | ¿Quién lo ejecuta y con qué foco? | `risk-analyst` solo analiza riesgo, nada más |
| **Tool** | `tools/` | ¿Qué acción atómica realiza? | `calculate-risk.js` recibe JSON, devuelve score |

**Regla**: un Tool nunca llama a otro Tool directamente.
Un Agent orquesta Tools. Un Workflow orquesta Agents.

---

## HOW

**Comandos npm**
```bash
npm install
npm run dev                          # live server web/ puerto 3000
npm run init -- --name "inc"         # nueva instancia interactiva
npm run sync -- --instance family    # sync Google Sheets
npm run report -- --instance family  # reporte mensual
npm run build                        # validar antes de push
```

**Flujo de trabajo**
```
Datos     → web/instances/{entidad}/*.json
Lógica    → web/js/finance.js  (NUNCA duplicar aquí)
UI        → web/index.html + web/css/style.css
Vault     → desde Obsidian (no Claude Code)
Deploy    → git push → GitHub Actions automático
```

**Reglas de código — NO negociables**
1. `web/js/finance.js` es la ÚNICA fuente de lógica de negocio
2. Todo monto pasa por `Finance.toCAD()` antes de operar
3. `finance.js` debe correr en browser Y Node.js
4. Sin frameworks JS — solo Vanilla JS
5. CSS variables para todos los colores

**Zonas protegidas — pedir confirmación explícita**
- `vault/.obsidian/`
- `vault/FinanceOps/**/*.md`
- `.github/workflows/`
- `web/instances/*/transactions.json`

---

## Contexto del sistema

Principios: Lean Sigma, Six Sigma, 5S, excelencia operacional.
Decisiones: simplicidad > features, reutilización > duplicación, incremental > reescritura.
Entidades soportadas: family, personal-business, inc (independientes entre sí).
