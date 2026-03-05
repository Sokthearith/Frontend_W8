import { useState } from "react";

function App() {
  const [isRaining, setIsRaining] = useState(false);

  function handleSunnyClick() {
    setIsRaining(false);
  }

  function handleRainClick() {
    setIsRaining(true);
  }

  const mainClassName = isRaining ? "rainy" : "sunny";
  const title = isRaining ? "rain time" : "sun time";

  return (
    <main className={mainClassName}>
      <h1>{title}</h1>
      <div>
        <button onClick={handleSunnyClick}>Sunny time</button>
        <button onClick={handleRainClick}>Rain time</button>
      </div>
    </main>
  );
}

export default App;