const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());

const songsDir = path.join(__dirname, "songs");

app.get("/api/songs", (req, res) => {
  fs.readdir(songsDir, (err, files) => {
    if (err) {
      return res.status(500).json({ error: "Cannot read songs folder" });
    }

    const songs = files
      .filter((file) => file.endsWith(".mp3"))
      .map((file, index) => ({
        id: index + 1,
        title: path.parse(file).name,
        url: `http://localhost:${PORT}/api/songs/${file}`,
      }));

    res.json(songs);
  });
});

app.get("/api/songs/:filename", (req, res) => {
  const filePath = path.join(songsDir, req.params.filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).send("Song not found");
  }

  res.sendFile(filePath);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});