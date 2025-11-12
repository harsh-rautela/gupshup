import {User } from "../models/User.js"
import {NEW_REQUEST} from "../constants/events.js"
import { emitEvent, sendToken, uploadFilesToCloudinary } from "../utils/feature.js";
import {compare} from "bcrypt"
import { TryCatch } from "../middlewares/error.js";
import {ErrorHandler} from "../utils/utility.js"
import { cookieOptions } from "../utils/feature.js";
import { Chat } from "../models/Chat.js";
import {Request} from "../models/Request.js"
import {getOtherMember} from "../lib/helper.js"
const newUser =  TryCatch(async (req,res,next)=> {
  console.log("hit")
  const {name,username,password,bio} = req.body;
  const file = req.file;
  console.log(file)
  if(!file){
    return next(new ErrorHandler("Please upload file ",404));
  }
  const result = await uploadFilesToCloudinary([file]);
  const avatar = {
    public_id: result[0].public_id,
    url: result[0].url,
  }
  // const avatar = {
  //   public_id: "nbvvvnb",
  //   url: "result[0].url",
  // }
  const user= await User.create({
    name,bio,username,password,avatar
  });
  sendToken(res,user,201,"message");
  res.status(201).json({message: "User created"});
});
const login = TryCatch(async (req,res,next)=>{
 try{
   console.log("In backend")
    const {username,password} = req.body;
    const user = await User.findOne({username}).select("+password");
    console.log(user);
    if(!user) return next(new ErrorHandler("Invalid Username or password",404))
    const isMatch = await compare(password,user.password);
    if(!isMatch) return next(new ErrorHandler("Invalid password",401));


    sendToken(res,user,200,"Welcome back");

 } catch(error){
    next(error);
 }
})
const getmyProfile = TryCatch(async (req,res,next)=>{
   const user= await User.findById(req.user);
if(!user) return next(new ErrorHandler("User not found",404));
 res.status(200).json({
    success: true,
    user,
 })
    

})
const logout = TryCatch(async (req,res,next)=>{
  
return  res.status(200).cookie("token","",{...cookieOptions,maxAge:0}).json({
    success: true,
    message: "Logged out Successfully"
 });
})
const searchUser = TryCatch(async (req,res,next)=>{
  const {name=""} = req.query;
 console.log(name);
  const myChats = await Chat.find({groupChat:false,members: req.user});
  console.log(myChats);
  const allCommonUsers = myChats.flatMap((chat)=> chat.members);

  const uniqueUsers = await User.find(
    {_id: {
      $nin: [...allCommonUsers,req.user]
         },
      name: {$regex:name,
        $options: "i"
      }
    });
  const users = uniqueUsers.map(({_id,name,avatar})=>({_id,name,avatar: avatar.url}))
  return res.status(200).json({
    success:true,
    users,
  })
  


})
const sendFriendRequest = TryCatch(async (req,res,next)=>{
  const {userId} = req.body;
  const request = await Request.findOne({
    $or:[
      {sender: req.user,receiver: userId},
      {sender: userId,receiver: req.user}
  ]
  });
  if(request) return next(new ErrorHandler("Request already sent",400));
  await Request.create({
    sender: req.user,
    receiver:userId,
  })
  emitEvent(req,NEW_REQUEST,[userId]);
    return res.status(200).json({
    success:true,
    message:"Friend Request sent"
  })
})
const acceptFriendRequest = TryCatch(async (req,res,next)=>{
  const { requestId,accept} = req.body;
  const request = await Request.findById(requestId)
  .populate("sender","name")
  .populate("receiver","name");
  console.log(request)
  if(!request) return next(new ErrorHandler("Request not found",404));
  if(request.receiver._id.toString() !== req.user.toString()) return next(new ErrorHandler("You are not authorized to accept the request",404));

  if(!accept){
    await request.deleteOne();
    return  res.status(200).json({
    success: true,
    message: " Friend request rejected successfully"
 });
  }
  const members = [request.sender._id,request.receiver._id];
  await Promise.all([Chat.create({members,
    name: `${request.sender.name}-${request.receiver.name}`}),request.deleteOne()])
  
  emitEvent(req,REFETCH_CHAT,members);
  return  res.status(200).json({
    success: true,
    message: "friend accepted successfully",
    senderId: request.sender._id
 });
})
const getAllNotification = TryCatch(async (req,res,next)=>{
  const requests = await Request.find({receiver: req.user}).populate("sender","name avatar");
  const allRequests = requests.map((request)=>({
    _id: request._id,
    sender: {
      _id: request.sender._id,
      name: request.sender.name,
      avatar: request.sender.avatar.url
    }
  }));
  return res.status(200).json({
    success: true,
    allRequests,
  });
})
const getMyAllFriends = TryCatch(async (req,res,next)=>{
  const chatId = req.query.chatId;
  const chats= await Chat.find({members: req.user,groupChat: false}).populate("members","name avatar");
  const friends = chats.map(({members})=>{
    const otherUser = getOtherMember(members,req.user);
    return {
      _id: otherUser._id,
      name:otherUser.name,
      avatar:otherUser.avatar.url,
    }

  })
  if(chatId) {
    const chat = await Chat.findById(chatId);
    const availableFriends =  friends.filter((friend)=> !(chat.members.includes(friend._id)));
    console.log(availableFriends,"inside friends handler")
    return res.status(200).json({
      success: true,
      friends: availableFriends,
    })

  }
  else {
    
    return res.status(200).json({
      success: true,
      friends,
    })
  }
})
export {newUser,login,
  getmyProfile,
  logout,
  searchUser,
  sendFriendRequest,
  acceptFriendRequest,
  getAllNotification,getMyAllFriends};