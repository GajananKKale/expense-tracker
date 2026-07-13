import express from "express"
import { loginUser, registerUser } from "../controller/user.controller.js"
import authprotect from "../middleware/auth.js"
import { addexpenses, getallexpenses, updateexpenses, getsingleexpense } from "../controller/expenses.controller.js"


const router = express.Router()

// user routes
router.post("/register", registerUser)
router.post("/login", loginUser)


//expenses routes

router.post("/expenses", authprotect, addexpenses)
router.get("/expenses", authprotect, getallexpenses)
router.get("/expenses/:id", authprotect, getsingleexpense)
router.put("/expenses/:id", authprotect, updateexpenses)

export default router