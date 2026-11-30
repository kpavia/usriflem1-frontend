import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAKERS, validateSerial } from '../lib/serialLookup';

/**
 * Serial number lookup form, shared by the production-data lookup and the SRS lookup.
 * Submitting navigates to `${path}?serial_number=…` (plus `&maker=…` when the
 * manufacturer toggle is shown), so every result has a shareable URL.
 *
 * variant:  'card' (home page / empty lookup page) or 'bar' (compact, above results).
 * path:     the page to navigate to on submit.
 * showMaker: show the Springfield / Winchester toggle (SRS records have no maker, so it's off there).
 * note:     small text next to the submit button on the card variant.
 */
function LookupForm({
    variant = 'card',
    path = '/serial-number-data',
    showMaker = true,
    submitLabel = 'Look up rifle',
    note = 'WWII production, Springfield Armory & Winchester',
    initialSerial = '',
    initialMaker = 'SA',
    busy = false,
}) {
    const [serial, setSerial] = useState(initialSerial);
    const [maker, setMaker] = useState(initialMaker);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const idPrefix = `lookup-${variant}-${path.replace(/[^a-z]/g, '')}`;

    function handleSubmit(event) {
        event.preventDefault();
        const { sn, error: validationError } = validateSerial(serial);
        setError(validationError);
        if (validationError) return;
        const params = new URLSearchParams({ serial_number: sn });
        if (showMaker) params.set('maker', maker);
        navigate(`${path}?${params.toString()}`);
    }

    const serialField = (
        <input
            id={`${idPrefix}-serial`}
            className="field-input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="e.g. 1234567"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${idPrefix}-error` : undefined}
        />
    );

    const makerToggle = showMaker && (
        <div className="segmented" role="group" aria-labelledby={`${idPrefix}-maker-label`}>
            {MAKERS.map((m) => (
                <button
                    key={m.value}
                    type="button"
                    aria-pressed={maker === m.value}
                    onClick={() => setMaker(m.value)}
                >
                    {m.label}
                </button>
            ))}
        </div>
    );

    const errorText = error && <p id={`${idPrefix}-error`} className="field-error" role="alert">{error}</p>;

    if (variant === 'bar') {
        return (
            <form className="lookup-bar container-site" onSubmit={handleSubmit} noValidate>
                <label className="field-label" htmlFor={`${idPrefix}-serial`}>New lookup</label>
                {serialField}
                {showMaker && <span id={`${idPrefix}-maker-label`} className="visually-hidden">Manufacturer</span>}
                {makerToggle}
                <button type="submit" className="btn-brass btn-brass--sm" disabled={busy}>Look up</button>
                {errorText}
            </form>
        );
    }

    return (
        <form className="lookup-card" onSubmit={handleSubmit} noValidate>
            <div>
                <label className="field-label" htmlFor={`${idPrefix}-serial`}>Receiver serial number</label>
                {serialField}
                {errorText}
            </div>
            {showMaker && (
                <fieldset>
                    <legend id={`${idPrefix}-maker-label`} className="field-label">Manufacturer</legend>
                    {makerToggle}
                </fieldset>
            )}
            <div className="lookup-card__actions">
                <button type="submit" className="btn-brass" disabled={busy}>
                    {submitLabel}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </button>
                {note && <span className="muted small">{note}</span>}
            </div>
        </form>
    );
}
export default LookupForm;
