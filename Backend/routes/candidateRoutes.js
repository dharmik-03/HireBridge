import express from "express"

import { getCandidateProfile, updateProfile,uploadResume } from "../controllers/candidateController.js"

import { protect } from "../middleware/authMiddleware.js"
import { isCandidate } from "../middleware/roleMiddleware.js"
import upload from "../middleware/uploadMiddleware.js"

const router=express.Router()

router.put("/profile",protect,isCandidate,updateProfile)
router.get("/profile",protect,isCandidate,getCandidateProfile)
router.post("/resume",protect,isCandidate,upload.single("resume"),uploadResume)
export default router