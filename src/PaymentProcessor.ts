import { AbstractProduct } from "./products/AbstractProduct";
import { Result } from "./Result";
import { ProductsStrategyContext } from "./ProductsStrategy/ProductsStrategyContext";
import { IProductsStrategy } from "./ProductsStrategy/IProductsStrategy";
import { DBManager } from "./DBManager";
export class PaymentProcessor{

    addProduct(currentProducts:AbstractProduct[],productType:string, productName:string, innerProducts:AbstractProduct[]):AbstractProduct[]{
        const strategySearcher = (productType:string): Result<IProductsStrategy,Error> =>{
            const strategy= new ProductsStrategyContext().strategyDeterminer(productType)
            return  strategy ?
            Result.ok(strategy) :
            Result.fail(new Error("Estrategia inválida"))
        }
        const createdProductResult = strategySearcher(productType).flatmap(estrategia=>{
            return Result.ok(estrategia.createItem(productName, innerProducts))
        })
        const createdProduct= createdProductResult.getValue()
        return createdProduct === null ? currentProducts : [...currentProducts,createdProduct]
    }

    processPay(products:AbstractProduct[], database:string){
        const dbConectionCreator = (database:string): Result<DBManager, Error> =>{
            const connection = new DBManager(database)
            return connection ?
            Result.ok(connection) :
            Result.fail(new Error("Error al conectar en la base de datos"))
        }

        dbConectionCreator(database).flatmap(manager =>{
            return manager.guardarEnDB(products) ? Result.ok("Operación exitosa") : Result.fail(new Error("Error al guardar en db"))
        })
    }
}