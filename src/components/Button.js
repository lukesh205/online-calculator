import React from 'react';
import '../App.css';  // or Button.css if separate

export default function Button({ value, onClick, className }) {
  return (
    <button
      className={`btn ${className}`}
      onClick={() => onClick(value)}
    >
      {value}
    </button>
  );
}
