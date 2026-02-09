import express from 'express';
// import { books } from '../model/books';
import { createBook, deleteBook, getAllBooks, getBookById } from '../controller/index.js';
const app = express();

app.use(express.json());

app.get('/', getAllBooks)
app.get('/books/:id', getBookById)
app.post('/books', createBook)
app.delete('/books/:id', deleteBook)


app.listen(8000, () => console.log("server started"));