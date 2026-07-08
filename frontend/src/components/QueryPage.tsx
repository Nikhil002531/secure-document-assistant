import React, { useState } from "react";
import "./QueryPage.css";

const QueryPage: React.FC = () => {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleQuery = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setAnswer("");
    setError("");

    try {
      const response = await fetch("http://localhost:8000/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: query.trim() }), // 👈 renamed to "query"
      });

      if (!response.ok) {
        throw new Error("API error");
      }

      const data = await response.json();
      setAnswer(data.answer || "No response.");
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="query-container">
      <h1>🔍 Ask your document</h1>

      <textarea
        className="query-textarea"
        rows={4}
        placeholder="Ask something like: What is the internship policy?"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button className="query-button" onClick={handleQuery} disabled={loading}>
        {loading ? "Thinking..." : "Get Answer"}
      </button>

      {error && <p className="query-error">{error}</p>}

      {answer && (
        <div className="query-answer">
          <h3>💬 Answer:</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

export default QueryPage;
