import { Link } from 'react-router-dom';
import { formatMMDDYY } from '../lib/serialLookup';

function formatSerial(sn) {
    const n = Number(sn);
    return Number.isFinite(n) ? n.toLocaleString('en-US') : String(sn ?? '');
}


function SrsRecords({ serialNumber, records }) {
    const firearms = [...new Set(records.map((r) => r.firearm).filter(Boolean))];

    return (
        <div className="results__grid">
            <section className="summary-card" aria-label="SRS summary">
                <div>
                    <span className="summary-card__label">Receiver serial</span>
                    <span className="summary-card__serial">{formatSerial(serialNumber)}</span>
                </div>
                <div className="summary-card__date-block">
                    <span className="summary-card__label">Historical Records</span>
                    <span className="summary-card__date">{records.length}</span>
                </div>
                {firearms.length > 0 && (
                    <div>
                        <span className="summary-card__label">Firearm</span>
                        <span className="summary-card__stock">{firearms.join(', ')}</span>
                    </div>
                )}
                <div className="summary-card__actions">
                    <Link
                        className="btn-ghost"
                        to={`/serial-number-data?${new URLSearchParams({ serial_number: String(serialNumber), maker: 'SA' })}`}
                    >
                        Production data for this serial
                    </Link>
                </div>
            </section>

            <section className="parts-card" aria-labelledby="srs-heading">
                <div className="parts-card__head">
                    <h2 id="srs-heading">Historical Ordnance Records</h2>
                    {/* <span className="muted small">In the order they appear in the source</span> */}
                </div>
                <div className="table-scroll">
                    <table className="parts-table srs-table">
                        <thead>
                            <tr>
                                <th scope="col">Date</th>
                                <th scope="col">Model</th>
                                <th scope="col">Reported Use</th>
                                {/* <th scope="col">Volume</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {records.map((r, i) => {
                                const readable = formatMMDDYY(r.date);
                                return (
                                    <tr key={`${r.date}-${i}`}>
                                        <th scope="row">
                                            <span className="srs-date">{readable ?? r.date ?? '—'}</span>
                                            {/* {readable && <span className="srs-date__raw">{r.date}</span>} */}
                                        </th>
                                        <td className={r.model ? 'dwg' : 'dwg is-empty'}>{r.model || '—'}</td>
                                        <td className="srs-usage">{r.usage}</td>
                                        {/* <td className={r.source ? 'srs-vol' : 'srs-vol is-empty'}>{r.source || '—'}</td> */}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                <p className="parts-card__foot">
                    This lookup provides historical ordnance data for research purposes and is not affiliated with, endorsed by, or a substitute for official Springfield Research Service publications or archival research letters.
                </p>
            </section>
        </div>
    );
}
export default SrsRecords;
