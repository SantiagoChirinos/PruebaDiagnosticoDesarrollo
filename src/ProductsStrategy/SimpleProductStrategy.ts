import { AbstractProduct } from "../products/AbstractProduct";
import { IProductsStrategy } from "./IProductsStrategy";
import { SimpleProductFactory } from "./ProductsStrategyFactories/SimpleProductFactory";
export class SimpleProductsStrategy implements IProductsStrategy{
    private readonly simpleFactory= new SimpleProductFactory()
    createItem(product: string): AbstractProduct {
        return this.simpleFactory.createProduct(product)
    }
}