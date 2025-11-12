import {TryCatch} from "../middlewares/error.js"
import { ErrorHandler } from "../utils/utility.js"
import {User} from "../models/User.js"
import {Chat} from "../models/Chat.js"
import {Message} from "../models/Message.js"
import jwt from "jsonwebtoken"
import {cookieOptions} from "../utils/feature.js"
import {adminSecretKey} from "../index.js"
import mongoose from "mongoose"
// mongoose.Types.ObjectId(_id)
const adminLogin = TryCatch(async(req,res,next)=>{
    const {secretKey} = req.body;
    const isMatch = secretKey === adminSecretKey;
    if(!isMatch){
        return next(new ErrorHandler("Invalid  admin key",401) );
    }

    const token = jwt.sign(secretKey,process.env.JWT_SECRET);
    return res.status(200).cookie("admin-token",token,{...cookieOptions,
        maxAge: 1000*60*60*15
    }).json({
        success:true,
        message: "authemticated successfully",
    })
})
const adminLogout = TryCatch(async(req,res,next)=>{
    return res.status(200).cookie("admin-token","",{...cookieOptions,
        maxAge: 0,
    }).json({
        success:true,
        message: "logout  successfully",
    })
})
const allUsers = TryCatch(async (req,res,next)=>{
    const users = await User.find({});

    const transformedUsers = await Promise.all(users.map( async ({name,username,avatar,_id})=>{
        const [groups,friends] = await Promise.all([Chat.countDocuments({groupChat: true,members: new mongoose.Types.ObjectId(_id)}),
                                          Chat.countDocuments({groupChat: false,members: new mongoose.Types.ObjectId(_id)})])
                                         
 return {
            name,
            username,
            avatar: avatar.url,
            _id,
            groups,
            friends
        }
    }))
    res.status(200).json({
        success: true,
        users: transformedUsers
    })
})
const allChats = TryCatch(async (req,res,next)=>{
    const chats = await Chat.find({}).populate("members","name avatar").populate("creator","name avatar");
    const transformedChats = await Promise.all(chats.map(async ({members,_id,groupChat,name,creator})=>{
        
        const totalMesssages = await Message.countDocuments({chatId:_id});
        return {
            _id,
            groupChat,
            name,
            avatar: members.slice(0,3).map((member)=>member.avatar.url),
            members:members.map(({_id,name,avatar})=>( {
                    _id,
                    name,
                    avatar: avatar.url
                })) ,
            creator: {
                name: creator?.name || "None",
                avatar: creator?.avatar.url || ""
            },
            totalMembers: members.length,
            totalMesssages
        }
    }))
    res.status(200).json({
        success: true,
        chats:transformedChats
    })
})
const allMessages = TryCatch(async (req,res)=>{
    const messages = await Message.find({}).populate("sender","name avatar").populate("chat","groupChat");
    const tranformedMessages = messages.map(({content,attachments,_id,sender,createdAt,chat})=>{
       return {
        _id,
        attachments,
        content,
        createdAt,
        chat:chat._id,
        groupChat: chat.groupChat,
        sender: {
            _id:sender._id,
            name: sender.name,
            avatar: sender.avatar.url
        }
       }
    })
    res.status(200).json({
        success: true,
        messages: tranformedMessages
    })
})
const getDashboardStats  =TryCatch(async (req,res,next)=>{
    const [groupsCount,
        usersCount,
        messagesCount,
        totalChatsCount] = await Promise.all([Chat.countDocuments({groupChat:true}),
        User.countDocuments(),Message.countDocuments(),Chat.countDocuments()]);

    const today = new Date();
    const lastSevenDays = new Date();
    lastSevenDays.setDate(lastSevenDays.getDate() - 7);

    const lastSevenDaysMessages = await Message.find({
        createdAt:{
            $gte: lastSevenDays,
            $lte:today
        }
    }).select("createdAt");

    const messages = new Array(7).fill(0);
    lastSevenDaysMessages.forEach((message)=>{
        const indexApprox = (today.getTime()- message.createdAt.getTime())/(1000*60*60*24);
        const index = Math.floor(indexApprox);
        messages[6-index]++;
    })
    const stats = {
        groupsCount,
        usersCount,
        messagesCount,
        totalChatsCount,
        messagesChart:messages,
    };
    
    res.status(200).json({
        success: true,
        stats,
    });
});
const getAdminData = TryCatch( async (req,res,next)=>{
    return res.status(200).json({
      admin: true,
    })
})

export {allUsers,allChats,allMessages,getDashboardStats,adminLogin,adminLogout,getAdminData}