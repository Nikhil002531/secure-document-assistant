const { Schema, default: mongoose } = require("mongoose");

const documentSchema = new Schema({
  title: String,
  originalName: String,
  storedName: String,
  fileSize: Number,
  content: {
    type: String,
    default: "",
  },
  filePath: String,
  department: String,
  accessLevel: {
    type: String,
    enum: ['public', 'internal', 'confidential'],
    default: 'internal',
  },
  allowedRoles: {
    type: [String],
    default: ['admin', 'manager'],
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['uploaded', 'parsed', 'embedded'],
    default: 'uploaded'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
});
const Document = mongoose.model("Document", documentSchema);
module.exports = Document;
