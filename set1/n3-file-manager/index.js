// Name: Noel Jake Bernal
// Section: IV-BSIT A
// Activity: N3 - File Manager with fs and path
// Date: November 29, 2026

const fs = require("fs");
const path = require("path");

const filesDir = path.join(__dirname, "files");
if (!fs.existsSync(filesDir)) {
  fs.mkdirSync(filesDir);
}

const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv[4];

if (command === "create") {
  const filePath = path.join(filesDir, fileName);
  fs.writeFileSync(filePath, content, "utf8");
  console.log(`Created ${fileName}`);
} else if (command === "read") {
  const filePath = path.join(filesDir, fileName);
  if (!fs.existsSync(filePath)) {
    console.log(`Error: ${fileName} does not exist.`);
  } else {
    console.log(fs.readFileSync(filePath, "utf8"));
  }
} else if (command === "update") {
  const filePath = path.join(filesDir, fileName);
  if (!fs.existsSync(filePath)) {
    console.log(`Error: ${fileName} does not exist.`);
  } else {
    fs.appendFileSync(filePath, "\n" + content, "utf8");
    console.log(`Updated ${fileName}`);
  }
} else if (command === "delete") {
  const filePath = path.join(filesDir, fileName);
  if (!fs.existsSync(filePath)) {
    console.log(`Error: ${fileName} does not exist.`);
  } else {
    fs.unlinkSync(filePath);
    console.log(`Deleted ${fileName}`);
  }
} else {
  console.log("Commands: create, read, update, delete");
}
