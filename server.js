const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

// Middleware pentru a adăuga header-ul corect fișierelor .br (Brotli)
app.get(/\.br$/, (req, res, next) => {
  res.set("Content-Encoding", "br");
  if (req.url.endsWith(".js.br")) {
    res.set("Content-Type", "application/javascript");
  } else if (req.url.endsWith(".wasm.br")) {
    res.set("Content-Type", "application/wasm");
  }
  next();
});

// Servește fișierele statice din folderul curent
app.use(express.static(__dirname));

app.listen(port, () => {
  console.log(`Serverul rulează la http://localhost:${port}`);
  console.log(
    `Deschide browserul și accesează adresa de mai sus pentru a vedea jocul.`,
  );
});
