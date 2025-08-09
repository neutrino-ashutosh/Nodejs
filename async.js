const fs = require("fs");
const https = require("https");
const crypto = require("node:crypto");

console.log("hello world");

var a = 134023
var b = 398835

// https.get("https://dummyjson.com/products/1",   (res)=> {
//   console.log("fetched data successfully");
// });

setTimeout(()=>{
console.log("timer is set , will display after 5 seconds");
}, 100); 

// fs.readFileSync("./file.txt", "utf-8", (err, data) => {
//   console.log("File data : " , data);
// });

fs.readFile("./file.txt", "utf-8" , (err, data) => {
  console.log("File Data : " , data );
});

// password based key derivative function
crypto.pbkdf2("aakansha", "salt", 2147480 , 50 , "sha512" , (err , key) => {
  console.log("key is generated", key);
});

function multiplyFn(x, y){
  const result =( x * y) ;
  return result;
}

var c = multiplyFn(a,b);

console.log("Multiplication result is : ", c);