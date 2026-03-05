import express from 'express'
import {  deleteuser, getcurrentuser, getuser, updateuser } from '../controller/admin_controller.js';
import { adminMiddleware, authMiddleware } from '../middlewares/auth_middleware.js';

const router=express.Router();

router.get("/getuser",getuser);
router.put("/updateuser",updateuser);
router.get("/getcurrentuser",getcurrentuser)
router.delete("/deleteuser",deleteuser)
router.get("/dashboard",
  authMiddleware,
  adminMiddleware,
  (req, res) => {
    res.json({
      status: true,
      message: "Welcome Admin"
    });
  }
);
export default router;