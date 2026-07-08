const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const cookieParser = require("cookie-parser");
const { checkForAuth } = require("./middlewares/auth.js");
const ensureSuperAdmin = require("./utils/ensureSuperAdmin.js")
const authRoutes = require("./routes/auth.js");
const uploadRoutes = require("./routes/upload.js");
const queryRoutes = require("./routes/query");
const adminRoutes = require("./routes/admin.js")


const app = express();
PORT = 8000;
//CORS config
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(checkForAuth("token"));
app.use(express.static(path.resolve("./public/")));

try {
  const db = mongoose.connect("mongodb://127.0.0.1:27017/document_assistant")
}
catch (e) {
  console.error("Error", e);
}

ensureSuperAdmin();

//app.use('/auth')
app.get('/api/message', (req, res) => {
  res.json({ message: "Hi from backend!" });
});

app.use("/", authRoutes);
app.use("/upload", uploadRoutes);
app.use("/query", queryRoutes);
app.use("/superadmin", adminRoutes);

app.listen(PORT, () => {
  console.log("Server started at PORT:", PORT);
})
