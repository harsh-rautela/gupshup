import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import {v2 as cloudinary} from "cloudinary"
import {v4 as uuid} from "uuid"
import { getBase64, getSockets } from "../lib/helper.js";
import { ErrorHandler } from "./utility.js";
dotenv.config();
const cookieOptions={
    maxAge: 15*24*60*60*1000,
    sameSite: "none",
    httpOnly: true,
    secure: true,
  }
const sendToken = (res,user,code,message) => {
    const token = jwt.sign({_id:user._id},process.env.JWT_SECRET);
    user.password = undefined;
  return res.status(code).cookie("token",token,cookieOptions).json({
    success: true,
    message,
    user,
  });
}
const emitEvent = (req,event,users,data)=>{
  const io = req.app.get("io");
  const userSocket = getSockets(users);
  
   userSocket.forEach(socketId => {
  io.to(socketId).emit(event,data)});
}
const deleteFilesFromCloudinary = async (public_id)=>{

}
const uploadFilesToCloudinary = async (files=[])=>{
  console.log("I am here")
  const uploadPromises = files.map((file)=>{
  return new Promise((resolve,reject)=>{
    cloudinary.uploader.upload(getBase64(file),{
      resource_type: "auto",
      public_id: uuid()
    },(error,result)=>{
      if(error) return reject(error)
        resolve(result)
    })
  })
 });
 try{
 const results = await Promise.all(uploadPromises);
 console.log("uploaded")
 const formattedResult = results.map((result)=>(
  {
    public_id:result.public_id,
    url: result.secure_url ,
  }
 ))
 console.log("I am here")
 return formattedResult;
 } catch(error){
    throw new Error("Error in uploading files to cloudinary");
 }
}

export {sendToken,cookieOptions,emitEvent,deleteFilesFromCloudinary,uploadFilesToCloudinary}