export const MAKERS = [
    { value: 'SA', label: 'Springfield Armory' },
    { value: 'W', label: 'Winchester' },
];

// Mirrors the API's SerialNumberMakerSerializer: digits only, up to 7, max 6,100,500.
export function validateSerial(raw) {
    const sn = raw.replace(/[\s,]/g, '');
    if (!sn) return { sn, error: 'Enter a receiver serial number.' };
    if (!/^\d{1,7}$/.test(sn) || Number(sn) > 6100500) {
        return { sn, error: 'Serial numbers are digits only, up to 7 digits.' };
    }
    return { sn, error: null };
}
