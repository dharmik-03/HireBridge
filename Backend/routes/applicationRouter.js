import express from "express"
import { protect } from "../middleware/authMiddleware.js"
import { isCandidate, isRecruiter } from "../middleware/roleMiddleware.js"
import { applyJob,getMyApplication ,getRecruiterApplications, updateApplicationStatus, viewResume} from "../controllers/applicationController.js"

const router=express.Router()

router.post("/apply",protect,isCandidate,applyJob)

router.get("/my-applications",protect,isCandidate,getMyApplication)

router.get("/recruiter-applications",protect,isRecruiter,getRecruiterApplications)

router.put("/status/:id",protect,isRecruiter,updateApplicationStatus)

router.get("/resume/:id",protect,isRecruiter,viewResume)

export default router