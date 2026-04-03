import { AbstractProduct } from "../products/AbstractProduct";
import { IProductsStrategy } from "./IProductsStrategy";
import { PorcentualDiscountFactory } from "./ProductsStrategyFactories/PorcentualDiscountFactory";
export class PorcentualDiscountStrategy implements IProductsStrategy{
    private readonly PorcentualFactory= new PorcentualDiscountFactory()
    createItem(discount: string, products:AbstractProduct[]): AbstractProduct {
        return this.PorcentualFactory.createProduct(discount, products)
    }
}