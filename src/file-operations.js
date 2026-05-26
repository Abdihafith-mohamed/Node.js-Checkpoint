// Task 3: File System Operations
// First: Create a file named "welcome.txt" containing "Hello Node"
// Second: Read and console.log data from welcome.txt

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to welcome.txt
const filePath = path.join(__dirname, "../welcome.txt");

// Read the welcome.txt file
fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.log("Content from welcome.txt:");
  console.log(data);
});
