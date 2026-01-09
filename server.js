const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve HLS files
app.use("/hls", express.static(path.join(__dirname, "hls")));

// Serve videos
app.use("/videos", express.static(path.join(__dirname, "videos")));

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`🔥 HLS Server running at http://localhost:${PORT}`);
});
