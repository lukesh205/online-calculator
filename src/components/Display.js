import React from 'react';
import '../App.css';  // or a Display.css if preferred

export default function Display({ value }) {
  return (
    <div className="display">
      {value}
    </div>
  );
}
