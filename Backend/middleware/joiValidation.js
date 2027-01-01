import Joi from "joi";

export const registerSchema =Joi.object({
    name:Joi.string().min(3).max(50).required(),

    email:Joi.string().email().required(),

    password:Joi.string().min(6).required(),

    phone:Joi.string().pattern(/^[0-9]{10}$/).required(),

    role:Joi.string().valid("candidate","recruiter").required()
})

export const loginSchema=Joi.object({
    email:Joi.string().email().required(),

    password:Joi.string().required()
})


export const jobSchema=Joi.object({
    title:Joi.string().min(3).required(),

    description:Joi.string().required(),

    skills:Joi.array().items(Joi.string()).required(),

    location:Joi.string().required(),

    salary:Joi.string().min(0).required(),

    experience:Joi.string().required(),

    jobType:Joi.string().required(),

    vacancies:Joi.number().integer().min(1).required()
})

export const updateJobSchema=Joi.object({
    title:Joi.string().min(3),

    description:Joi.string(),

    skills:Joi.array().items(Joi.string()),

    location:Joi.string(),

    salary:Joi.number().min(0),

    experience:Joi.string(),

    jobType:Joi.string(),

    vacancies:Joi.number().integer().min(1),

    status:Joi.string().valid("open","closed").optional()
})

