const fs = require("fs");
const filePath = "data.txt";

function readFileData() {
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        console.log("File not found. Creating a new one...");
        fs.writeFile(filePath, "This is the original content.\n", (err) => {
          if (err) console.log("Error creating file:", err);
          else console.log("New file created with default content.");
        });
      } else {
        console.log("Error reading file:", err);
      }
    } else {
      if (data.trim().length === 0) {
        console.log("File is empty.");
      } else {
        console.log(data);
      }
    }
  });
}

function appendFileData() {
  const contentToAppend = "This is Appended data\n";
  fs.appendFile(filePath, contentToAppend, (err) => {
    if (err) {
      console.log("Error appending data:", err);
    } else {
      console.log("Data appended successfully!");
    }
  });
}

module.exports = { readFileData, appendFileData };