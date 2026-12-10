import { WalletProvider, useWallet } from "@caatinga/client/react";
import type { CaatingaArtifacts } from "@caatinga/core/browser";
import artifactsJson from "../caatinga.artifacts.json";
import { CircuitCard } from "./components/CircuitCard";
import { ContractNotDeployed } from "./components/ContractNotDeployed";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { WalletButton } from "./components/WalletButton";
import { WalletModal } from "./components/WalletModal";
import { LocaleProvider, useI18n } from "./i18n/LocaleContext.js";
import { appNetwork } from "./network.js";
import { stellarWalletAdapter } from "./wallet.js";

const artifacts = artifactsJson as CaatingaArtifacts;
const verifierContractId = artifacts.networks?.[appNetwork.name]?.contracts?.verifier?.contractId;
const isDeployed = Boolean(verifierContractId);

function AppBody() {
  const { publicKey } = useWallet();
  const { t } = useI18n();

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">{t.app.eyebrow}</p>
          <h1>caatinga-zk-soroban</h1>
        </div>
        <div className="topbar__actions">
          <LanguageSwitcher />
          <WalletButton />
        </div>
      </header>

      {!isDeployed ? (
        <ContractNotDeployed />
      ) : publicKey ? (
        <CircuitCard />
      ) : (
        <section className="counter-panel" aria-labelledby="connect-title">
          <div className="counter-panel__header">
            <div>
              <p className="eyebrow">{t.app.connectEyebrow}</p>
              <h2 id="connect-title">{t.app.connectTitle}</h2>
            </div>
            <span className="network-pill">{appNetwork.name}</span>
          </div>
          <p>{t.app.connectDescription}</p>
        </section>
      )}
    </main>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <WalletProvider adapter={stellarWalletAdapter} options={{ persist: true }}>
        <AppBody />
        <WalletModal />
      </WalletProvider>
    </LocaleProvider>
  );
}
