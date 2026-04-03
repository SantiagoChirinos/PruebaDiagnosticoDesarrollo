import { AbstractProduct } from "./AbstractProduct";
export class SimpleProduct implements AbstractProduct{
    constructor(
        readonly value:number,
        readonly name:string
    ){

    }
    calculateValue(): number {
        return this.value
    }
}