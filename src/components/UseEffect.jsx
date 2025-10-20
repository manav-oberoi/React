import React, { useState, useEffect } from "react";

const UseEffectComponent = () => {
  const [counter, setCounter] = useState(10);

  useEffect(() => {
    console.log("useEffect is running");
    document.title = counter; // Update the document title
  }, [counter]); // Dependency array ensures useEffect runs only when `counter` changes

  return (
    <div>
      <h1>UseEffect Hook</h1>
      <h1>{counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>Click</button>
    </div>
  );
};

export default UseEffectComponent;
