import React from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a,setA] = React.useState("");
  const [b,setB] = React.useState("");
  const [result,setResult] = React.useState("");
  const [error,setError] = React.useState(false);
  /* You will need some function to handle the key pressed and button events */
  const onA = (event) => {
    setA(event.target.value);
  }
  const onB = (event) => {
    setB(event.target.value);
  }
  const compute = () => {
    const aNum = parseFloat(a);
    const bNum = parseFloat(b);
    if (isNaN(aNum) || isNaN(bNum)) {
      setError(true);
      setResult("");
    } else {
      setError(false);
      setResult(aNum + bNum);
    }
  }
  /* You will need some function to handle the key pressed and button events */

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */
      error && <span style={{color: "red"}}>Please enter valid numbers</span>
      }
      <input disabled value={error ? "" : result}  />
      <button onClick={compute}>Compute</button>
    </main>
  );
}

export default App;
