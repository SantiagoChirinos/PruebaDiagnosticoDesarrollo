import { IFactory } from "./IFactory";
import { AbstractProduct } from "../../products/AbstractProduct";
import { SimpleProduct } from "../../products/SimpleProduct";
export class SimpleProductFactory implements IFactory{
    createProduct(name:string):AbstractProduct{
        switch (name){
            case "Potato":
                return new SimpleProduct(10, "potato")
            case "Corn":
                return new SimpleProduct(11, "Corn")
            default:
                return new SimpleProduct(0, "null")
        }
    }
}