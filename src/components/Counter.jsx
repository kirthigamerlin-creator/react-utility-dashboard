import { useState, useEffect } from "react";
import "./style.css";

const Counter = () => {

    const [count, setCount] = useState(0);
    const [limitFlag, setLimitFlag] = useState(false);
    const [decrementFlag, setDecrementFlag] = useState(false);

    useEffect(() => {
        if (count === 0 && decrementFlag) {
            setLimitFlag(true);
        }
    }, [count, decrementFlag]);

    const incrementCounter = () => {
        setCount(count + 1);
        setLimitFlag(false);
    }

    const decrementCounter = () => {     
        setDecrementFlag(true);
        if (count > 0) {
            setCount(count - 1);
            setLimitFlag(false);
        }
    }

    const resetCounter = () => {
        setCount(0);
        setLimitFlag(false);
        setDecrementFlag(false);
    }

    return (
        <div className="card">
            <h2>Counter</h2>
            <div className="counter-value">{count}</div>

            <div className="btn-group">
                <button onClick={decrementCounter}>-</button>
                <button onClick={resetCounter}>Reset</button>
                <button onClick={incrementCounter}>+</button>
            </div>
            {limitFlag && <p>Minimum limit reached</p>}
        </div>
    );
}

export default Counter;