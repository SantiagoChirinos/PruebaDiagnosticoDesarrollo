import { AbstractProduct } from "../products/AbstractProduct"
export interface IProductsStrategy{
    createItem(product:string, products:AbstractProduct[]):AbstractProduct
}