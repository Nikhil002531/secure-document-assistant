
import React, { useState } from "react";
import { uploadFile } from "../../../utils/api.ts";
import "./UploadForm.css"; // Import custom CSS

const UploadForm: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [docId, setDocId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected && selected.type === "application/pdf") {
      setFile(selected);
      setMessage("");
    } else {
      setMessage("Please select a valid PDF file.");
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("No file selected.");
      return;
    }

    try {
      setLoading(true);
      const res = await uploadFile(file);
      if (res.status === 403 || res.error === "Access Denied") {
        alert("🚫 Access Denied: You are not authorized to upload files.");
        setMessage("Upload blocked due to insufficient permissions.");
        return;
      }
      setMessage("Upload successful!");
      setDocId(res.documentId);
      const extractedResponse = await fetch(`http://localhost:8000/upload/${res.documentId}/extract`, {
        method: "POST",
        credentials: "include",
      });

      if (extractedResponse.status === 403) {
        alert("🚫 Access Denied: You don't have permission to perform this action.");
        setMessage("Extraction blocked due to insufficient permissions.");
        return;
      }

      const extractData = await extractedResponse.json();

      if (extractedResponse.ok) {
        setMessage("Upload + Text Extraction successful ✅");
      } else {
        setMessage("Upload done but extraction failed ❌");
      }
    } catch (err: any) {
      setMessage(`Upload failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-form">
      <h2>Upload PDF</h2>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default UploadForm;
