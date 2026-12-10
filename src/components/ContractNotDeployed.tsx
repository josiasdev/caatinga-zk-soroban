import { useI18n } from "../i18n/LocaleContext.js";
import { appNetwork } from "../network.js";

export function ContractNotDeployed() {
  const { t } = useI18n();

  return (
    <section className="counter-panel" aria-labelledby="not-deployed-title">
      <div className="counter-panel__header">
        <div>
          <p className="eyebrow">{t.notDeployed.eyebrow}</p>
          <h2 id="not-deployed-title">{t.notDeployed.title}</h2>
        </div>
        <span className="network-pill">{appNetwork.name}</span>
      </div>
      <p>
        {t.notDeployed.descriptionBeforeCode}
        <code>caatinga.artifacts.json</code>
        {t.notDeployed.descriptionAfterCode}
      </p>
      <pre className="counter-error" role="note">
        {`npx ctg build verifier
npx ctg zk build main
npx ctg deploy verifier --network ${appNetwork.name} --source <identity>
npx ctg generate verifier --network ${appNetwork.name}
npm run dev`}
      </pre>
    </section>
  );
}
