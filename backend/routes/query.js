const express = require("express");
const { getEmbedding } = require("../services/embeddingService");
const axios = require("axios");
const router = express.Router();
const checkRole = require("../services/roleMiddleware.js")


router.post("/", checkRole("superadmin", "admin", "manager", "employee", "guest"), async (req, res) => {
  try {
    console.log("📥 /query route hit!");
    const { query } = req.body;
    if (!query) {
      return res.json({ "error": "Query not found" })
    }

    const query_embedding = await getEmbedding(query);
    if (!query_embedding) {
      return res.json({ "error": "query was not embedded" })
    }

    const query_results = await axios.post("http://127.0.0.1:2100/query", {
      embedding: query_embedding,
      top_k: 3,
      department: req.user.department,
    })

    const chunks = query_results.data.documents[0];

    const cleanChunks = chunks
      .map(chunk => chunk.trim())
      .filter(chunk =>
        chunk.length > 40 && /[a-zA-Z]/.test(chunk) // at least some text and not just symbols
      );

    if (cleanChunks.length === 0) {
      return res.json({ answer: "No relevant content found in the document." });
    }


    const prompt = `
You are an AI assistant. Use the following context to answer the question concisely.

[CONTEXT START]
${cleanChunks.join("\n\n")}
[CONTEXT END]

Question: ${query}
Answer:
`;
    //prompt here.
    console.log("🔍 Top chunks:", chunks);
    console.log("📨 Prompt sent to Gemma:\n", prompt);

    const gemmaResponse = await axios.post("http://127.0.0.1:11434/api/generate", {
      model: "gemma:2b",
      prompt: prompt,
      stream: false,
    });
    console.log("💡 Gemma output:", gemmaResponse.data.response);
    const answer = gemmaResponse.data.response;

    res.json({
      answer,
    })
  }

  catch (error) {
    console.error("Error occured while generating the response", error.message);
    res.status(500).json({ error: "Internal Server Error" })
  }
})

module.exports = router;
