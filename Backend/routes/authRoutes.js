import express from "express"
import { register ,login,getProfile} from "../controllers/authController.js"

import { protect } from "../middleware/authMiddleware.js"
import { isCandidate } from "../middleware/roleMiddleware.js"
import { registerSchema,loginSchema } from "../middleware/joiValidation.js"
import validate from "../middleware/validate.js"

const router=express.Router()

router.post("/register",validate(registerSchema),register)
router.post("/login",validate(loginSchema),login)

router.get("/profile",protect,getProfile)
router.get("/candidate",protect,isCandidate,getProfile)


export default router