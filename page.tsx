"use client";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const generatePost = async () => {
    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    setResult(data.text);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>AI Social Media Generator</h1>

      <textarea
        style={{ width: "100%", height: 100 }}
        placeholder="Enter your idea..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <br /><br />

      <button onClick={generatePost}>Generate</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>Result:</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}
