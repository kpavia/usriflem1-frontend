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

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// SRS dates are stored as MMDDYY text (e.g. "021936"). All SRS entries are 1900s dates.
// Returns a readable date like "Feb 19, 1936", or null if the value isn't a valid MMDDYY.
export function formatMMDDYY(raw) {
    if (!/^\d{6}$/.test(raw ?? '')) return null;
    const month = Number(raw.slice(0, 2));
    const day = Number(raw.slice(2, 4));
    const year = 1900 + Number(raw.slice(4, 6));
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    return `${MONTHS[month - 1]} ${day}, ${year}`;
}
