import express from 'express';
import { 
    changeforgetpass, 
    changepassword, 
    currentUser, 
    forgetpassword, 
    loginstatus, 
    signin, 
    signout, 
    signup, 
    verifyotp 
} from '../controller/auth_controller.js';
import { authMiddleware } from '../middlewares/auth_middleware.js';
import { validate } from '../middlewares/validate.js';
import { 
    signupSchema, 
    signinSchema, 
    verifyOtpSchema, 
    changePasswordSchema, 
    forgetPasswordSchema, 
    resetPasswordSchema 
} from '../utils/validations.js';

const router = express.Router();

// Validation middleware for each route
const validateSignup = validate(signupSchema);
const validateSignin = validate(signinSchema);
const validateVerifyOtp = validate(verifyOtpSchema);
const validateChangePassword = validate(changePasswordSchema);
const validateForgetPassword = validate(forgetPasswordSchema);
const validateResetPassword = validate(resetPasswordSchema);

// Public routes
router.post("/signup", validateSignup, signup);
router.post("/signin", validateSignin, signin);
router.post("/verifyotp", validateVerifyOtp, verifyotp);
router.post("/forgetpass", validateForgetPassword, forgetpassword);
router.post("/changeforgetpass", validateResetPassword, changeforgetpass);

// Protected routes (require authentication)
router.post("/changepass", authMiddleware, validateChangePassword, changepassword);
router.get("/logout", authMiddleware, signout);
router.get("/loginstatus", authMiddleware, loginstatus);
router.get("/currentuser", authMiddleware, currentUser);

export default router;

