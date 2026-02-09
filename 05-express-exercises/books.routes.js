import express from 'express';
import { books } from './books.js';

const app = express();

export const booksRouter = express.Router();

booksRouter.delete('/:id',(req,res)=>{
    const id = req.params.id;
    const book = books.find((el)=>el.id == id);
    if(book){
        books.splice(books.indexOf(book),1);
        return res.status(200).json(books);
    }
    return res.status(404).send("NOT FOUND");
})


booksRouter.post('/', (req, res) => {
    console.log('==============request body',req.body);
    const bookToAdd = {
        id: Math.floor(Math.random() * 1234556675),
        title: req.body.title,
        author: req.body.author,
    };
    if (bookToAdd && bookToAdd.title && bookToAdd.author) {
        books.push(bookToAdd);
        return res.status(201).json(books);
    }
    return res.status(404).send('=====NOT FOUND===');
})

booksRouter.get('/:id',(req,res)=>{
    const id = req.params.id;
    const book = books.find((el)=>el.id == id);
    if(book){
        return res.status(200).json(book);
    }
    return res.status(404).send("NOT FOUND");
})

booksRouter.get('/',(req,res)=>{
    return res.status(200).json(books);
})
