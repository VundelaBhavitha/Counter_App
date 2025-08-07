import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [counter, setCounter] = useState(() => {
    const saved = localStorage.getItem('counter');
    return saved !== null ? JSON.parse(saved) : 0;
  });

  const [step, setStep] = useState(1);
  const [allowNegative, setAllowNegative] = useState(true);

  const upperBound = 10;
  const lowerBound = allowNegative ? -10 : 0;

  useEffect(() => {
    localStorage.setItem('counter', JSON.stringify(counter));
  }, [counter]);

  const increment = () => {
    if (counter + step <= upperBound) {
      setCounter(counter + step);
    }
  };

  const decrement = () => {
    if (counter - step >= lowerBound) {
      setCounter(counter - step);
    }
  };

  const reset = () => {
    setCounter(0);
  };

  return (
    <div className="App">
      <div className="counter-container">
        <h1>React Counter App</h1>
        <div className={`counter ${counter === upperBound || counter === lowerBound ? 'limit' : ''}`}>
          {counter}
        </div>

        <div className="controls">
          <input
            type="number"
            value={step}
            min="1"
            max="10"
            onChange={e => setStep(Math.max(1, Math.min(10, Number(e.target.value))))}
          />

          <button className="increment" onClick={increment}>+</button>
          <button className="decrement" onClick={decrement}>-</button>
          <button className="reset" onClick={reset}>Reset</button>
        </div>

        <div className="checkbox">
          <label>
            <input
              type="checkbox"
              checked={allowNegative}
              onChange={() => setAllowNegative(!allowNegative)}
            />
            Allow Negative Values
          </label>
        </div>
      </div>
    </div>
  );
}

export default App;
