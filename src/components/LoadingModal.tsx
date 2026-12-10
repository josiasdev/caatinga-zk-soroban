import { useI18n } from "../i18n/LocaleContext.js";

interface LoadingModalProps {
  label?: string;
}

export function LoadingModal({ label }: LoadingModalProps) {
  const { t } = useI18n();
  const resolvedLabel = label ?? t.loading.defaultLabel;

  return (
    <div className="loading-modal" role="status" aria-live="polite" aria-label={resolvedLabel}>
      <div className="loading-modal__card">
        <span className="loading-modal__spinner" aria-hidden="true" />
        <span className="loading-modal__label">{resolvedLabel}</span>
      </div>
    </div>
  );
}
