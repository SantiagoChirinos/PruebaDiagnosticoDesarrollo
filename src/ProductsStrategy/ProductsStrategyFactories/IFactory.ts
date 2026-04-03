import { AbstractProduct } from "../../products/AbstractProduct"
export interface IFactory{
    createProduct(name:string, products:AbstractProduct[]):AbstractProduct
}