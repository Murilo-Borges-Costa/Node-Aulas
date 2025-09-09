// Importando um core module.
// fs = file system, pra mexer em arquivos e pastas.
const { log } = require('console')
const fs = require('fs')
/*
// Lê um arquivo
fs.readFile("texte.txt", "utf-8", (erro,dados) => {if(erro){
    console.log(erro)
}
else{
    console.log(dados)
}
})
*/
/*
var mensagem = "Testando pra ver se da certo 2.2"
// Escrever/criar um arquivo
fs.writeFile("teste2oretorno.txt", mensagem, "utf8", (erro) => {
    if(erro){
        console.log(erro);
    }
    else{
        console.log("Arquivo criado com sucesso!");
    }
});
*/
/*
// Adicionando em um arquivo
var mensagem2 = "\n Baby shark"
fs.appendFile("teste2oretorno.txt", mensagem2, "utf8", (erro) => {
    if(erro){
        console.log(erro)
    }
    else{
        console.log("Arquivo Editado com sucesso")
    }
});
*/
/*
// Excluir um arquivo
fs.unlink("teste2oretorno.txt", (erro) => {
    if(erro){
         console.log(erro);
    }
    else{
        console.log("Arquivo foi de arrasta");
    }
})
*/
/*
function soma(a,b){
    return a+b
}
soma(5,3)*/

// Função de seta
//var resultado = (a,b) => {a+b}

var mensagem3 = ("\n ")
fs.appendFile("texte.txt", mensagem3 ,"utf8", (erro) => {if(erro){
    console.log(erro)
}
else{
   console.log("Deu certo.");
}
})

