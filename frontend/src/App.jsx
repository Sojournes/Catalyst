import React, { useState } from "react";
import { TransactionInput } from "./components/TransactionInput";
import { ResultCard } from "./components/ResultCard";

function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (description) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze transaction");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Catalyst</h1>
        <p>Autonomous Financial Transaction Classification Engine</p>
      </div>

      <main style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div
          className="glass-panel"
          style={{ padding: "2rem", marginBottom: "2rem" }}
        >
          <TransactionInput onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>

        {error && (
          <div
            style={{
              color: "var(--error)",
              textAlign: "center",
              marginBottom: "1rem",
            }}
          >
            {error}
          </div>
        )}

        <ResultCard result={result} />
      </main>
    </div>
  );
}

export default App;
