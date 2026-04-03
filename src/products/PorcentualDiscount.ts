import { AbstractProduct } from "./AbstractProduct";
export class PorcentualDiscount implements AbstractProduct{
    readonly value: number;
    constructor(
        private readonly products:AbstractProduct[],
        private readonly discount:number,
        readonly name:string
    ){
        this.value= this.calculateValue()
    }
    calculateValue(): number {
        const total= this.products.reduce((sum,product)=>{
            return sum + product.value
        },0)
        return total*(1- this.discount)
    }
}