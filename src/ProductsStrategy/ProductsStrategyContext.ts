import { PorcentualDiscountStrategy } from "./PorcentualDiscountStrategy";
import { SimpleDiscountStrategy } from "./SimpleDiscountStrategy";
import { SimpleProductsStrategy } from "./SimpleProductStrategy";
import { IProductsStrategy } from "./IProductsStrategy";
export class ProductsStrategyContext{
    strategyDeterminer(type:string): IProductsStrategy{
        switch (type) {
            case "simpleProduct":
                return new SimpleProductsStrategy()
            case "simpleDiscount":
                return new SimpleDiscountStrategy()
            case "porcentualDiscount":
                return new PorcentualDiscountStrategy()
            default:
                throw new Error("Unknown strategy")
        }
    }
}