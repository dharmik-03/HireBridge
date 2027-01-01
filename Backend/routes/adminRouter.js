import express from "express"
import {protect} from "../middleware/authMiddleware.js"
import {isAdmin} from "../middleware/roleMiddleware.js"
import { getAllApplications, getAllJobs, getAllUsers, getDashboardStats, updateJobStatus, updateUserStatus } from "../controllers/adminController.js"


const router=express.Router()

router.get("/users",protect,isAdmin,getAllUsers)

router.put("/users/status/:id",protect,isAdmin,updateUserStatus)

router.get("/jobs",protect,isAdmin,getAllJobs)


router.put("/jobs/status/:id",protect,isAdmin,updateJobStatus)

router.get("/applications",protect,isAdmin,getAllApplications)

router.get("/dashboard",protect,isAdmin,getDashboardStats)

export default router