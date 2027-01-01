import Candidate from "../models/Candidate.js";
import cloudinary from "../config/cloudinary.js";

export const updateProfile = async (req, res) => {
    try {
        const { education, skills, experience, location, Bio } = req.body

        let profile = await Candidate.findOne({ user: req.user.id })


        if (!profile) {
            profile = await Candidate.create({
                user: req.user.id,
                education,
                skills,
                experience,
                location,
                Bio
            })
        } else {
            profile.education = education
            profile.skills = skills
            profile.experience = experience
            profile.location = location
            profile.Bio = Bio

            await profile.save()

        }
        res.status(200).json({
            message: "profile saved successfully", profile
        })

    } catch (error) {
        res.status(500).json({
            message: "server error"
        })
    }
}



export const getCandidateProfile = async (req, res, next) => {
    try {

        const profile = await Candidate.findOne({
            user: req.user.id
        })


        if (!profile) {
            return res.status(200).json({
                profile:null
            })
        }

        res.status(200).json({
            message: "profile fetched successfully", profile
        })

    } catch (error) {
        res.status(500).json({
            message: "server error"
        })
    }
}

export const uploadResume = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                message: "please upload a resume"
            })
        }

        const profile = await Candidate.findOne({
            user: req.user.id
        })

        if (!profile) {
            return res.status(400).json({
                message: "please create your profile first"
            })
        }

        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({
                resource_type: "raw",
                folder: "hirebridge/resume",
                type: "authenticated",
                public_id:Date.now()+".pdf"
            }, (error, result) => {
                if (error) {
                    reject(error)
                } else {
                    resolve(result)
                }
            }).end(req.file.buffer)
        })


        profile.resume = result.secure_url
        profile.resumePublicId=result.public_id

        await profile.save()

        res.status(200).json({
            message: "Resume uploades sucess",
            resume: profile.resume
        });
           
    
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message:"server error"
        })
    }
}