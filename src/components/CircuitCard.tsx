import { useCallback, useEffect, useMemo, useState } from "react";
import { buildVerifyProofBindingArgs } from "@caatinga/zk/browser";
import { formatCaatingaError } from "@caatinga/core/browser";
import { useWallet } from "@caatinga/client/react";
import { caatingaClient } from "../caatinga.js";
import { useI18n } from "../i18n/LocaleContext.js";
import { LoadingModal } from "./LoadingModal.js";
import { fetchZkProofBundle, ZkArtifactsError } from "../zk/fetch-artifacts.js";
import { toBindingVerifyProofArgs } from "../zk/binding-args.js";
import { appNetwork } from "../network.js";

function multiplySignals(a: string, b: string): string {
  return (BigInt(a) * BigInt(b)).toString();
}

function isValidSignal(value: string): boolean {
  return value.trim().length > 0 && /^-?\d+$/.test(value.trim());
}

export function CircuitCard() {
  const { publicKey } = useWallet();
  const { t } = useI18n();
  const [a, setA] = useState("3");
  const [b, setB] = useState("11");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [verified, setVerified] = useState<boolean | null>(null);
  const [artifactsReady, setArtifactsReady] = useState<boolean | null>(null);

  const expectedOutput = useMemo(() => {
    if (!isValidSignal(a) || !isValidSignal(b)) {
      return "—";
    }

    try {
      return multiplySignals(a.trim(), b.trim());
    } catch {
      return "—";
    }
  }, [a, b]);

  const refreshArtifactsStatus = useCallback(async () => {
    try {
      await fetchZkProofBundle();
      setArtifactsReady(true);
    } catch {
      setArtifactsReady(false);
    }
  }, []);

  useEffect(() => {
    void refreshArtifactsStatus();
  }, [refreshArtifactsStatus]);

  function downloadInputJson() {
    setError(null);

    if (!isValidSignal(a) || !isValidSignal(b)) {
      setError(t.circuit.invalidSignalsError);
      return;
    }

    const payload = JSON.stringify({ a: a.trim(), b: b.trim() }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "input.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function verifyProof() {
    if (!publicKey) {
      setError(t.circuit.connectWalletError);
      return;
    }

    setLoading(true);
    setError(null);
    setVerified(null);

    try {
      const { proof, vk, publicSignals } = await fetchZkProofBundle();
      const bindingArgs = toBindingVerifyProofArgs(
        buildVerifyProofBindingArgs({ proof, vk, publicSignals })
      );
      const result = await caatingaClient
        .contract("verifier")
        .read<boolean>("verify_proof", bindingArgs);

      setVerified(result === true);
      setArtifactsReady(true);
    } catch (caught) {
      if (caught instanceof ZkArtifactsError) {
        setArtifactsReady(false);
      }
      setError(formatCaatingaError(caught));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="counter-panel" aria-labelledby="circuit-title">
      {loading ? <LoadingModal label={t.circuit.verifyingModal} /> : null}

      <div className="counter-panel__header">
        <div>
          <p className="eyebrow">{t.circuit.eyebrow}</p>
          <h2 id="circuit-title">{t.circuit.title}</h2>
        </div>
        <span className="network-pill">{appNetwork.name}</span>
      </div>

      <p>
        {t.circuit.instructionsPart1}
        <code>input.json</code>
        {t.circuit.instructionsPart2}
        <code>npx ctg zk prove main</code>
        {t.circuit.instructionsPart3}
      </p>

      <div className="zk-form">
        <label>
          <span>a</span>
          <input value={a} onChange={(event) => setA(event.target.value)} inputMode="numeric" />
        </label>
        <label>
          <span>b</span>
          <input value={b} onChange={(event) => setB(event.target.value)} inputMode="numeric" />
        </label>
        <div className="zk-form__preview">
          <span className="eyebrow">{t.circuit.expectedOutput}</span>
          <strong>c = {expectedOutput}</strong>
        </div>
      </div>

      <div className="counter-actions">
        <button type="button" onClick={downloadInputJson} disabled={loading}>
          {t.circuit.downloadInput}
        </button>
        <button type="button" onClick={() => void verifyProof()} disabled={loading || !publicKey}>
          {loading ? t.circuit.verifying : t.circuit.verifyProof}
        </button>
        <button
          className="secondary-button"
          type="button"
          onClick={() => void refreshArtifactsStatus()}
          disabled={loading}
        >
          {t.circuit.refreshArtifacts}
        </button>
      </div>

      {artifactsReady === false ? (
        <pre className="counter-error" role="note">
          {t.circuit.missingArtifactsNote}
        </pre>
      ) : null}

      {verified === true ? (
        <p className="zk-success" role="status">
          {t.circuit.verifiedSuccess}
        </p>
      ) : verified === false ? (
        <p className="counter-error" role="status">
          {t.circuit.verificationFailedBeforeCode}
          <code>npx ctg zk prove main</code>
          {t.circuit.verificationFailedAfterCode}
        </p>
      ) : null}

      {error ? (
        <pre className="counter-error" role="alert">
          {error}
        </pre>
      ) : null}
    </section>
  );
}
