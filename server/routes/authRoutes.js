import { Router } from "express";
import { protect } from "../middleware/authenticate.js";
import rateLimit from "express-rate-limit";
import { register, login, forgotPassword, resetPassword, getMe } from "../controllers/authController.js"; 

const router = Router();

// limit:50 allows at most 50 requests per IP address during each 15-minute window.
// Once the limit is reached, additional requests are rejected by the server.
// windowMs: 15 * 60 * 1000, defines a 15-minute tracking window. this value is calculated in milliseconds
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    skip: () => process.env.NODE_ENV === "test",
});

// specify the authentification and authorization routes
router.post("/register", register);
router.post("/login", login);
router.get("/me",  protect,  getMe);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/reset-password/:token", resetPassword);


export default router;