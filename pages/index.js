import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function createPaste() {
    if (!content.trim()) {
      setError("Paste content cannot be empty");
      return;
    }

    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/pastes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setResult(data);
      setContent("");
    } catch (err) {
      setError("Server error");
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Pastebin Lite</h1>

      <textarea
        rows={6}
        cols={60}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter your paste text here..."
      />

      <br /><br />

      <button onClick={createPaste}>Create Paste</button>

      <br /><br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: "10px" }}>
          <p>✅ Paste created!</p>
          <a href={result.url} target="_blank" rel="noreferrer">
            {window.location.origin + result.url}
          </a>
        </div>
      )}
    </div>
  );
}
