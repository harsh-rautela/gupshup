import {envMode} from "../index.js"
const errorMiddleWare = (err,req,res,next)=>{
  if(err){
    console.log(err);
  }
  err.message ||= "INternal server Error"
  err.statusCode ||=500;
  if(err.code === 11000){
    err.message = "duplicate file"
    err.statusCode ||=400;
    }
   
    if(err.name === "CastError") {
      err.message = "Invalid format of path";
      err.statusCode = 400;
    }

  res.status(err.statusCode).json({
    success: false,
    message: envMode === "DEVELOPMENT"? err.message: err,
  })
}
const TryCatch = (passedFunc)=> async (req,res,next)=>{
    try {
        await passedFunc(req,res,next);

    } catch(error){
        next(error);
    }
}

export {errorMiddleWare,TryCatch}