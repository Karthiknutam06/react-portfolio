import { useState } from "react";
import Landing from "./components/Landing";
import Portfolio from "./components/Portfolio";
import "./app.css";

function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  return (
    <>
      {!showPortfolio ? (
        <Landing onEnter={() => setShowPortfolio(true)} />
      ) : (
        <Portfolio />
      )}
    </>
  );
}

export default App;
