//Importação de módulo via npm
const minimist = require("minimist")
//Uso de minimist pra pegar informações vindas do pronpt
const argumentos = minimist(process.argv.slice(2))
console.log(argumentos);
//Guarda informações em variáveis
var timeDele = argumentos["time"]
var nomeDele = argumentos["jogador"]
//Utiliza as váriavéis para mostrar uma empresa personalizada
console.log(`O nome dele é: ${nomeDele}, e seu time: ${timeDele}`);