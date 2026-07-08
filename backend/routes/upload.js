const express = require("express");
const router = express.Router();
const upload = require("../config/multer.js");
const Document = require("../models/document.js");
const fs = require("fs");
const PdfParse = require("pdf-parse");
const { storeEmbeddings } = require("../services/embeddingService.js");
const checkRole = require("../services/roleMiddleware.js")

const CHUNK_SIZE = 500; // characters per chunk

function chunkText(text, chunkSize = CHUNK_SIZE) {
  const chunks = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    const chunk = text.slice(i, i + chunkSize);
    chunks.push(chunk);
  }
  return chunks;
}

router.post("/", checkRole("superadmin", "admin", "manager"), upload.single('file'), async (req, res) => {

  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded or invalid file type" });
    }

    const file = req.file;
    const user = req.user;

    const newDocument = new Document({
      title: file.originalname,
      originalName: file.originalname,
      storedName: file.filename,
      filePath: file.path,
      fileSize: file.size,
      department: user.department,
      accessLevel: 'internal', // default
      allowedRoles: ['admin', 'manager'], // default; customize later
      uploadedBy: req.user.id,
      status: 'uploaded',
    });

    await newDocument.save();
    console.log("doc", newDocument);

    res.status(200).json({
      message: "File uploaded successfully",
      documentId: newDocument._id,
    });
  }
  catch (error) {
    console.log("Upload error", error);
    res.status(500).json({ error: "internal server console.error" });
  }

});

router.post("/:id/extract", checkRole("superadmin", "admin", "manager"), async (req, res) => {
  const docId = req.params.id;
  try {
    const documentObj = await Document.findById(docId);
    if (!documentObj) {
      return res.status(400).json({ message: "Document not found" });
    }

    const fileBuffer = fs.readFileSync(documentObj.filePath);
    const fileData = await PdfParse(fileBuffer);

    const chunks = chunkText(fileData.text); // chunkText
    await storeEmbeddings(chunks, docId, req.user);
    documentObj.content = fileData.text;
    documentObj.status = "parsed";



    await documentObj.save();
    res.json({
      message: "PDF content extracted and saved successfully.",
    });
  }
  catch (error) {
    console.error("Text extraction failed:", error);
    res.status(500).json({ error: "Failed to extract text" });
  }

})


module.exports = router;
