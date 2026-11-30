import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import LookupForm from '../components/LookupForm';
import SrsRecords from '../components/SrsRecords';
import { validateSerial } from '../lib/serialLookup';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
const PAGE_PATH = '/srs-lookup/';
const FORM_PROPS = { path: PAGE_PATH, showMaker: false };

// Turn a DRF 400 body like {"serial_number": ["..."]} into one readable message.
function messageFromErrorBody(body) {
    if (!body || typeof body !== 'object') return null;
    const messages = Object.values(body).flat().filter((m) => typeof m === 'string');
    return messages.length ? messages.join(' ') : null;
}


function SrsLookupPage() {
    const [searchParams] = useSearchParams();
    const serialParam = searchParams.get('serial_number') ?? '';
    const hasQuery = serialParam !== '';

    const { sn, error: serialError } = validateSerial(serialParam);
    const validationError = hasQuery ? serialError : null;
    const queryKey = hasQuery && !validationError ? sn : null;

    // The last finished request: { key, status: 'done' | 'error', data, message }
    const [result, setResult] = useState({ key: null });

    useEffect(() => {
        if (!queryKey) return;

        const controller = new AbortController();
        const params = new URLSearchParams({ serial_number: queryKey });

        fetch(`${apiBaseUrl}/v1/srs/lookup/?${params.toString()}`, { signal: controller.signal })
            .then(async (response) => {
                const body = await response.json().catch(() => null);
                if (!response.ok) {
                    throw new Error(messageFromErrorBody(body) ?? `Request failed with status ${response.status}`);
                }
                setResult({ key: queryKey, status: 'done', data: body });
            })
            .catch((err) => {
                if (err.name === 'AbortError') return;
                setResult({ key: queryKey, status: 'error', message: err.message });
            });

        return () => controller.abort();
    }, [queryKey]);

    let lookup;
    if (validationError) lookup = { status: 'error', message: validationError };
    else if (result.key !== queryKey) lookup = { status: 'loading' };
    else lookup = result;

    if (!hasQuery) {
        return (
            <>
                <title>SRS Lookup — US Rifle M1</title>
                <div className="container-site">
                    <div className="page-intro">
                        <span className="eyebrow">Springfield Research Service</span>
                        <h1>SRS serial number lookup</h1>
                        <p>
                            Search M1 serial numbers documented by the Springfield Research Service:
                            the date, model, and where or how each rifle was recorded.
                        </p>
                    </div>
                    <div className="lookup-page-form">
                        <LookupForm variant="card" {...FORM_PROPS} submitLabel="Search SRS" note="Most rifles have no SRS record" />
                    </div>
                </div>
            </>
        );
    }

    const records = lookup.status === 'done' ? lookup.data.records ?? [] : [];

    return (
        <>
            <title>{`SRS ${serialParam} — US Rifle M1`}</title>

            <div className="lookup-bar-band">
                <LookupForm
                    key={searchParams.toString()}
                    variant="bar"
                    {...FORM_PROPS}
                    initialSerial={serialParam}
                    busy={lookup.status === 'loading'}
                />
            </div>

            <div className="results container-site">
                <nav className="breadcrumb-trail" aria-label="Breadcrumb">
                    <Link to={PAGE_PATH}>SRS Lookup</Link> <span aria-hidden="true">/</span> Result
                </nav>

                {lookup.status === 'loading' && (
                    <div className="status-panel" role="status">
                        <p>Searching SRS records for {serialParam}…</p>
                    </div>
                )}

                {lookup.status === 'error' && (
                    <div className="status-panel status-panel--error" role="alert">
                        <h2>Lookup failed</h2>
                        <p>{lookup.message}</p>
                    </div>
                )}

                {lookup.status === 'done' && records.length === 0 && (
                    <div className="status-panel" role="status">
                        <h2>No SRS record for serial {serialParam}</h2>
                        <p>
                            That's common. Only a small share of serial numbers appear in SRS records.{' '}
                            <Link to={`/serial-number-data?${new URLSearchParams({ serial_number: serialParam, maker: 'SA' })}`}>
                                See production data for this serial
                            </Link>.
                        </p>
                    </div>
                )}

                {lookup.status === 'done' && records.length > 0 && (
                    <SrsRecords serialNumber={lookup.data.serial_number} records={records} />
                )}
            </div>
        </>
    );
}
export default SrsLookupPage;
