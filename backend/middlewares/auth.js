import { TryCatch } from "./error.js";
import { ErrorHandler } from "../utils/utility.js";
import jwt from "jsonwebtoken"
import {adminSecretKey}  from "../index.js"
import dotenv from "dotenv"
import { User } from "../models/User.js";
const isAuthenticated =  TryCatch( async (req,res,next)=>{
    const token = req.cookies["token"];
    if(!token){
        return next( new ErrorHandler("Pease login to access this route",401) )
    }
    const decodedData = jwt.verify(token,process.env.JWT_SECRET);
    req.user = decodedData._id;
    next();
})
const isAdmin =  (req,res,next)=>{
    const token = req.cookies["admin-token"];
    if(!token){
        return next( new ErrorHandler("only admin can access this route",401) )
    }
    const secretKey = jwt.verify(token,process.env.JWT_SECRET);

    const isMatch = secretKey === adminSecretKey;
   if(!isMatch){
         return next(new ErrorHandler("Invalid  admin key",401) )
       }

    next();
}
const socketAuthenticator = async (err,socket,next)=>{
    try {
        if(err) return next(err);
        const authToken = socket.request.cookies["token"];
        if(!authToken) return next(new ErrorHandler("Please login to access this route",401))
        const decodeddata = jwt.verify(authToken,process.env.JWT_SECRET);
        const user =  await User.findById(decodeddata._id);
        if(!user) return next(new ErrorHandler("Please login to access this route",401))
        socket.user = user;
         next();
    } catch(error){
        return next(new ErrorHandler("Please login to access this route",401));
    }

}

export {isAuthenticated,isAdmin,socketAuthenticator}