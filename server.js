const http = require("http");

const server = http.createServer( function (req, res){
  if(req.url === "/getSecretData"){
    res.end("no secret data");
  }
  res.end("hello world");
});

server.listen(3333);