export class Usuario{
    constructor(
        private readonly nombre:string,
        private readonly status:string
    ){

    }
    getNombre():string{
        return this.nombre
    }
    getStatus():string{
        return this.status
    }
}