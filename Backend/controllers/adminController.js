import Application from "../models/Application.js"
import Job from "../models/job.js"
import User from "../models/User.js"
import Company from "../models/company.js"

export const getAllUsers = async (req, res) => {
    try {

        const users = await User.find({
            role: { $ne: "admin" }
        })

        const allUsers = users.map((user) => {
            return {

                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                isActive: user.isActive
            }

        }
        )


        res.status(200).json({
            message: "users fetched suucessfully",
            users: allUsers
        })
    } catch (error) {
        res.status(500).json({
            message: "server error"
        })
    }
}

export const updateUserStatus = async (req, res) => {
    try {

        const { isActive } = req.body

        if (typeof isActive !== "boolean") {
            return res.status(400).json({
                message: "invalid status"
            })
        }

        const user = await User.findById(req.params.id)

        if (!user) {
            return res.status(404).json({
                message: "user not found"
            })
        }

        if (user.role === "admin") {
            return res.status(403).json({
                message: "cannot block admin"
            })
        }

        user.isActive = isActive

        await user.save()

        res.status(200).json({
            message: "user status updated",
            isActive: user.isActive
        })

    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: "server error"
        })
    }
}

export const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find()
            .populate("company")
            .populate("recruiter", "name email")
            .sort({ createdAt: -1 })



        res.status(200).json({
            message: "jobs fetched",
            totalJobs: jobs.length,
            jobs: jobs
        })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: "server error"
        })
    }
}


export const updateJobStatus = async (req, res) => {
    try {
        const { status } = req.body

        if (status !== "open" && status !== "closed") {
            return res.status(400).json({
                message: "invalid job"
            })
        }

        const job = await Job.findById(req.params.id)

        if (!job) {
            return res.status(404).json({
                message: "job not found"
            })
        }

        job.status = status

        await job.save()

        res.status(200).json({
            message: "job status updated successfully",
            job: job
        })

    } catch (error) {
        console.log(error.message)

        res.status(500).json({
            message: "server error"
        })
    }
}


export const getAllApplications = async (req, res) => {
    try {
        const applications = await Application.find()
            .populate("job","title location jobType")
            .populate("candidate","name email phone")
            .populate("recruiter","name email")
            .sort({createdAt:-1})


            res.status(200).json({
                message:"application fetched",
                totalApplications:applications.length,
                applications:applications
            })
    } catch (error) {
        console.log(error.message)

        res.status(500).json({
            message:"server error"
        })
    }
}



export const getDashboardStats=async (req,res) => {
    try{
        const totalUsers=await User.countDocuments({
            role:{$ne:"admin"}
        })

        const totalCandidates=await User.countDocuments({
            role:{$ne:"candidate"}
        })

        const totalrecruiter=await User.countDocuments({
            role:{$ne:"recruiter"}
        })

        const totalCompnies=await Company.countDocuments()

        const totalJobs=await Job.countDocuments()
        const openJobs=await Job.countDocuments()
        const closedJobs=await Job.countDocuments()
        const totalApplication=await Application.countDocuments()
        const pendingApplication=await Application.countDocuments({
            status:"pending"
        })

        const acceptedApplications=await Application.countDocuments({
            status:"accepted"
        })

        const rejectedApplications=await Application.countDocuments({
            status:"rejected"
        })

        res.status(200).json({
            message:"Dashboard fetched",
            totalUsers,
            totalCandidates,
            totalrecruiter,
            totalCompnies,
            totalJobs,
            closedJobs,
            openJobs,
            totalApplication,
            pendingApplication,
            acceptedApplications,
            rejectedApplications

        })

       

    }catch(error){
        console.log(error.message)

        res.status(500).json({
            message:"server error"
        })
    }
}