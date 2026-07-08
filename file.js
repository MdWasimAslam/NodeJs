const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data.json");

let data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

const newData = [
  ...data,
  {
    id: 11,
    title: "Micromax Blaze",
    price: 149.99,
    brand: "Micromax",
  },
];
console.log(newData);

fs.writeFile(filePath, JSON.stringify(newData), (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("File updated successfully.");
});
