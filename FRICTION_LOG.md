# Friction Log — `caatinga-zk-soroban`

Registro objetivo de atritos encontrados durante o desenvolvimento e a colaboração multi-ambiente:

1. **`node_modules/` versionado entre sistemas operacionais:**
   - **Sintoma:** ao rodar `npm run build` em Windows ARM64, os binários em `node_modules/.bin/` não possuem extensão `.cmd` e o Rollup exige o pacote nativo `@rollup/rollup-win32-arm64-msvc`.
   - **Contorno seguro (sem alterar `node_modules/` no Git):** executar `node ./node_modules/typescript/bin/tsc --noEmit` para checagem de tipos ou rodar `npm ci` em ambiente Linux/CI (ex.: Vercel / GitHub Actions).
2. **Experiência inicial sem carteira conectada:**
   - **Sintoma:** avaliadores sem extensão Stellar instalada ou sem contrato implantado na rede viam apenas a tela de bloqueio.
   - **Melhoria aplicada:** adição do componente `DemoPreview` (prévia offline do circuito `Multiplier` e dos JSONs `input.json` / `public.json`) sem impactar o fluxo on-chain.
