export interface AbstractProduct{
    readonly name:string
    readonly value:number
    calculateValue():number
}