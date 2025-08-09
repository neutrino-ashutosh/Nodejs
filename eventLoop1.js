const fs = require("fs");
const a = 100; 

setImmediate(()=>{
  console.log("set immediate");
});

fs.readFile("./file.txt", "utf8", ()=>{
  console.log("file reading callback");
});

setTimeout( ()=>{
  console.log("Timer expired");
}, 1);

function printA(){
  console.log("a= ", a);
}

printA();
console.log("last line of the file");


