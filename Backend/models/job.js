import mongoose from "mongoose";

const jobSchema=new mongoose.Schema({

    recruiter:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    company:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Company",
        required:true
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    skills:{
        type:[String],
        required:"true"
    },
    location:{
        type:String,
        required:true
    },
    salary:{
        type:String,
        required:true
    },
    experience:{
        type:String,
        required:true
    },
    jobType:{
        type:String,
        enum:["Full-Time","Part-Time","Internship","Contract"],
        required:true
    },
    vacancies:{
        type:Number,
        default:1,
        min:1
    },
    status:{
        type:String,
        enum:["open","closed"],
        default:"open"
    }



},{
    timestamps:true
})

const Job=mongoose.model("Job",jobSchema)

export default Job