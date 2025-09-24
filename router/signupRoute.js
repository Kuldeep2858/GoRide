import express from "express"
import { authMiddleware } from "../middlewares/auth.js";
import { signupHandler,loginHandler,getName,forgotPassword, resetPassword } from "../controller/signupHandler.js";

const router = express.Router();

router.post("/signup",signupHandler);
router.post("/login",loginHandler);
router.post("/forgot",forgotPassword);
router.post("/reset/:token", resetPassword);
router.get("/name",authMiddleware,getName);


export default router;