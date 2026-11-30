import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import LookupForm from '../components/LookupForm';
import { MAKERS, validateSerial } from '../lib/serialLookup';
import SerialNumberData from '../components/SerialNumberData';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

// Turn a DRF 400 body like {"serial_number": ["..."]} into one readable message.
function messageFromErrorBody(body) {
    if (!body || typeof body !== 'object') return null;
    const messages = Object.values(body).flat().filter((m) => typeof m === 'string');
    return messages.length ? messages.join(' ') : null;
}


function SerialNumberDataPage() {
    const [searchParams] = useSearchParams();
    const serialParam = searchParams.get('serial_number') ?? '';
    const makerParam = (searchParams.get('maker') ?? 'SA').toUpperCase();
    const hasQuery = serialParam !== '';

    // Validate the URL params during render; only a valid query is sent to the API.
    const { sn, error: serialError } = validateSerial(serialParam);
    const validationError = !hasQuery ? null
        : serialError ?? (MAKERS.some((m) => m.value === makerParam) ? null : 'Choose Springfield Armory or Winchester.');
    const queryKey = hasQuery && !validationError ? `${sn}|${makerParam}` : null;

    // The last finished request: { key, status: 'done' | 'not-found' | 'error', data, message }
    const [result, setResult] = useState({ key: null });

    useEffect(() => {
        if (!queryKey) return;

        const controller = new AbortController();
        const params = new URLSearchParams({ serial_number: sn, maker: makerParam });

        fetch(`${apiBaseUrl}/v1/serial-number/lookup/?${params.toString()}`, { signal: controller.signal })
            .then(async (response) => {
                const body = await response.json().catch(() => null);
                if (!response.ok) {
                    throw new Error(messageFromErrorBody(body) ?? `Request failed with status ${response.status}`);
                }
                if (!body || Object.keys(body).length === 0) {
                    setResult({ key: queryKey, status: 'not-found' });
                } else {
                    setResult({ key: queryKey, status: 'done', data: body });
                }
            })
            .catch((err) => {
                if (err.name === 'AbortError') return;
                setResult({ key: queryKey, status: 'error', message: err.message });
            });

        return () => controller.abort();
    }, [queryKey, sn, makerParam]);

    let lookup;
    if (validationError) lookup = { status: 'error', message: validationError };
    else if (result.key !== queryKey) lookup = { status: 'loading' };
    else lookup = result;

    // No serial in the URL: show the full intro and lookup card.
    if (!hasQuery) {
        return (
            <>
                <title>Serial Number Lookup — US Rifle M1</title>
                <div className="container-site">
                    <div className="page-intro">
                        <span className="eyebrow">WWII Production Data</span>
                        <h1>M1 Garand serial number lookup</h1>
                        <p>
                            Enter your serial number and choose the manufacturer to see the month and year
                            your rifle was produced and the drawing numbers of its associated parts.
                        </p>
                    </div>
                    <div className="lookup-page-form">
                        <LookupForm variant="card" />
                    </div>
                </div>
            </>
        );
    }

    const makerLabel = MAKERS.find((m) => m.value === makerParam)?.label ?? makerParam;

    return (
        <>
            <title>{`Serial ${serialParam} (${makerLabel}) — US Rifle M1`}</title>

            <div className="lookup-bar-band">
                {/* key remounts the form so its fields follow the URL */}
                <LookupForm
                    key={searchParams.toString()}
                    variant="bar"
                    initialSerial={serialParam}
                    initialMaker={makerParam}
                    busy={lookup.status === 'loading'}
                />
            </div>

            <div className="results container-site">
                <nav className="breadcrumb-trail" aria-label="Breadcrumb">
                    <Link to="/serial-number-data">Serial Lookup</Link> <span aria-hidden="true">/</span> Result
                </nav>

                {lookup.status === 'loading' && (
                    <div className="status-panel" role="status">
                        <p>Looking up serial {serialParam}…</p>
                    </div>
                )}

                {lookup.status === 'not-found' && (
                    <div className="status-panel status-panel--error" role="alert">
                        <h2>No production record found</h2>
                        <p>
                            We couldn't find {makerLabel} serial {serialParam}. Check the number on the
                            receiver heel and that the right manufacturer is selected.
                        </p>
                    </div>
                )}

                {lookup.status === 'error' && (
                    <div className="status-panel status-panel--error" role="alert">
                        <h2>Lookup failed</h2>
                        <p>{lookup.message}</p>
                    </div>
                )}

                {lookup.status === 'done' && <SerialNumberData data={lookup.data} />}
            </div>
        </>
    );
}
export default SerialNumberDataPage;
