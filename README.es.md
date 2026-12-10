# caatinga-zk-soroban (Español)

> **Idiomas:** [English](README.md) · [Português](README.pt.md) · [Español](README.es.md)

Scaffold Zero-Knowledge (ZK) para **Stellar Soroban** basado en la plantilla del framework **Caatinga** (`@caatinga/cli`, `@caatinga/core`, `@caatinga/client`, `@caatinga/zk`).

## Qué funciona hoy vs. Qué requiere configuración local

| Área | Estado actual | Notas |
| :--- | :--- | :--- |
| Vista previa Demo Offline | Lista en la UI | Prueba `c = a * b`, `input.json` y `public.json` sin conectar billetera |
| Circuito Multiplicador (`circuits/main.circom`) | Listo | Circom 2.1.6 (`groth16` / `bls12381`) |
| Contrato Verificador (`contracts/verifier/`) | Listo | Rust `soroban-sdk = "27.0.6"` (`wasm32v1-none`) |
| Verificación On-Chain | Requiere deploy + setup | Ejecuta `caatinga:build`, `caatinga:zk:setup`, `caatinga:deploy`, `caatinga:generate` |
| Despliegue Estático (Vercel) | Listo con `vercel.json` | Consulta `.env.example` para las variables `VITE_CAATINGA_*` |

## Flujo rápido (desarrollo y pruebas)

```bash
npm install
npm test                    # pruebas del contrato Rust (contracts/verifier)
npm run caatinga:build      # compila el contrato Soroban a wasm32v1-none
npm run caatinga:zk:setup   # compila el circuito y genera la prueba en .artifacts/zk/main/
npm run caatinga:deploy     # despliega en Testnet
npm run caatinga:generate   # genera los bindings TypeScript en src/bindings/verifier/
npm run dev                 # inicia la dApp React + Vite
```
