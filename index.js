const express = require("express");

const app = express();
const PORT = 3000;

const devices = [
  { id: 1, name: "Senzor hala A", location: "Novi Sad" },
  { id: 2, name: "Senzor hala B", location: "Beograd" },
];

app.get("/", (req, res) => {
  res.send("Server radi!");
});

app.get("/devices", (req, res) => {
  res.json(devices);
});

app.get("/devices/:id", (req, res) => {
  const id = Number(req.params.id);
  const device = devices.find((d) => d.id === id);

  if (!device) {
    return res.status(404).json({ error: "Uređaj nije pronađen" });
  }

  res.json(device);
});

app.listen(PORT, () => {
  console.log(`Server sluša na http://localhost:${PORT}`);
});