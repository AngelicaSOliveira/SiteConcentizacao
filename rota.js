const express = require('express');
const rota= express.Router();
const mainController= require('./controllers/mainController');


rota.get('/', mainController.home);
rota.get('/main', mainController.main);
rota.get('/DoacaoDeSangue', mainController.DoacaoDeSangue);
rota.get('/perguntas', mainController.perguntas);
rota.get('/tabela', mainController.tabela);

module.exports= rota;