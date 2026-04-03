import { PaymentProcessor } from "./PaymentProcessor";
import { AbstractProduct } from "./products/AbstractProduct";
let productList: AbstractProduct[] = []
let processor= new PaymentProcessor()

productList= processor.addProduct(productList,"simpleProduct","Potato", [])
productList= processor.addProduct(productList, "simpleDiscount", "5Discount", productList)
const newProductList= processor.addProduct([],"simpleProduct","Potato", [])
productList= processor.addProduct(productList, "porcentualDiscount", "5Discount", newProductList)
processor.processPay(productList, "postgres")