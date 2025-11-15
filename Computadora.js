import { Monitor } from "./Monitor.js";
import { Teclado } from "./Teclado.js";
import { Raton } from "./Raton.js";

export class Computadora{
    static contadorComputadoras = 0
    constructor(nombre, monitor, teclado, raton){
        this._idComputadora = ++Computadora.contadorComputadoras
        this._nombre = nombre
        this._monitor = monitor
        this._teclado = teclado
        this._raton = raton
    }
    get idComputadora(){
        return this._idComputadora
    }
    get nombre(){
        return this._nombre
    }
    set nombre(nombre){
        this._nombre = nombre
    }
    get monitor(){
        return this._monitor
    }
    set monitor(monitor){
        this._monitor = monitor
    }
    get teclado(){
        return this._teclado
    }
    set teclado(teclado){
        this._teclado = teclado
    }
    get raton(){
        return this._raton
    }
    set raton(raton){
        this._raton = raton
    }
    toString(){
        return `id Computadora: ${this._idComputadora}, Nombre: ${this._nombre}\nMonitor: [${this._monitor.toString()}]\nTeclado: [${this._teclado.toString()}]\nRaton: [${this._raton.toString()}]`
    }
}

let monitor1 = new Monitor('LG', '27 pulgadas')
let teclado1 = new Teclado('USB', 'Logitech')
let raton1 = new Raton('Bluetooth', 'HP')
let computadora1 = new Computadora('PC Gamer', monitor1, teclado1, raton1)

console.log(computadora1.toString())