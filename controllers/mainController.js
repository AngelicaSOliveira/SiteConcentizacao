function home(req, res){
    res.render('home');      
}

function main(req, res){
    res.render('main');
}
function DoacaoDeSangue(req, res){
    res.render('DoacaoDeSangue');
}
function perguntas(req, res){
    res.render('perguntas');
}
function tabela(req, res){
    res.render('tabela');
}
 
module.exports={home, main, DoacaoDeSangue, perguntas, tabela};