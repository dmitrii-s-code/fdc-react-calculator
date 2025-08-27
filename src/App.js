import { useState, useRef } from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    e.preventDefault();
    setResult((prev) => prev + Number(inputRef.current.value));
  }

  function minus(e) {
    e.preventDefault();
    setResult((prev) => prev - Number(inputRef.current.value));
  }

  function times(e) {
    e.preventDefault();
    setResult((prev) => prev * Number(inputRef.current.value));
  }

  function divide(e) {
    e.preventDefault();
    const inpValue = inputRef.current.value;

    if (inpValue === "0" || inpValue === "") {
      alert("Cannot divide by zero");
    } else {
      setResult((prev) => prev / Number(inpValue));
    }
  }

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = 0;
  }

  function resetResult(e) {
    e.preventDefault();
    setResult(0);
  }

  return (
    <div className="App">
      <form>
        <h1>Simple calculator app</h1>
        <p ref={resultRef}>{result}</p>

        <input
          pattern="[0-9]"
          ref={inputRef}
          type="number"
          placeholder="Type a number"
        />

        <button onClick={plus}>Add</button>
        <button onClick={minus}>Subtract</button>
        <button onClick={times}>Multiply</button>
        <button onClick={divide}>Divide</button>
        <button onClick={resetInput}>Reset input</button>
        <button onClick={resetResult}>Reset result</button>
      </form>
    </div>
  );
}

export default App;
