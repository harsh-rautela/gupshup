import express from "express"
import dotenv from "dotenv"
import {errorMiddleWare} from "./middlewares/error.js"
import cookieParser from "cookie-parser"
import {connectDb} from "./utils/database.js"
import adminRoute from "./routes/admin.js"
import userRoute from "./routes/User.js"
import chatRoute from "./routes/chat.js"
import { Server } from "socket.io"
import {createServer} from "http"
import cors from "cors"
import {CHAT_JOIN, CHAT_LEFT, NEW_MESSAGE, NEW_MESSAGE_ALERT, NEW_MESSAGE_EMIT,ONLINE_USERS,START_TYPING,STOP_TYPING} from "./constants/events.js"
import{v4 as uuid}  from "uuid"
import { getSockets } from "./lib/helper.js"
import { Message } from "./models/Message.js"
import {v2 as cloudinary} from "cloudinary"
import { socketAuthenticator } from "./middlewares/auth.js"
dotenv.config();
const app = express();
const server = createServer(app)
const io = new Server(server,{
    cors:{
        origin:["http://localhost:5173","http://localhost:4173"],
        credentials:true,
        methods: ["GET", "POST","PUT"]
     }
});
app.set("io",io)
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:["http://localhost:5173","http://localhost:4173"],
    credentials:true,
    transports: ["websocket"],
    

}))
connectDb(process.env.MONGODB_URL);
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})
 const adminSecretKey = process.env.ADMIN_SECRET_KEY || "hgggfdgfxdxdfzsz";
 const envMode = process.env.NODE_ENV.trim() || "PRODUCTION"
 const userSocketIds = new Map();
 const onlineusers = new Set();
app.use("/api/v1/user",userRoute);
app.use("/api/v1/chat",chatRoute);
app.use("/admin",adminRoute)

io.use((socket,next)=>{

  cookieParser()(socket.request,
    socket.request.res,
    async (err)=>{
   await socketAuthenticator(err,socket,next);
  })
    
})
io.on("connection",(socket)=>{

    const user = socket.user;
    console.log(user)
    userSocketIds.set(user._id.toString(),socket.id);
    socket.on(NEW_MESSAGE, async ({ chatId, members, message }) => {
  // Always update sender's socket
  userSocketIds.set(user._id.toString(), socket.id);

  const messForRealTime = {
    content: message,
    _id: uuid(),
    sender: {
      _id: user._id,
      name: user.name,
    },
    chat: chatId,
    createdAt: new Date().toISOString(),
  };

  const messageForDb = {
    content: message,
    sender: user._id,
    chat: chatId,
  };

  const memberSockets = getSockets(members); // includes sender now

  memberSockets.forEach(socketId => {
    io.to(socketId).emit(NEW_MESSAGE_EMIT, {
      chatId,
      message: messForRealTime,
    });
   io.to(socketId).emit(NEW_MESSAGE_ALERT, {
      chatId,
    });
  });

  try {
    const savedMessage = await Message.create(messageForDb);
    console.log(savedMessage);
  } catch (error) {
    console.error(error);
  }
});
   socket.on(START_TYPING,({members,chatId})=>{
     
    const membersSocket = getSockets(members);
     io.to(membersSocket).emit(START_TYPING,{chatId})
   })
   socket.on(STOP_TYPING,({members,chatId})=>{
     
    const membersSocket = getSockets(members);
     io.to(membersSocket).emit(STOP_TYPING,{chatId})
   });
   socket.on(CHAT_JOIN,({userId,members})=>{
       onlineusers.add(userId.toString());
       const membersSockets  = getSockets(members);
    io.to(membersSockets).emit(ONLINE_USERS,Array.from(onlineusers))

   })
   socket.on(CHAT_LEFT,({userId,members})=>{
    onlineusers.delete(userId.toString());
    const membersSockets  = getSockets(members);
    io.to(membersSockets).emit(ONLINE_USERS,Array.from(onlineusers))

   })
    socket.on("disconnect",()=>{
        console.log(` ${socket.id}`);
        userSocketIds.delete(user._id.toString());
        onlineusers.delete(user._id.toString());
        socket.broadcast.emit(ONLINE_USERS,Array.from(onlineusers));
    })
})
app.use(errorMiddleWare)

app.get("/",(req,res)=>{
    res.send("Hello  world ")
})

server.listen(process.env.PORT,()=>{
    console.log(`Server is running  on port 3000 in  ${envMode} Mode`)
})
export {adminSecretKey,envMode,userSocketIds}
