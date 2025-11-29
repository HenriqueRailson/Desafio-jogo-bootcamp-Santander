const prompt = require('prompt-sync')();

const tiposHeroi = {
    mago: "mago",
    guerreiro: "guerreiro",
    monge: "monge",
    ninja: "ninja"
}


class Heroi{
    constructor(name, age, tipo){
        this.name = name
        this.age = age
        this.tipo = tipo
    }
  
    atacar(){
        let ataque = ""
       
        switch(this.tipo.toLowerCase().trim()){

            case tiposHeroi.mago:
                ataque = "Magia";
                break;

            case tiposHeroi.guerreiro:
                ataque = "Espada";
                break;

            case tiposHeroi.monge:
                ataque = "artes Marciais";
                break;

            case tiposHeroi.ninja:
                ataque = "Shuriken";
                break;

            default:
                ataque = "Um Ataque genérico";                
        }
        return ataque
    }

    escrever(){
        const ataqueRealizado = this.atacar()
        console.log(`O heório de classe ${this.tipo} atacou usando ${ataqueRealizado}`)
    }
}


let name = prompt("Digite Seu nome: ")
let age = parseInt(prompt("Digite sua Idade: "))

const tiposDisponiveis = Object.keys(tiposHeroi).join('\n -');

const mensagemClasse = `Classes Disponiveis:\n -${tiposDisponiveis}`

console.log(mensagemClasse)

let tipo = prompt("Digite Sua classe: ")

console.log("------ HERÓI -------")

const heroiCriado = new heroi(name,age,tipo)

heroiCriado.escrever()

console.log("----------")
