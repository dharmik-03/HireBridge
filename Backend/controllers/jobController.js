import Company from "../models/company.js";
import Job from "../models/job.js";


export const createJob = async (req, res) => {
    try {

        const { title, description, skills, location, salary, experience, jobType, vacancies } = req.body


        if (!title || !description || !location || !salary || !experience) {
            return res.status(400).json({
                message: "please fill all required fields"
            })
        }

        if (!Array.isArray(skills) || skills.length === 0) {
            return res.status(400).json({
                message: "At least one skill is required"
            })
        }



        const company = await Company.findOne({
            user: req.user.id
        })

        if (!company) {
            return res.status(400).json({
                message: "please create your compnay profile first"
            })
        }

        const job = await Job.create({
            recruiter: req.user.id,
            company: company._id,
            title,
            description,
            skills,
            location,
            salary,
            experience,
            jobType,
            vacancies
        })

        res.status(201).json({
            message: "job created success"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "server error"
        })
    }
}

export const getAllJobs = async (req, res) => {
    try {

        const {
            search,
            location,
            jobType,
            experience,
            skills,

        } = req.query



        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 10


        if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit > 100) {
            return res.status(400).json({
                message: "Invalid"
            })
        }

        const filter = {
            status: "open"
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            }
        }

        if (location) {
            filter.location = location
        }

        if (jobType) {
            filter.jobType = jobType
        }

        if (experience) {
            filter.experience = experience
        }

        if (skills) {
            filter.skills = {
                $in: skills.split(".")
            }
        }

        const totalJobs = await Job.countDocuments(filter)

        const jobs = await Job.find(filter)
            .populate("company")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)


        res.status(200).json({
            message: "Jobs Fetched Success",
            totalJobs,
            currentPage: page,
            totalPages: Math.ceil(totalJobs / limit),
            jobs
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "server error"
        })
    }
}

export const getJobsById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate("company")

        if (!job || job.status !== "open") {
            return res.status(404).json({
                message: "job not found"
            })
        }

        res.status(200).json({
            message: "job fetched",
            job
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "server error"
        })
    }
}

export const getMyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({
            recruiter: req.user.id
        }).populate("company")

        res.status(200).json({
            message: "Jobs fetched success",
            jobs
        })
    } catch (error) {
        res.status(500).json({
            message: "server error"
        })
    }
}

export const updateJob = async (req, res) => {

    try {
        const job = await Job.findOne({
            _id: req.params.id,
            recruiter: req.user.id

        })

        if (!job) {
            return res.status(404).json({
                message: "job not found"
            })
        }


        const {

            title,
            description,
            skills,
            location,
            salary,
            experience,
            jobType,
            vacancies,
            status

        } = req.body


        job.title = title ?? job.title
        job.description = description ?? job.description
        job.skills = skills ?? job.skills
        job.location = location ?? job.location

        job.salary = salary ?? job.salary

        job.experience = experience ?? job.experience
        job.jobType = jobType ?? job.jobType
        job.vacancies = vacancies ?? job.vacancies
        job.status = status ?? job.status

      

        await job.save()

        res.status(200).json({
            message: "job updated successfully",
            job
        })

    } catch (error) {

        res.status(500).json({
            message: "server error"
        })

    }


}

export const deleteJob = async (req, res) => {
    try {

        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            recruiter: req.user.id
        })

        if (!job) {
            return res.status(404).json({
                message: "job not found"
            })
        }

        res.status(200).json({
            message: "job deleted"
        })

    } catch (error) {

        console.log(error)
        res.status(500).json({
            message: "server error"
        })
    }
}