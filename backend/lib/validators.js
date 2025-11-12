import {body, validationResult,param, query} from "express-validator"
import { ErrorHandler } from "../utils/utility.js"
const validateHandler = (req,res,next)=>{
    const errors = validationResult(req);
     if (errors.isEmpty()) {
    return next();
  }

  const errorMessage = errors.array().map((error) => error.msg).join(', ');

  console.log("Validation errors found");

  next(new ErrorHandler(errorMessage, 400));
}
const registerValidator = ()=>[
 body("name","please enter name").notEmpty(),
 body("username","please enter name").notEmpty(),
 body("bio","please enter bio").notEmpty(),
 body("password","please enter password").notEmpty(),
]
const loginValidator = ()=>[
 body("username","please enter name").notEmpty(),
 body("password","please enter password").notEmpty()
]
const newGroupValidator = ()=>[
 body("name","please enter name").notEmpty(),
 body("members").notEmpty().withMessage("please enter members").isArray({min:2,max:100}).withMessage("Members must be 2-100 ")
]
const addmemberValidator = ()=>[
 body("chatId","please enter chatId").notEmpty(),
 body("members").notEmpty().withMessage("please enter members").isArray({min:1,max:97}).withMessage("Members must be 1-97 ")
]
const removememberValidator = ()=>[
 body("chatId","please enter chatId").notEmpty(),
 body("userId","please enter user id ").notEmpty()
]

const sendAttachmentsValidator = ()=>[
 body("chatId"," please enter chatId").notEmpty()
]
const chatIdValidator = ()=>[
 param("id","please enter chatId").notEmpty(),
]
const renameValidator = ()=>[
 param("id","please enter chat Id").notEmpty(),
 body("name","please enter a name").notEmpty(),
]
const requestValidator = ()=>[
 body("userId","please enter userId").notEmpty(),
]
const acceptRequestValidator = ()=>[
 body("requestId","please enter RequestId").notEmpty(),
 body("accept").notEmpty().withMessage("please accept friend request")
 .isBoolean().withMessage("accept must be boolean")
]
const adminLoginValidator = ()=>[
    body("secretKey","Please Enter RequestId").notEmpty()
]
export {registerValidator,
        validateHandler,
        loginValidator,
        newGroupValidator,
        addmemberValidator,
        removememberValidator,
        sendAttachmentsValidator,
        chatIdValidator,
        renameValidator,
        requestValidator,
        acceptRequestValidator,
        adminLoginValidator}