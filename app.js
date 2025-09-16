const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// Use EJS as view engine
app.set('view engine', 'ejs');

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Array to store posts
let posts = [];

// Routes
app.get('/', (req, res) => {
    res.render('index', { posts });
});

app.get('/new', (req, res) => {
    res.render('new-post');
});

app.post('/new', (req, res) => {
    const { title, content, author } = req.body;
    const date = new Date().toLocaleString();
    const id = Date.now();
    posts.push({ id, title, content, author, date });
    res.redirect('/');
});

app.get('/edit/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    res.render('edit-post', { post });
});

app.post('/edit/:id', (req, res) => {
    const { title, content, author } = req.body;
    const post = posts.find(p => p.id == req.params.id);
    post.title = title;
    post.content = content;
    post.author = author;
    post.date = new Date().toLocaleString(); // update time
    res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
    posts = posts.filter(p => p.id != req.params.id);
    res.redirect('/');
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));