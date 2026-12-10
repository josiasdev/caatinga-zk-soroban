import { useI18n } from "../i18n/LocaleContext.js";
import { SUPPORTED_LOCALES } from "../i18n/translations.js";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div className="lang-switcher" role="group" aria-label={t.language.switcherLabel}>
      {SUPPORTED_LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            className={active ? "lang-switcher__btn lang-switcher__btn--active" : "lang-switcher__btn"}
            onClick={() => setLocale(item.code)}
            aria-pressed={active}
            title={item.nativeName}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
