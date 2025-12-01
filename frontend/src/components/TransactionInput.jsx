import React, { useState } from "react";

export function TransactionInput({ onAnalyze, isLoading }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAnalyze(input);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="input-group">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="e.g., STARBUCKS STORE 03294, AMZN Mktpl payments..."
        disabled={isLoading}
      />
      <button
        type="submit"
        className="btn-primary"
        disabled={isLoading || !input.trim()}
      >
        {isLoading ? "Analyzing..." : "Categorize"}
      </button>
    </form>
  );
}
