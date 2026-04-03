export class Result<T,E extends Error>{
    private constructor(
        private readonly value:T | null,
        private readonly error:E | null,
        private readonly success: boolean =true
    ){
    }
    static ok<T, E extends Error>(value:T):Result<T,E>{
        return new Result<T,E>(value, null, true)
    }
    static fail<T,E extends Error>(error: E):Result<T,E>{
        return new Result<T,E>(null, error, false)
    }

    flatmap<U>(func: (argument:T)=>Result<U,E>): Result<U,E>{
        if(!this.success){
            if(this.error !== null){
                return Result.fail(this.error)
            }
            return Result.fail<U,E>(new Error("Runtime error") as E)
        }
        try {
            if(this.value===null){
                return Result.fail<U,E>(new Error("Runtime error") as E)
            }
            return func(this.value)
        } catch (error) {
            return Result.fail<U,E>(error as E)
        }
    }
    getValue():T|null{
        return this.value ?? null
    }
    getError():E|null{
        return this.error ?? null
    }
}