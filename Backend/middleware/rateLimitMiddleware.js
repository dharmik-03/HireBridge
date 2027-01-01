
import rateLimit from "express-rate-limit"


export const authLimiter=rateLimit({
    windowMs:15*60*1000,
    max:30,
    message:{
        message:"Too manu request . try again later"
    }
})
