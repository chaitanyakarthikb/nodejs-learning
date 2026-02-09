const express = require('express'); 
const fs = require('fs');

const app = express();

app.get('/',(req,res)=>{
    res.status(200).end('HOME PAGE');
    const log = `\n ${new Date().toString()} GET /`

    fs.appendFileSync('log.txt', log, 'utf-8')
})

app.get('/contact-us',(req,res)=>{
    res.status(200).end('you can contact me at email: chaitanyakarthik@gmail.com and phone: 7569931792');
    const log = `\n ${new Date().toString()} GET /contact-us`

    fs.appendFileSync('log.txt', log, 'utf-8')
})


app.post('/tweet',(req,res)=>{
    res.status(201).end('FAKE DB OPERATION PERFORMED')
    const log = `\n ${new Date().toString()} POST /tweet`

    fs.appendFileSync('log.txt', log, 'utf-8')

})

app.get('/tweet',(req,res)=>{
    res.status(200).end('HEREE, I RETRIEVE ALL THE TWEETS')
    const log = `\n ${new Date().toString()} GET /tweet`

    fs.appendFileSync('log.txt', log, 'utf-8')

})

app.listen(8000,()=>{
    console.log("====Hello world, My server is running at port 8000====")


})