import Application from "../models/Application.js";
import Candidate from "../models/Candidate.js";
import Job from "../models/job.js"
import cloudinary from "../config/cloudinary.js"

export const applyJob=async (req,res) => {
    try {
        
        const {jobId,coverLetter}=req.body

        if(!jobId){
            return res.status(400).json({
                message:"Job ID is required"
            })
        }

        const job=await Job.findById(jobId)

        console.log("job ID",jobId)
        console.log("job",job)

        if(!job || job.status !== "open"){
            return res.status(404).json({
                message:"job not found"
            })
        }

        const profile=await Candidate.findOne({
            user:req.user.id
        })

        if(!profile || !profile.resume || !profile.resumePublicId){
            return res.status(400).json({
                messge:"Please upload your resume first"
            })
        }

        const exstingApplication=await Application.findOne({
            job:jobId,
            candidate:req.user.id
        })

        if(exstingApplication){
            return res.status(400).json({
                message:"you have already applied this job"
            })
        }


        const application=await Application.create({
            job:jobId,
            candidate:req.user.id,
            recruiter:job.recruiter,
            resume:profile.resume,
            resumePublicId:profile.resumePublicId,
            coverLetter
        })

        res.status(201).json({
            message:"job applied successfully",
            application
        })

    } catch (error) {
        res.status(500).json({
            message:"server error"
        })
    }
}

export const getMyApplication=async (req,res) => {
    try {
        

        const applications=await Application.find({
            candidate:req.user.id
        }).populate({
            path:"job",
            pupolate:{
                path:"company"
            }
        }).sort({
            createdAt:-1
        })

        res.status(200).json({
            message:"Application fetched successfully",
            totalApplications:applications.length,
            applications
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"server error"
        })
    }
}

export const getRecruiterApplications=async (req,res,) => {
    try {
        

        const applications=await Application.find({
            recruiter:req.user.id
        }).populate("job")
        .populate("candidate","name email phone")
        .sort({createdAt:-1})

        res.status(200).json({
            message:"application fetched",
            totalApplicaiotns:applications.length,
            applications
        })

    } catch (error) {
        res.status(500).json({
            message:"server error"
        })
    }
}


export const updateApplicationStatus=async (req,res) => {
    try {
        const {status}=req.body


        console.log(req.params)
        console.log(req.user)

        const validStatus=[
            "pending",
            "reviewed",
            "shortlisted",
            "accepted",
            "rejected"
        ]

        if(!validStatus.includes(status)){
            return res.status(400).json({
                message:"invalid status"
            })
        }

        const application =await Application.findOne({
            _id:req.params.id,
            recruiter:req.user.id
        })

        if(!application){
            return res.status(404).json({
                message:"application not found"
            })
        }

        application.status=status

        await application.save()

        res.status(200).json({
            message:"status updated success",
            application
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"server error"
        })
    }
}


export const viewResume=async (req,res) => {
    try{


        const application=await Application.findOne({
            _id:req.params.id,
            recruiter:req.user.id
        })

        if(!application){
            return res.status(404).json({
                message:"application not found"
            })
        }


        console.log(application.resumePublicId)

        if(!application.resumePublicId){
            return res.status(404).json({
                message:"resume public id nor found"
            })
        }
        const resumeUrl=cloudinary.utils.private_download_url(
            application.resumePublicId,
            "",
            {
                resource_type:"raw",
                type:"authenticated",
                expires_at:Math.floor(Date.now()/1000)+300
            }
        )


        res.status(200).json({
            message:"resume found",
            resumeUrl
        })

    }catch{
        res.status(500).json({

            message:"server error"
        })
    }
}