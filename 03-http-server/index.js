const http = require('http');

const server = http.createServer((req,res)=>{
    console.log("Request that I have recieved is :=======");
    res.writeHead(200);
    res.end("Thanks for visiting my server");
});

server.listen(8000,()=>{
    console.log("====Hello world, My server is running at port 8000====")
})