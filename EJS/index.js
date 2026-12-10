const express = require('express');
const app = express();
const path = require('path');

// setting the parsers to handle form data and JSON data on backend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname , 'public')));
app.set('view engine', 'ejs');


// setting the router
app.get('/', (req, res) => {
    res.render('index');
});
// dynamic route to get the name from the URL and display it on the page
app.get('/profile/:name/:age', (req, res) => {
    res.send('My name is ' + req.params.name + ' and I am ' + req.params.age + ' years old');
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});