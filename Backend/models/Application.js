import mongoose from "mongoose";

const applicationSchema=new mongoose.Schema({
    job:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Job",
        required:true
    },
    candidate:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    recruiter:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    resume:{
        type:String,
        required:true,
    },
    coverLetter:{
        type:String,
        default:""
    },
    status:{
        type:String,
        enum:["pending","reviewed","shortlisted","accepted","rejected"],
        default:"pending"
    },
    resumePublicId:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

applicationSchema.index(
    {job:1,candidate:1},
    {unique:true}
)

const Application=mongoose.model("Application",applicationSchema)

export default Application