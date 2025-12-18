const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let items = [];

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  items.push(req.body);
  res.json(items);
});

app.delete("/items/:id", (req, res) => {
  items = items.filter((item, index) => index != req.params.id);
  res.json(items);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});


