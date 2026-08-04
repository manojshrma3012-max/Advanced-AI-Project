export class AppError extends Error{
    statuscode
    constructor(statuscode,message){
        super(message)
        this.statuscode = statuscode
    }
}