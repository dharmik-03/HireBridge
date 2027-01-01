import HttpError from "./HttpError.js"

const validate=(schema)=>{
    return(req,res,next)=>{
        const {error,value}=schema.validate(req.body)

        if(error){
            return next(new HttpError(error.details[0].message,400))
        }

        req.body=value

        next()
    }
}

export default  validate