import { IFactory } from "./IFactory";
import { AbstractProduct } from "../../products/AbstractProduct";
import { SimpleDiscount } from "../../products/SimpleDiscount";
export class SimpleDiscountFactory implements IFactory{
    createProduct(name:string, products:AbstractProduct[]):AbstractProduct{
        switch (name){
            case "5Discount":
                return new SimpleDiscount(products, 5, "5Discount")
            case "10Discount":
                return new SimpleDiscount(products, 10, "10Discount")
            default:
                return new SimpleDiscount(products, 0, "null")
        }
    }
}