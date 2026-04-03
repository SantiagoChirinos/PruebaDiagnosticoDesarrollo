import { AbstractProduct } from "./products/AbstractProduct";
export class DBManager{
    //clase solo para relleno
    constructor(private readonly database:string){

    }
    guardarEnDB(productos:AbstractProduct[]):boolean{
        productos.forEach(producto=>{
            console.log(producto.name)
            console.log(producto.value)
        })
        return true
    }
}