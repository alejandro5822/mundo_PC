import { DispositivoEntrada } from "./dispositivoEntrada.js";

export class Raton extends DispositivoEntrada{
    static contadorRatones = 0
    constructor(tipoEntrada, marca){
        super(tipoEntrada, marca)
        this._idRaton = ++Raton.contadorRatones
    }
    toString(){
        return `Raton: [idRaton: ${this._idRaton}, tipoEntrada: ${this._tipoEntrada}, marca: ${this._marca}]`
    }
}

let raton1 = new Raton('USB', 'Logitech')
let raton2 = new Raton('Bluetooth', 'Microsoft')

console.log(raton1.toString())
console.log(raton2.toString())