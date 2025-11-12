import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import { attachmentsMulter } from "../middlewares/multer.js";
import {newGroupValidator,validateHandler,addmemberValidator,removememberValidator,chatIdValidator,renameValidator} from "../lib/validators.js"
import {newGroupChat,
        getMyChats, 
        getMyGroups,
        addMembers,
        removeMember,
        leaveGroup,
        sendAttachments,
        getChatDetails,
        renameGroup,deleteChat,
        getMessages} from "../controllers/chat.js"
const router = express.Router();
router.use(isAuthenticated);
router.post("/new",newGroupValidator(),validateHandler,newGroupChat);
router.get("/my",getMyChats)
router.get("/my/groups",getMyGroups)
router.post("/addmembers",addmemberValidator(),validateHandler,addMembers)
router.put("/removemember",removememberValidator(),validateHandler,removeMember)
router.delete("/leave/:id",chatIdValidator(),validateHandler,leaveGroup)
// send attachments
router.post("/message",attachmentsMulter,sendAttachments)
// get messages
router.get("/message/:id",chatIdValidator(),validateHandler,getMessages)
// get chat details,rename , delete
router.route("/:id").get(chatIdValidator(),validateHandler,getChatDetails).put(renameValidator(),validateHandler,renameGroup).delete(chatIdValidator(),validateHandler,deleteChat);
export default router