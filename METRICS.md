# Metrics — `caatinga-zk-soroban`

Métricas verificáveis da arquitetura atual do projeto:

| Indicador | Valor observado | Fonte |
| :--- | :--- | :--- |
| Circuito ZK | `Multiplier` (`a * b = c`, Circom 2.1.6) | `circuits/main.circom` |
| Protocolo / Curva | Groth16 / `bls12381` | `caatinga.config.ts` |
| Contrato Verificador | `soroban-sdk = "27.0.6"` (`wasm32v1-none`) | `README.md` / `caatinga.config.ts` |
| Rede padrão | `testnet` (`https://soroban-testnet.stellar.org`) | `caatinga.config.ts` |
| Checagem de tipos TypeScript | `tsc --noEmit` -> 0 erros | Validação local |
