import { useState } from 'react';
import './style.css';

const RandomNumber = () => {

    const [randomNo, setRandomNo] = useState(null);

    const generateRandomNo = () => {
        setRandomNo(Math.floor(Math.random() * 100) + 1);
    }

    return (
        <div className="card random-card">
            <h2>Random Number Generator</h2>
            <div className="random-content">
                {randomNo !== null ? (<div className="random-value">{randomNo}</div>) : (<p>No number generated yet</p>)}
            </div>
            <button className="generate-btn" onClick={generateRandomNo}>
                Generate Number
            </button>
        </div>
    );
}

export default RandomNumber;