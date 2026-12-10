# caatinga-zk-soroban (Português)

> **Idiomas:** [English](README.md) · [Português](README.pt.md) · [Español](README.es.md)

Scaffold Zero-Knowledge (ZK) para **Stellar Soroban** baseado no template do framework **Caatinga** (`@caatinga/cli`, `@caatinga/core`, `@caatinga/client`, `@caatinga/zk`).

## O que já funciona vs. O que depende de setup local

| Área | Situação atual | Observações |
| :--- | :--- | :--- |
| Prévia Demo Offline | Pronto na UI | Permite testar `c = a * b`, `input.json` e `public.json` sem conectar carteira |
| Circuito Multiplicador (`circuits/main.circom`) | Pronto | Circom 2.1.6 (`groth16` / `bls12381`) |
| Contrato Verificador (`contracts/verifier/`) | Pronto | Rust `soroban-sdk = "27.0.6"` (`wasm32v1-none`) |
| Verificação On-Chain | Requer deploy + setup | Execute `caatinga:build`, `caatinga:zk:setup`, `caatinga:deploy`, `caatinga:generate` |
| Hospedagem Estática (Vercel) | Pronto com `vercel.json` | Consulte `.env.example` para variáveis `VITE_CAATINGA_*` |

## Fluxo rápido (para desenvolvimento e testes)

```bash
npm install
npm test                    # testes do contrato Rust (contracts/verifier)
npm run caatinga:build      # compila o contrato Soroban para wasm32v1-none
npm run caatinga:zk:setup   # compila o circuito e gera a prova em .artifacts/zk/main/
npm run caatinga:deploy     # implanta na Testnet
npm run caatinga:generate   # gera bindings TypeScript em src/bindings/verifier/
npm run dev                 # inicia a dApp React + Vite
```
