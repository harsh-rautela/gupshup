import express from "express"
import { allUsers ,allChats,allMessages, getDashboardStats,adminLogin,adminLogout,getAdminData} from "../controllers/admin.js";
import {validateHandler,adminLoginValidator} from "../lib/validators.js"
import {isAdmin} from "../middlewares/auth.js"
const router = express.Router();

router.post("/verify",adminLoginValidator(),validateHandler,adminLogin)
router.get("/logout",adminLogout)
// // only admin can access these routes
router.use(isAdmin);
router.get("/",getAdminData)
router.get("/users",allUsers)
router.get("/chats",allChats)
router.get("/messages",allMessages);
router.get("/stats",getDashboardStats)
export default router;