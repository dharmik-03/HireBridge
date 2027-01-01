import User from "../models/User.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";

export const register=async (req,res) => {
    try {

        console.log("register API called")
        
        const {name,email,password,role,phone}=req.body


        if(!name || !email || !password || !role || !phone){
            return res.status(400).json({
                message:"Fill all required fields"
            })
        }
            if(role !== "candidate" && role !== "recruiter"){
                return res.status(400).json({
                    message:"invalid role"
                })
            }

            if(typeof password !== "string" || password.length < 6){
                return res.status(400).json({
                    message:"password must contain at least 6 character"
                })
            }

            if(!/^[0-9]{10}$/.test(phone)){
                return res.status(400).json({
                    message:"invalid phone number"
                })
            }

            console.log("DB status")

            const existingUser=await User.findOne({
                email:email.trim().toLowerCase()
            })

        console.log("user check complte")


            if(existingUser){
                return res.status(400).json({
                    message:"email already exsiting"
                })
            }


            const hashedPassword=await bcrypt.hash(password,10)

            const user=await User.create({
                name,
                email,
                password:hashedPassword,
                phone,
                role
            })

            res.status(201).json({
                message:"registration successfull"
            })
    

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"server error"
        })
    }
}

export const login=async(req,res)=>{
    {
        try {
            const {email,password}=req.body

            if(!email || !password){
                return res.status(400).json({
                    message:"email and password are required"
                })
            }

            const user=await User.findOne({
                email:email.trim().toLowerCase()
            })

            if(!user){
                return res.status(401).json({
                    message:"invalid email or password"
                })
            }

            const isMatch=await bcrypt.compare(
                password,
                user.password

            )

            if(!isMatch){
                return res.status(403).json({
                    message:"invalid email or password"
                })
            }

            if(!user.isActive){
                return res.status(403).json({
                    message:"account is inActive"
                })
            }

            const token=jwt.sign(
                {id:user._id,role:user.role},
                process.env.JWT_SECRET,
            {expiresIn:process.env.JWT_EXPIRES_IN}
            )

            res.status(200).json({
                message:"login succesfully",
                token,
                user
            })

        } catch (error) {
            console.log(error.message)

            res.status(500).json({message:"server error"})
        }
    }
}

export const getProfile=(req,res)=>{
    res.status(200).json({
        message:"profile fetched success",
        user:req.user
    })
}