import { useMemo, useState } from "react";

function isValidInteger(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && /^-?\d+$/.test(trimmed);
}

export function DemoPreview() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("11");

  const valid = isValidInteger(a) && isValidInteger(b);

  const output = useMemo(() => {
    if (!valid) {
      return "—";
    }
    try {
      return (BigInt(a.trim()) * BigInt(b.trim())).toString();
    } catch {
      return "—";
    }
  }, [a, b, valid]);

  const inputPayload = useMemo(
    () =>
      valid
        ? JSON.stringify({ a: a.trim(), b: b.trim() }, null, 2)
        : "// Enter valid integer values for a and b",
    [a, b, valid]
  );

  const publicSignalsPayload = useMemo(
    () => (valid && output !== "—" ? JSON.stringify([output], null, 2) : "// Pending valid signals"),
    [output, valid]
  );

  return (
    <section className="counter-panel demo-panel" aria-labelledby="demo-title">
      <div className="counter-panel__header">
        <div>
          <p className="eyebrow">Interactive Demo (Offline Preview)</p>
          <h2 id="demo-title">Explore the Multiplier Circuit</h2>
        </div>
        <span className="network-pill">No wallet required</span>
      </div>

      <p>
        Try the Groth16 circuit constraint <code>c = a * b</code> locally without connecting a
        wallet. Private inputs stay off-chain; only the public output <code>c</code> and proof
        artifacts are verified on-chain when a wallet is connected.
      </p>

      <div className="zk-form">
        <label>
          <span>Private input a</span>
          <input value={a} onChange={(event) => setA(event.target.value)} inputMode="numeric" />
        </label>
        <label>
          <span>Private input b</span>
          <input value={b} onChange={(event) => setB(event.target.value)} inputMode="numeric" />
        </label>
        <div className="zk-form__preview">
          <span className="eyebrow">Derived public output</span>
          <strong>c = {output}</strong>
        </div>
      </div>

      <div className="demo-json-grid">
        <div>
          <p className="eyebrow">circuits/input.json (private)</p>
          <pre className="demo-code">{inputPayload}</pre>
        </div>
        <div>
          <p className="eyebrow">public.json (public signals)</p>
          <pre className="demo-code">{publicSignalsPayload}</pre>
        </div>
      </div>
    </section>
  );
}
