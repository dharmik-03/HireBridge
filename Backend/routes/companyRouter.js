
import express from "express"

import { updateCompany ,getCompanyProfile} from "../controllers/companyController.js"
import {protect} from "../middleware/authMiddleware.js"
import {isRecruiter} from "../middleware/roleMiddleware.js"


const router=express.Router()

router.put("/profile",protect,isRecruiter,updateCompany)
router.get("/profile",protect,isRecruiter,getCompanyProfile)



export default router