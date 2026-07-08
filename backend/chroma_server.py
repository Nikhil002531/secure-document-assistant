from flask import Flask, request, jsonify
import chromadb
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

client = chromadb.Client()
collection = client.get_or_create_collection("secure-docs")


@app.route("/add", methods=["POST"])
def add_embeddings():
    data = request.json
    ids = data["ids"]
    docs = data["documents"]
    embeddings = data["embeddings"]
    metadatas = data["metadatas"]

    collection.add(
        ids=ids,
        documents=docs,
        embeddings=embeddings,
        metadatas=metadatas
    )
    return jsonify({"message": "embeddings stored successfully", "count": len(ids)})


@app.route("/query", methods=["POST"])
def query_embedding():
    data = request.json
    query_embedding = data["embedding"]
    top_k = data.get("top_k", 3)
    user_department = data["department"]
    user_role = data["role"]

    if user_role == "superadmin":
        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k
        )
    else:
        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k,
            where={"department": user_department}
        )

    return jsonify(results)


if __name__ == "__main__":
    app.run(port=2100)
