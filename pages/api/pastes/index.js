import crypto from "crypto";

// In-memory storage (allowed by PDF)
const store = new Map();

export default function handler(req, res) {

  // 👉 CREATE PASTE
  if (req.method === "POST") {
    const { content } = req.body;

    if (!content || typeof content !== "string") {
      return res.status(400).json({ error: "Invalid content" });
    }

    const id = crypto.randomBytes(6).toString("hex");
    store.set(id, content);

    return res.status(200).json({
      id,
      url: `/p/${id}`,
    });
  }

  // 👉 READ PASTE
  if (req.method === "GET") {
    const rawId = req.query.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;

    const content = store.get(id);

    if (!content) {
      return res.status(404).json({ error: "Paste not found" });
    }

    return res.status(200).json({
      id,
      content,
    });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
