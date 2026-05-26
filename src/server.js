import express from "express";

const app = express();

// Task 2: Server that responds with HTML message
app.get("/", (req, res) => {
  res.send("<h1>Hello Node!!!!</h1>\n");
});

// Start the server on port 3000
app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});