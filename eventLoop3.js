const fs = require("fs");

setImmediate(()=> console.log("setImmediate"));  

setTimeout(()=> console.log("timer expired"), 0);  

Promise.resolve("Promise").then(console.log);  

fs.readFile("./file.txt", "utf8", ()=>{
  setTimeout(() => {
    console.log("2nd timer");
  }, 0);  //7

  process.nextTick(()=> console.log("2nd nexttick")); 

  setImmediate(()=> console.log("2nd setImmediate"));  

  console.log("file reading callback");  
});

process.nextTick(()=> console.log("nextTick"));  

console.log("last line of the file");  