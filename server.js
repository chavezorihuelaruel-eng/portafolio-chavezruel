const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.post("/upload", upload.single("archivo"), (req, res) => {
  res.json({ file: req.file.filename });
});

app.get("/archivos", (req, res) => {
  const fs = require("fs");
  fs.readdir("./uploads", (err, files) => {
    res.json(files);
  });
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});