# FINANCEOPS-OS
> Financial Operating System — Family · Personal Business · INC-ready

Sistema operativo financiero replicable con arquitectura WAT (Workflows · Agents · Tools).

## Iniciar desde 0

```bash
git clone https://github.com/TU_USUARIO/FINANCEOPS-OS.git
cd FINANCEOPS-OS
npm install
npm run init -- --name "family"
claude
```

## Arquitectura WAT

| Capa | Ubicación | Rol |
|------|-----------|-----|
| Workflows | `workflows/` | Orquestación de procesos completos |
| Agents | `.claude/agents/` | Subagentes especializados por dominio |
| Tools | `tools/` | Funciones atómicas reutilizables |

Ver `CLAUDE.md` para arquitectura completa.
