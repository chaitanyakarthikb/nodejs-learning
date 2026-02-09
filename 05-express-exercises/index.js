import express from 'express';
import fs from 'fs';
import { booksRouter } from './books.routes.js';
// const fs = require('fs');
// const { books } = require('./books');
// const { booksRouter } = require('./books.routes');
const app = express();
const port = 8000;
app.use(express.json())

app.use((req,res,next)=>{
    console.log("This is my middleware 1");
    next();
})


app.use((req,res,next)=>{
    console.log("This is my middleware 2");
    next();
})

app.use((req,res,next)=>{
    fs.appendFileSync('log.txt',`\n ${new Date().toString()} ${req.method} ${req.url}`,'utf-8')
    next();
})

app.use('/books',booksRouter);







app.listen(port,()=>{
    console.log(`====Hello world, My server is running at port ${port}====`)
})