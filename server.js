const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Pankaj Premium Server is running!");
});

app.use("/webhook", require("./webhook"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started on port " + PORT);
});
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Pankaj Premium Server is running!");
});

app.use("/webhook", require("./webhook"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started on port " + PORT);
});
