import express from 'express'
import {login, logout, signup, onboard} from '../controllers/authcontrollers.js'
import { protectRoute } from '../middleware/authmiddleware.js'
const router=express.Router()

router.post('/signup',signup)

router.post('/login',login)

router.post('/logout',logout)

router.post("/onboarding", protectRoute, onboard)



export default router