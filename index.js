const express = require('express');
const app = express();

app.use(express.json());

let books = [
    {
        id: 1, title:"Atomic Habits", author:"James Clear", year:"2018", completed:"false", createdAt: new Date()},

    {id: 2, title:"Clean code", author:"Robert Martin", year:"2017", completed: "false", createdAt: new Date()},

    {id: 3, title:"Eragon", author:"Christopher Paolini", year:"2002", completed:"false", createdAt: new Date()}
];

//Get /books = Get all books 
app.get('/books', (req, res) => {
    res.json({success:true, data:books});
});

//Get /books/search?title=xyz = use to search a books title
app.get('/books/search', (req, res) => {
    const searchterm = req.query.title?.toLowerCase();
    if(!searchterm)
        return res.staus(404).json({success:false, message:"Title query is required"});
    const results = books.filter(b => b.title.toLowerCase().includes(searchterm));
    res.json({success: true, data: results});
});

//Get /book/:id = get books by their ids
app.get('/books/:id', (req, res)=> {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if(!book)
        return res.status(404).json({success:false, message:"Book not found"});
    res.json({success: true, data: book});
});

//Get /books/completed = get completed books 
app.get('/books/completed', (req, res) => {
    const completedBooks = books.filter(b => b.completed);
    res.json({success:true, date:completedBooks});
});



//POST /books = Add a new book(with the validations)
app.post('/books',(req, res)=>{
    const {title, author, year} = req.body;
    if (!title || !author || !year){
        return res.status(400).json({success:false, message: "All fields are required"});
    }
    if(year <= 1900){
        return res.status(400).json({success:false, message: "Year must be greater than 1990"});
    }
    const newBook = {
        id: books.length ? books[books.length -1].id + 1 : 1, title , author, year,
        completed:false, createdAt: new Date()
    };
    books.push(newBook);
    res.status(201).json({success:true, data: newBook});
});

//Put /books/:id = use to update a book
app.put('/books/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const {title, author, year, completed} = req.body;
    const bookIndex = books.findIndex(b=> b.id === id);
    if(bookIndex === -1)
        return res.status(404).json({success:false, message:"Book not found"});

    if(year && year <= 1990)
        return res.status(400).json({success:false, message:"Year must be greater than 1990"});

    books[bookIndex] = {...books[bookIndex], title, author, year, completed};
    res.json({success:true, date:books[bookIndex]});
});

//Delete /books/:id = used to delete a book
app.delete('/books/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const initialLength = books.length;
    books = books.filter(b=> b.id !== id);
    if(books.length === initialLength){
        return res.status(404).json({success:false, message:"Book not found"});
    }
    res.json({success:true, message:`Book with ID ${id} deleted`});
});

//Starting the  server 
const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`Book tracker API is running on http://localhost:${PORT}`);
});