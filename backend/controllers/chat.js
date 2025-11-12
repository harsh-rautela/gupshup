import { TryCatch } from "../middlewares/error.js";
import { Chat } from "../models/Chat.js";
import { emitEvent ,deleteFilesFromCloudinary, uploadFilesToCloudinary} from "../utils/feature.js";
import { ErrorHandler } from "../utils/utility.js";
import {ALERT, REFRESH_CHAT,NEW_ATTACHMENT,NEW_MESSAGE_ALERT,NEW_MESSAGE, NEW_MESSAGE_EMIT} from "../constants/events.js"
import { getOtherMember } from "../lib/helper.js";
import { User } from "../models/User.js";
import {Message} from "../models/Message.js"

const newGroupChat = TryCatch(async (req,res,next)=>{
const {name,members} = req.body;
if(members.length <2) return next(new ErrorHandler("Group chat must have atleast 2 members",400) );
const allMembers = [...members,req.user];
await Chat.create({
    name,
    groupChat:true,
    creator:req.user,
    members:allMembers
});
emitEvent(req,ALERT,allMembers,`welcome to ${name} group chat`);
emitEvent(req,REFRESH_CHAT,members);
return res.status(201).json({
    success:true,
    message: "created successfully",
})
})
const getMyChats = TryCatch(async (req,res,next)=>{
const chats = await Chat.find({members: req.user}).populate(
    "members",
    "name avatar",
);
const transformChats = chats.map(({_id,name,members,groupChat})=>{
    const otherMember = getOtherMember(members,req.user);
    return {
         _id,
         name:groupChat ? name: otherMember.name,
        groupChat,
        avatar:groupChat ? members.slice(0,3).map((i)=>i.avatar.url) : [otherMember.avatar.url] ,
        members: members.reduce((prev,curr)=>{
            if(curr._id.toString() !== req.user.toString()){
                prev.push(curr.id);
            }
            return prev
        },[]),
    }
})
return res.status(201).json({
    success: true,
    chats: transformChats,
})

})
const getMyGroups = TryCatch(async (req,res,next)=>{
const chats = await Chat.find({members: req.user,groupChat: true, creator: req.user}).populate(
    "members",
    "name  avatar",
);
const groups = chats.map(({_id,name,members,groupChat})=>{
    const otherMember = getOtherMember(members,req.user);
    return {
         _id,
         name,
        groupChat,
        avatar:members.slice(0,3).map((item)=>item.avatar.url)  ,
        members: members.reduce((prev,curr)=>{
            if(curr._id.toString() !== req.user.toString()){
                prev.push(curr.id);
            }
            return prev
        },[]),
    }
})
return res.status(201).json({
    success: true,
    groups,
})
})
const addMembers = TryCatch(async (req,res,next)=>{
 const {chatId , members} = req.body;
 if(!members || members.length<1) return next(new ErrorHandler("Please provide ",404));
 const chat = await Chat.findById(chatId);
 if(!chat) return next(new ErrorHandler("chat not found ",404));
 if(!chat.groupChat) return next(new ErrorHandler("This is not a group chat ",404));
  if(!chat.creator.toString() !== req.user.toString()) return next(new ErrorHandler("You are not allowed to add members",403));
 const allNewMembersPromise = members.map((mem)=>User.findById(mem,"name"));
 const allNewMembers = await Promise.all(allNewMembersPromise);
 const uniqueMembers =  allNewMembers.filter((i)=>!chat.members.includes(i._id.toString())).map((i)=>i._id);
 chat.members.push(...allNewMembers.map((i)=>i._id));
 if(chat.members.length >100){
    return next(new ErrorHandler("limit of members exceed",400));
 }
 await chat.save();

 const allUsersName = allNewMembers.map((i)=>i._id).join(",");
 emitEvent(req,ALERT,chat.members,`${allUsersName} has been added in the  group`);
 emitEvent(req,REFRESH_CHAT,chat.members)
return res.status(201).json({
    success: true,
    message: "members added successfully",
})
})
const removeMember = TryCatch(async (req,res,next)=>{
 const {userId , chatId} = req.body;
 const [chat,userThatwillBeRemoved] = await Promise.all([Chat.findById(chatId),User.findById(userId, "name")]);
  if(!chat) return next(new ErrorHandler("chat not found ",404));
  if(!chat.groupChat) return next(new ErrorHandler("This is not a group chat ",404));
  if(!chat.creator.toString() !== req.user.toString()) return next(new ErrorHandler("You are not allowed to remove members",403));
  if(chat.members.length <4) return next(new ErrorHandler("group must have at least three members",400)); 
  const allChatMembers = chat.members.map((i)=> i.toString());
  chat.members = chat.members.filter( (member)=> member.toString() !== userId.toString());
  await chat.save();
  emitEvent(req,ALERT,chat.members,{message:`${userThatwillBeRemoved.name} has been removed from the group `,chatId});
  emitEvent(req,REFRESH_CHAT,allChatMembers);
return res.status(201).json({
    success: true,
    message: "members removed successfully",
})
})
const leaveGroup = TryCatch(async (req,res,next)=>{
    const chatId = req.params.id;
    const chat = await Chat.findById(chatId);
    if(!chat) return next(new ErrorHandler("chat not found ",404));
    if(!chat.groupChat) return next(new ErrorHandler("This is not a group chat ",404));
    const remainingMembers = chat.members.filter((member)=> member.toString() !== req.user.toString());
    if(remainingMembers.length <3){
        return next(new ErrorHandler("group must have at least three members",400)); 
    }
    if(chat.creator.toString() === req.user.toString()){
     const newcreator = remainingMembers[0];
     chat.creator = newcreator;
    }
    chat.members = remainingMembers;
    const [user] = await Promise.all([User.findById(req.user,"name"),chat.save()])
    emitEvent(req,ALERT,chat.members,{message:`User ${user.name} has left the group `,chatId});
    return res.status(201).json({
    success: true,
    message: "members left successfully",
})
})
const sendAttachments = TryCatch(async (req,res,next)=>{
    const { chatId } = req.body;
    console.log(chatId)
    const files = req.files || [];
    if(!chatId) return next(new ErrorHandler("Please provide chatId",400))
    if(files.length < 1 ) return next(new ErrorHandler("Please provide attachments",400))
    if(files.length > 5 ) return next(new ErrorHandler("files cannot be more than 5",400))
    const [chat,user] = await Promise.all([Chat.findById(chatId),User.findById(req.user,"name")]);
    if(!chat) return next(new ErrorHandler("chat not found ",404));
    if(!chat) return next(new ErrorHandler("chat not found ",404));
    console.log(files)
    // upload files here
    const attachments = await uploadFilesToCloudinary(files);
    
    const messageForDB = {content: "",attachments,sender:user._id,chat:chatId};
    const messageForRealTime ={
        content: "",
        attachments,
        sender:{
            _id: user._id,
            name: user.name
        },
        chat:chatId};
    const message = await Message.create(messageForDB);
    emitEvent(req,NEW_MESSAGE_EMIT,chat.members,{message: messageForRealTime,chatId,});
    emitEvent(req,NEW_MESSAGE_ALERT,chat.members,{chatId});
    
    return res.status(200).json({
    success: true,
    message,
})
})
const getChatDetails = TryCatch(async (req,res,next)=>{
  if(req.query.populate === "true"){
    const chat = await Chat.findById(req.params.id).populate("members", "name avatar").lean();
    if(!chat) return next(new ErrorHandler("chat not found ",404));
    chat.members = chat.members.map(({_id, name,avatar})=> ({
        _id,
        name,
        avatar: avatar.url,
    }));
    return res.status(201).json({
    success: true,
    message: "chat fetched successfully",
    chat,
    })
  }
  else{
    const chat = await Chat.findById(req.params.id);
    if(!chat) return next(new ErrorHandler("chat not found ",404));
    return res.status(201).json({
    success: true,
    message: "members removed successfully",
    chat,
    })
  }
})
const renameGroup = TryCatch(async (req,res,next)=>{
  const chatId = req.params.id;
  const {name} = req.body;
  const chat  = await Chat.findById(chatId);
  if(!chat) return next(new ErrorHandler("chat not found",404));
  if(!chat.groupChat) return next(new ErrorHandler("This is not a group chat ",400));
    if(chat.creator.toString() !== req.user.toString()) return next(new ErrorHandler("you are not allowed to change the group name ",403));
    chat.name = name;
    await chat.save();
    emitEvent(req,REFRESH_CHAT,chat.members)
    return res.status(201).json({
    success: true,
    message: "group name changed successfully",
    })
})
const deleteChat = TryCatch(async (req,res,next)=>{
  const chatId = req.params.id;
   console.log(chatId)
  const chat  = await Chat.findById(chatId);
  if(!chat) return next(new ErrorHandler("chat not found",404));
  const members = chat.members;
    if(chat.groupChat && chat.creator.toString()!== req.user.toString()) return next(new ErrorHandler("you are not allowed to change the group name ",403));
    if(!chat.groupChat && !chat.members.includes(req.user.toString()))   return next(new ErrorHandler("you are not allowed to change the group name ",403));
    // deleting all messages as well attachments form cloudinary
    const messagesWithAttachments = await Message.find({chat:chatId,
        attachments: { $exists: true, $ne: [] }
    });
    const public_ids = [];
    messagesWithAttachments.forEach(({attachments})=>{
        attachments.forEach(({public_id})=>{
            public_ids.push(public_id);
        })
    })
  

    await Promise.all([
        deleteFilesFromCloudinary(public_ids),
        chat.deleteOne(),
        Message.deleteMany({chat:chatId})
    ])
    emitEvent(req,REFRESH_CHAT,members)
    return res.status(201).json({
    success: true,
    message: "chat successfully deleted",
    })
})
const getMessages = TryCatch( async (req,res,next)=>{
    const chatId = req.params.id;
    const {page = 1}  = req.query;
    const limit = 20;

     const chat = await Chat.findById(chatId);
     if(!chat) return next(new ErrorHandler("chat not found",404));
     if(!chat.members.includes(req.user.toString())) return next(new ErrorHandler("You are not allowed to access this chat",404));
    const [messages,totalMessagesCount] = await Promise.all([await Message.find({chat:chatId})
    .sort({createdAt: -1})
    .skip((page-1)*limit)
    .limit(limit)
    .populate("sender","name").lean()
,Message.countDocuments({chat: chatId})]);
const totalPages = Math.ceil(totalMessagesCount/limit);
return res.status(200).json({
    success: true,
    messages: messages.reverse(),
    totalPages
})
});

export {newGroupChat,
        getMyChats,
        getMyGroups,
        addMembers,
        removeMember,
        leaveGroup,
        sendAttachments,
        getChatDetails,
        renameGroup,
        deleteChat,
        getMessages}