class AppError extends Error{
    constructor(message,stutsCode){
        super(message);
        this.stutsCode = stutsCode;
        this.stutsCode =`${stutsCode}`.startsWith('4')?'fail':'error';
        this.isOperational= true;
    Error.captureStackTrace(this, AppError);

    }

}
module.exports =AppError;
