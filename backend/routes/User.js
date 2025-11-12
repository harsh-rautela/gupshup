import express from "express"
import {singleAvatar} from "../middlewares/multer.js"
import {newUser,login,getmyProfile,logout,searchUser,sendFriendRequest,acceptFriendRequest,getAllNotification,getMyAllFriends} from "../controllers/User.js"
import {isAuthenticated} from "../middlewares/auth.js"
import {registerValidator,
    validateHandler,
    loginValidator,
    requestValidator,acceptRequestValidator} from "../lib/validators.js"
const router = express.Router();
router.post("/new",singleAvatar,registerValidator(),validateHandler,newUser);
router.post("/login",loginValidator(),validateHandler, login);
// user m ust be logged in
router.use(isAuthenticated)
router.get("/me",getmyProfile);
router.get("/logout",logout);
router.get("/searchuser",searchUser);
router.put("/sendrequest",requestValidator(),validateHandler,sendFriendRequest)
router.put("/acceptrequest",acceptRequestValidator(),validateHandler,acceptFriendRequest)
router.get("/notifications",getAllNotification);
router.get("/friends",getMyAllFriends)
export default router