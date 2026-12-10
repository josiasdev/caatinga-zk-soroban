import { useEffect, useState } from "react";

interface ContractBadgeProps {
  contractId: string;
  networkName: string;
}

function shortenContractId(id: string): string {
  if (id.length <= 14) {
    return id;
  }
  return `${id.slice(0, 6)}…${id.slice(-6)}`;
}

function getStellarExpertUrl(networkName: string, contractId: string): string | null {
  const normalized = networkName.toLowerCase();
  if (normalized === "mainnet" || normalized === "public") {
    return `https://stellar.expert/explorer/public/contract/${contractId}`;
  }
  if (normalized === "testnet") {
    return `https://stellar.expert/explorer/testnet/contract/${contractId}`;
  }
  return null;
}

export function ContractBadge({ contractId, networkName }: ContractBadgeProps) {
  const [copied, setCopied] = useState(false);
  const explorerUrl = getStellarExpertUrl(networkName, contractId);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(contractId);
      setCopied(true);
    } catch {
      // Clipboard API may be unavailable in insecure contexts.
    }
  }

  return (
    <div className="contract-bar" aria-label="Deployed verifier contract">
      <div className="contract-bar__info">
        <span className="eyebrow">Verifier Contract</span>
        <code className="contract-bar__id" title={contractId}>
          {shortenContractId(contractId)}
        </code>
      </div>
      <div className="contract-bar__actions">
        <button
          type="button"
          className="secondary-button contract-bar__btn"
          onClick={() => void handleCopy()}
        >
          {copied ? "Copied!" : "Copy ID"}
        </button>
        {explorerUrl ? (
          <a
            className="contract-bar__link"
            href={explorerUrl}
            target="_blank"
            rel="noreferrer"
          >
            Explorer ↗
          </a>
        ) : null}
      </div>
    </div>
  );
}
