class heroi{
    constructor(nome, nivel, tipo){
        this.nome = nome
        this.nivel = nivel
        this.tipo = tipo 
    }
    atacar(){
        let ataque
            if(this.tipo === "guerreiro"){
                ataque = "espada"
            }   else if(this.tipo === "mago"){
                ataque = "magia"
            }   else if(this.tipo === "monge"){
                ataque = "artesMarciais"
            }   else if(this.tipo === "ninja"){
                ataque = "shuriken"
    
                } 
                console.log(`o ${this.tipo} atacou usando ${ataque}`)
            }
    }

let H1 = new heroi("Guts", "30", "guerreiro")
let H2 = new heroi("Harry potter", "10", "mago")
let H3 = new heroi("Lee sin", "30", "monge")
let H4 = new heroi("Zed", "40", "Ninja")

let herois   = [H1, H2 , H3 , H4]

for(let i = 0; i < herois.length; i++){
        herois[i].atacar()
}
    









