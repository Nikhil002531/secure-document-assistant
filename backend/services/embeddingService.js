const axios = require("axios");
const { v4: uuidv4 } = require("uuid");

async function getEmbedding(text) {
  try {
    const response = await axios.post("http://127.0.0.1:11434/api/embeddings", {
      model: "all-minilm",
      prompt: text,
    });

    return response.data.embedding;
  } catch (error) {
    console.error(" Error getting embedding:", error.message);
    return null;
  }
}

async function storeEmbeddings(chunks, documentId) {
  const ids = [];
  const docs = [];
  const embeddings = [];
  const metadatas = [];

  for (let i = 0; i < chunks.length; i++) {
    const text = chunks[i];
    const embedding = await getEmbedding(text);

    if (!embedding) continue;

    ids.push(`${documentId}-${i}`);
    docs.push(text);
    embeddings.push(embedding);
    metadatas.push({
      documentId,
      chunkIndex: i,
      department: user.department,
      role: user.role,
      uploadedBy: user.id,
    })

  }

  try {
    const response = await axios.post("http://127.0.0.1:2100/add", {
      ids: ids,
      documents: docs,
      embeddings: embeddings,
      metadatas,
    });
    console.log(" Stored embeddings in Chroma:", response.statusText);
  } catch (error) {
    console.error(" Error storing in Chroma:", error.message);
  }
}

module.exports = { storeEmbeddings, getEmbedding };

