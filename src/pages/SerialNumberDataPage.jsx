import { useState } from 'react';
import SerialNumberData from '../components/SerialNumberData';


function SerialNumberDataPage() {

    const [serialNumber, setSerialNumber] = useState('');
    const [maker, setMaker] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    async function handleSubmit(event) {
        event.preventDefault();
        setError(null);
        setResult(null);

        const url = `${apiBaseUrl}/v1/serial-number/lookup/?serial_number=${serialNumber}&maker=${maker}`;

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            const data = await response.json();
            if (Object.keys(data).length === 0) {
                throw new Error('Response was returned empty');
            }
            setResult(data);
            setSerialNumber('');
            setMaker('');
        } catch (err) {
            setError(err.message);
        }
    }
    
    return (
        <>
            <form onSubmit={handleSubmit}>
                <h1>M1 Garand WW2 Production Data</h1>
                <p>Input your serial number and select the manufacturer to see the month and year your rifle was produced and the correct drawing numbers of associated parts.
    This information is educational and taken under fair use from data gathered by Bruce Canfield and Scott Duff.</p>
                <div className="row mt-4">
                    <div className="col">
                        <label>Serial Number: </label>
                        <input
                            type="text"
                            value={serialNumber}
                            onChange={(e) => setSerialNumber(e.target.value)}
                        />
                    </div>
                </div>
                <div className="row mt-5">
                    <div className="col">
                        <label>Manufacturer: </label>
                        <select value={maker} onChange={(e) => setMaker(e.target.value)}>
                            <option value="">Select a Manufacturer</option>
                            <option value="SA">Springfield Armory</option>
                            <option value="W">Winchester Repeating Arms</option>
                        </select>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary mt-3">Submit</button>
            </form>
            {error && <p className="text-danger">{error}</p>}
            {result && <SerialNumberData data={result} />}
        </>
    )
}
export default SerialNumberDataPage;
