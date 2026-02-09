const http = require('node:http');
const fs = require('node:fs');



const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;
    const log = `\n ${new Date().toString()} ${req.method} ${req.url}`
    fs.appendFileSync('log.txt', log, 'utf-8')
    if(method === 'POST'){
        if(url === '/tweet'){
            return res.writeHead(201).end('FAKE DB OPERATION PERFORMED')
        }else{
            return res.writeHead(404).end('NOT FOUND')
        }

    }else if (method === 'GET'){
        if(url === '/'){
            return res.writeHead(200).end('HELLO')
        }else if (url === '/contact-us'){
            return res.writeHead(200).end('Hi, My name is Basva ')
            
        }else if (url === '/tweet') {
            return res.writeHead(200).end('HEREE, I RETRIEVE ALL THE TWEETS')
            
        }else{
            return res.writeHead(404).end('NOT FOUND')
        }
        
    }
})

server.listen(8000, () => {
    console.log("============SERVER IS RUNNING ON PORT 8000===========")
})