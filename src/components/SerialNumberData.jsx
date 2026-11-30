import { useState } from 'react';

// Part arrays returned by /v1/serial-number/lookup/, in display order.
// Each entry has drawing_number (followers use revision_number), and may have sn_range and notes.
const PARTS = [
    { key: 'op_rods', label: 'Operating rod' },
    { key: 'bolts', label: 'Bolt' },
    { key: 'trigger_housings', label: 'Trigger housing' },
    { key: 'trigger_guards', label: 'Trigger guard' },
    { key: 'triggers', label: 'Trigger' },
    { key: 'hammers', label: 'Hammer' },
    { key: 'safeties', label: 'Safety' },
    { key: 'bullet_guides', label: 'Bullet guide' },
    { key: 'followers', label: 'Follower', numberField: 'revision_number' },
];

const MAKER_NAMES = { SA: 'Springfield Armory', W: 'Winchester Repeating Arms' };

function formatSerial(sn) {
    const n = Number(sn);
    return Number.isFinite(n) ? n.toLocaleString('en-US') : String(sn ?? '');
}


function PartRows({ label, entries, numberField }) {
    if (!entries || entries.length === 0) {
        return (
            <tbody>
                <tr>
                    <th scope="row">{label}</th>
                    <td colSpan={3} className="muted">No record for this serial</td>
                </tr>
            </tbody>
        );
    }

    return (
        <tbody className={entries.length > 1 ? 'has-many' : undefined}>
            {entries.map((entry, i) => (
                <tr key={`${entry[numberField]}-${i}`}>
                    {i === 0 && <th scope="rowgroup" rowSpan={entries.length}>{label}</th>}
                    <td className="dwg">{entry[numberField] || '—'}</td>
                    <td className={entry.sn_range ? 'range' : 'range is-empty'}>{entry.sn_range || '—'}</td>
                    <td className={entry.notes ? 'notes' : 'notes is-empty'}>{entry.notes || ''}</td>
                </tr>
            ))}
        </tbody>
    );
}


function SerialNumberData({ data }) {
    const [copied, setCopied] = useState(false);
    const maker = MAKER_NAMES[data.maker] ?? data.maker;
    const stock = data.stock ?? {};

    async function copyLink() {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    }

    return (
        <div className="results__grid">
            <section className="summary-card" aria-label="Rifle summary">
                <div>
                    <span className="summary-card__label">Manufacturer</span>
                    <span className="summary-card__maker">{maker}</span>
                </div>
                <div>
                    <span className="summary-card__label">Receiver serial</span>
                    <span className="summary-card__serial">{formatSerial(data.sn)}</span>
                </div>
                <div className="summary-card__date-block">
                    <span className="summary-card__label">Manufactured</span>
                    <span className="summary-card__date">
                        <span className="summary-card__month">{data.month}</span>
                        <span className="summary-card__year">{data.year}</span>
                    </span>
                </div>
                {stock.cartouche && (
                    <div>
                        <span className="summary-card__label">Stock cartouche</span>
                        <span className="summary-card__stock">
                            {stock.cartouche}{stock.notes ? ` — ${stock.notes}` : ''}
                        </span>
                    </div>
                )}
                <div className="summary-card__actions">
                    <button type="button" className="btn-ghost" onClick={copyLink}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
                            <path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
                        </svg>
                        <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
                    </button>
                    <button type="button" className="btn-ghost" onClick={() => window.print()}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 9V3h12v6" />
                            <rect x="4" y="9" width="16" height="8" rx="1" />
                            <path d="M7 14h10v7H7z" />
                        </svg>
                        Print sheet
                    </button>
                </div>
            </section>

            <section className="parts-card" aria-labelledby="parts-heading">
                <div className="parts-card__head">
                    <h2 id="parts-heading">Possible correct parts</h2>
                    <span className="muted small">Drawing numbers in use around this serial</span>
                </div>
                <div className="table-scroll">
                    <table className="parts-table">
                        <thead>
                            <tr>
                                <th scope="col">Part</th>
                                <th scope="col">Drawing no.</th>
                                <th scope="col">Serial range</th>
                                <th scope="col">Notes</th>
                            </tr>
                        </thead>
                        {PARTS.map((part) => (
                            <PartRows
                                key={part.key}
                                label={part.label}
                                entries={data[part.key]}
                                numberField={part.numberField ?? 'drawing_number'}
                            />
                        ))}
                    </table>
                </div>
                <p className="parts-card__foot">
                    Data from research by Bruce Canfield and Scott Duff, used for educational purposes.
                    Verify against the published references.
                </p>
            </section>
        </div>
    );
}
export default SerialNumberData;
