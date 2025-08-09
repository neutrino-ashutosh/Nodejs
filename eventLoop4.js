const fs = require("fs");

setImmediate(()=> console.log("setImmediate"));

setTimeout(() => console.log("timer expired") , 0);

Promise.resolve("Promise").then(console.log);

fs.readFile("./file.txt" , "utf8" , () => {
  console.log("File reading Callback");
});

process.nextTick(() => {
  process.nextTick(() => console.log("inner nextTick"));
  console.log("nextTick");
});

console.log("Last line of the file");