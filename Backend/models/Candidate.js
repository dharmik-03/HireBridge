
import mongoose from "mongoose"

const candidateSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true

    },
    education:{
        type:String,
        default:""
    },
    skills:{
        type:[String],
        default:[],

    },
    experience:{
        type:String,
        default:""
    },
    location:{
        type:String,
        default:""
    },
    Bio:{
        type:String,
        default:""
    },
    resume:{
        type:String,
        default:""
    },
    resumePublicId:{
        type:String,
        default:""
    }
},
{
    timestamps:true
})

const Candidate=mongoose.model("candidate",candidateSchema)

export default Candidate