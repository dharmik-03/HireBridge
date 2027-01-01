import express from "express"
import {protect} from "../middleware/authMiddleware.js"
import {isRecruiter} from "../middleware/roleMiddleware.js"
import { createJob,getAllJobs,getJobsById ,getMyJobs,updateJob,deleteJob} from "../controllers/jobController.js"
import { jobSchema,updateJobSchema } from "../middleware/joiValidation.js"
import validate from "../middleware/validate.js"


const router=express.Router()

router.post("/create",protect,isRecruiter,validate(jobSchema),createJob)

router.get("/",getAllJobs)

router.get("/my-jobs",protect,isRecruiter,getMyJobs)

router.get("/:id",getJobsById)

router.put("/:id",protect,isRecruiter,validate(updateJobSchema),updateJob)

router.delete("/:id",protect,isRecruiter,deleteJob)


export default router