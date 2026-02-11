const express = require("express");
const app = express();
const port = 3001;

app.get("/", (req, res) => {
  res.send("Examen DAW Desliegue inicial Diego Romero VERSION 2");
});

app.listen(port, () => {
  console.log(`App escuchando en el puerto ${port}`);
});
