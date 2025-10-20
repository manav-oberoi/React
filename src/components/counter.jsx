import React, { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0); // Use state for reactivity

  const increase = () => {
    setCounter(counter + 1); // Update state
  };

  const decrease = () => {
    setCounter(counter - 1); // Update state
  };

  return (
    <div>
      <h1>{counter}</h1>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
    </div>
  );
};

export default Counter;
