import { Computadora } from "./Computadora.js";
import { Monitor } from "./Monitor.js";
import { Teclado } from "./Teclado.js";
import { Raton } from "./Raton.js";

class Orden{
    static contadorOrdenes = 0
    constructor(){
        this._idOrden = ++Orden.contadorOrdenes
        this._computadoras = []
    }
    get idOrden(){
        return this._idOrden
    }
    get computadoras(){
        return this._computadoras
    }

    agregarComputadora(computadora){
        this._computadoras.push(computadora)
    }
    mostrarOrden(){
        let computadorasOrden = ''
        for(let computadora of this._computadoras){
            computadorasOrden += `\n${computadora.toString()}\n`
        }
        console.log(`Orden: ${this._idOrden}, Computadoras: ${computadorasOrden}`)
    }
    toString(){
        return `Orden: ${this._idOrden}, Computadoras: ${this._computadoras.length}`
    }
}
let orden1 = new Orden()
let monitor1 = new Monitor('Acer', '27 pulgadas')
let teclado1 = new Teclado('USB', 'Genius')
let raton1 = new Raton('USB', 'Genius')
let computadora1 = new Computadora('PC Oficina', monitor1, teclado1, raton1)
orden1.agregarComputadora(computadora1)
let monitor2 = new Monitor('Samsung', '32 pulgadas')
let teclado2 = new Teclado('Bluetooth', 'Dell')
let raton2 = new Raton('Bluetooth', 'Dell')
let computadora2 = new Computadora('PC Diseño', monitor2, teclado2, raton2)
orden1.agregarComputadora(computadora2)
orden1.mostrarOrden()