import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function PastePage() {
  const router = useRouter();
  const { id } = router.query;

  const [content, setContent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/pastes?id=${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Paste not found");
        }
        return res.json();
      })
      .then((data) => {
        setContent(data.content);
      })
      .catch(() => {
        setError("Paste not found");
      });
  }, [id]);

  if (error) {
    return (
      <div style={{ padding: "40px", color: "red" }}>
        <h2>{error}</h2>
      </div>
    );
  }

  if (!content) {
    return (
      <div style={{ padding: "40px", color: "white" }}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h1>Paste</h1>

      <pre
        style={{
          background: "#1e1e1e",
          color: "#ffffff",
          padding: "15px",
          borderRadius: "6px",
          whiteSpace: "pre-wrap",
          marginTop: "15px",
        }}
      >
        {content}
      </pre>
    </div>
  );
}

