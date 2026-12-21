import {useId, useMemo, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  SIMULATION_MESSAGES,
  type SimulationLocale,
} from './messages';
import styles from './styles.module.css';

const TEMPLATE_FIELDS = [
  '{Invoice.Number}',
  '{Customer.Name}',
  '{Invoice.Date}',
  '{For:Items} … {/For}',
  '{Total number "#,##0.00"}',
];

type ParsedJson =
  | {ok: true; data: unknown}
  | {ok: false};

function parseJson(value: string): ParsedJson {
  try {
    return {ok: true, data: JSON.parse(value) as unknown};
  } catch {
    return {ok: false};
  }
}

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asText(value: unknown): string {
  if (value === null || value === undefined) {
    return '—';
  }
  if (typeof value === 'object') {
    return '—';
  }
  const text = String(value).trim();
  return text.length > 0 ? text : '—';
}

function formatAmount(value: unknown, locale: SimulationLocale): string {
  const numeric =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim().length > 0
        ? Number(value)
        : Number.NaN;

  if (!Number.isFinite(numeric)) {
    return asText(value);
  }

  return new Intl.NumberFormat(locale === 'ru' ? 'ru-RU' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numeric);
}

export default function TemplateSimulation() {
  const {i18n} = useDocusaurusContext();
  const locale: SimulationLocale = i18n.currentLocale === 'ru' ? 'ru' : 'en';
  const messages = SIMULATION_MESSAGES[locale];
  const [jsonText, setJsonText] = useState(messages.sampleJson);
  const titleId = useId();
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();

  const parsed = useMemo(() => parseJson(jsonText), [jsonText]);
  const data = parsed.ok ? asRecord(parsed.data) : {};
  const invoice = asRecord(data.Invoice);
  const customer = asRecord(data.Customer);
  const items = Array.isArray(data.Items) ? data.Items : [];
  const playgroundHref =
    locale === 'ru'
      ? 'https://demo.monoreport.net/?lang=ru'
      : 'https://demo.monoreport.net/';

  return (
    <section className={styles.simulation} aria-labelledby={titleId}>
      <header className={styles.header}>
        <div className={styles.titleWrap}>
          <h3 id={titleId} className={styles.title}>
            {messages.title}
          </h3>
          <span className={styles.badge}>{messages.badge}</span>
        </div>
        <button
          type="button"
          className={styles.resetButton}
          onClick={() => setJsonText(messages.sampleJson)}
          disabled={jsonText === messages.sampleJson}
        >
          {messages.reset}
        </button>
      </header>

      <div className={styles.grid}>
        <div className={styles.editorPane}>
          <label className={styles.paneLabel} htmlFor={inputId}>
            {messages.jsonLabel}
          </label>
          <p id={hintId} className={styles.hint}>
            {messages.jsonHint}
          </p>
          <textarea
            id={inputId}
            className={styles.textarea}
            value={jsonText}
            onChange={(event) => setJsonText(event.target.value)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            aria-describedby={parsed.ok ? hintId : `${hintId} ${errorId}`}
            aria-invalid={!parsed.ok}
            rows={16}
          />
          {!parsed.ok && (
            <p id={errorId} className={styles.error} role="alert">
              {messages.invalidJson}
            </p>
          )}

          <div className={styles.templateFields}>
            <span className={styles.paneLabel}>
              {messages.templateFieldsLabel}
            </span>
            <div className={styles.fieldList}>
              {TEMPLATE_FIELDS.map((field) => (
                <code key={field}>{field}</code>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.previewPane}>
          <span className={styles.paneLabel}>{messages.previewLabel}</span>

          {parsed.ok ? (
            <article className={styles.paper} aria-label={messages.previewLabel}>
              <div className={styles.docHeader}>
                <h4 className={styles.docTitle}>
                  {locale === 'ru' ? 'СЧЁТ' : 'INVOICE'}
                </h4>
                <div className={styles.meta}>
                  <div>
                    <span className={styles.metaLabel}>
                      {messages.invoiceNumber}
                    </span>
                    <span className={styles.metaValue}>
                      {asText(invoice.Number)}
                    </span>
                  </div>
                  <div>
                    <span className={styles.metaLabel}>{messages.date}</span>
                    <span className={styles.metaValue}>
                      {asText(invoice.Date)}
                    </span>
                  </div>
                </div>
              </div>

              <div className={styles.billTo}>
                <span className={styles.metaLabel}>{messages.billTo}</span>
                <span className={styles.customerName}>
                  {asText(customer.Name)}
                </span>
              </div>

              <table className={styles.itemsTable}>
                <thead>
                  <tr>
                    <th scope="col">{messages.description}</th>
                    <th scope="col" className={styles.amountCell}>
                      {messages.amount}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.length > 0 ? (
                    items.map((item, index) => {
                      const line = asRecord(item);
                      return (
                        <tr key={index}>
                          <td>{asText(line.Description)}</td>
                          <td className={styles.amountCell}>
                            {formatAmount(line.Amount, locale)}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={2} className={styles.emptyRow}>
                        {messages.noItems}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className={styles.totalRow}>
                <span>{messages.total}</span>
                <strong>{formatAmount(data.Total, locale)}</strong>
              </div>
            </article>
          ) : (
            <div className={styles.previewPaused}>{messages.previewPaused}</div>
          )}

          <p className={styles.footnote}>
            {messages.footnoteBefore}
            <a href={playgroundHref} target="_blank" rel="noopener noreferrer">
              {messages.playgroundLink}
            </a>
            {messages.footnoteAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
