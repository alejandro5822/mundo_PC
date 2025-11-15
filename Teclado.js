import { DispositivoEntrada } from "./dispositivoEntrada.js";

export class Teclado extends DispositivoEntrada{
    static contadorTeclados = 0
    constructor(tipoEntrada, marca){
        super(tipoEntrada, marca)
        this._idTeclado = ++Teclado.contadorTeclados
    }
    toString(){
        return `Teclado: [idTeclado: ${this._idTeclado}, tipoEntrada: ${this._tipoEntrada}, marca: ${this._marca}]`
    }
}

let teclado1 = new Teclado('USB', 'apple')
let teclado2 = new Teclado('Bluetooth', 'Microsoft')

console.log(teclado1.toString())
console.log(teclado2.toString())