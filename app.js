const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const rota= require('./rota');

const app= express();
const PORT= 3000;

app.engine('handlebars', exphbs.engine({defaultLayout:'main'}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', rota);

app.listen(PORT,()=>{console.log(`Servidor rodando em http://localhost:${PORT}`)})