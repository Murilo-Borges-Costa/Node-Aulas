module.exports = {
    soma(a,b){
        let somado = a+b
        console.log("Final da soma: " + somado)
        return somado.toString()
    },
    subtracao(c,d){
        let sub = c-d
        console.log("Final da subtração: " + sub)
        return sub.toString()
    },
     multiplicacao(e,f){
        let mult = e*f
        console.log("Final da multiplicação: " + mult)
        return mult.toString()
    },
     divisao(g,h){
        let div = g/h
        console.log("Final da divisão: " + div)
        return div.toString()
    }
}