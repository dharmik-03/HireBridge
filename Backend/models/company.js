import mongoose from "mongoose"

const companySchema=new mongoose.Schema({
    user:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true
    },
    companyName:{
        type:String,
        required:true
    },
    description:{
        type:String,
        default:""
    },
    website:{
        type:String,
        default:""
    },
    location:{
        type:String,
        required:true
    },
    industry:{
        type:String,
        required:true
    },
    companySize:{
        type:String,
        default:""
    }
},{
    timestamps:true
})

const Company=mongoose.model("Company",companySchema)

export default Company