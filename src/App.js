import React, { useState } from 'react';
import './App.css';
import Display from './components/Display';
import Button from './components/Button';

function App() {
  const [display, setDisplay] = useState("0");
  const [operator, setOperator] = useState(null);
  const [previousValue, setPreviousValue] = useState(null);

  const handleClick = (value) => {
    if (!isNaN(value) || value === '.') {
      // Number or decimal pressed
      setDisplay(prev =>
        prev === "0" && value !== '.' ? value : prev + value
      );
    } else if (value === 'AC') {
      // All Clear
      setDisplay("0");
      setOperator(null);
      setPreviousValue(null);
    } else if (value === 'C') {
      // Backspace (clear last character)
      setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : "0");
    } else if (value === '%') {
      // Percentage: divide current value by 100
      setDisplay(prev => (parseFloat(prev) / 100).toString());
    } else if (value === '±') {
      // Negate: multiply by -1
      setDisplay(prev => (parseFloat(prev) * -1).toString());
    } else if (['+', '-', '*', '/'].includes(value)) {
      // Operator pressed
      setOperator(value);
      setPreviousValue(display);
      setDisplay("0");
    } else if (value === '=') {
      // Calculate result
      if (operator && previousValue != null) {
        const a = parseFloat(previousValue);
        const b = parseFloat(display);
        let result = 0;
        if (operator === '+') result = a + b;
        if (operator === '-') result = a - b;
        if (operator === '*') result = a * b;
        if (operator === '/') result = a / b;
        setDisplay(result.toString());
        setOperator(null);
        setPreviousValue(null);
      }
    }
  };

  return (
    <div className="calculator">
      <Display value={display} />
      <div className="keypad">
        <Button value="AC" onClick={handleClick} className="clear" />
        <Button value="C" onClick={handleClick} className="clear" />
        <Button value="%" onClick={handleClick} />
        <Button value="/" onClick={handleClick} className="operator" />

        <Button value="7" onClick={handleClick} />
        <Button value="8" onClick={handleClick} />
        <Button value="9" onClick={handleClick} />
        <Button value="*" onClick={handleClick} className="operator" />

        <Button value="4" onClick={handleClick} />
        <Button value="5" onClick={handleClick} />
        <Button value="6" onClick={handleClick} />
        <Button value="-" onClick={handleClick} className="operator" />

        <Button value="1" onClick={handleClick} />
        <Button value="2" onClick={handleClick} />
        <Button value="3" onClick={handleClick} />
        <Button value="+" onClick={handleClick} className="operator" />

        <Button value="0" onClick={handleClick} className="zero" />
        <Button value="." onClick={handleClick} />
        <Button value="±" onClick={handleClick} />
        <Button value="=" onClick={handleClick} className="equals" />
      </div>
    </div>
  );
}

export default App;
