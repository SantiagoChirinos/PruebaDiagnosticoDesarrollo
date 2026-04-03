import { IFactory } from "./IFactory";
import { AbstractProduct } from "../../products/AbstractProduct";
import { PorcentualDiscount } from "../../products/PorcentualDiscount";
export class PorcentualDiscountFactory implements IFactory{
    createProduct(name:string, products:AbstractProduct[]):AbstractProduct{
        switch (name){
            case "5Discount":
                return new PorcentualDiscount(products, 0.05, "5Discount")
            case "10Discount":
                return new PorcentualDiscount(products, 0.1, "5Discount")
            default:
                return new PorcentualDiscount(products, 0, "null")
        }
    }
}