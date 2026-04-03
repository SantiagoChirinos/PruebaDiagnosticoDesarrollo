import { AbstractProduct } from "../products/AbstractProduct";
import { IProductsStrategy } from "./IProductsStrategy";
import { SimpleDiscountFactory } from "./ProductsStrategyFactories/SimpleDiscountFactory";
export class SimpleDiscountStrategy implements IProductsStrategy{
    private readonly simpleFactory= new SimpleDiscountFactory()
    createItem(discount: string, products:AbstractProduct[]): AbstractProduct {
        return this.simpleFactory.createProduct(discount, products)
    }
}