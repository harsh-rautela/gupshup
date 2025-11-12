import React, { useCallback, useEffect, useState } from 'react'
import AppLayout from '../components/layout/AppLayout'
import {useRef} from "react"
import { IconButton, Skeleton, Stack } from '@mui/material'
import { grayColor } from '../constants/color'
import {AttachFile as AttachIcon, Send as SendIcon} from "@mui/icons-material"
import { InputBox } from '../components/styles/StyleComponent'
import { orange } from '@mui/material/colors'
import FileMenu from '../components/Dialog/FileMenu'
import {useInfiniteScrollTop} from "6pp"
import MessageComponent from '../components/shared/MessageComponent'
import { getSocket } from '../utils/socket'
import { ALERT, CHAT_JOIN, CHAT_LEFT, NEW_MESSAGE, NEW_MESSAGE_EMIT,START_TYPING,STOP_TYPING } from '../constants/events'
import { useChatDetailsQuery, useGetMessagesQuery } from '../redux/api/api'
import { useErrors, useSocketsEvents } from '../hooks/hook'
import { useDispatch } from 'react-redux'
import { setIsFileMenu } from '../redux/reducers/misc'
import { removeNewMessagesAlert } from '../redux/reducers/chat'
import { TypingLoader } from '../components/layout/Loaders'
import { useNavigate } from 'react-router-dom'
const Chat = ({chatId,user}) => {
  const containerRef = useRef(null);
  const navigate = useNavigate()
  const bottomRef = useRef(null);
  const [iamTyping,setIamTyping] = useState(false);
  const [userTyping ,setUserTyping] = useState();
  const typingTimeout = useRef(null);
  const socket = getSocket();
  const dispatch = useDispatch()
  const [message,setMessage] = useState("");
  const [messages,setMessages] = useState([]);
  const [page,setPage] = useState(1);
  const [fileMenuAnchor,setFileMenuAnchor] = useState(null)
  const oldMessagesChunk = useGetMessagesQuery({chatId,page})
  
  useEffect(()=>{
   if(bottomRef.current) bottomRef.current.scrollIntoView({behaviour: "smooth"})
  },[messages])
   const startTypingListner = useCallback((data)=>{
    if(data.chatId !== chatId) return;
    setUserTyping(true);
   },[chatId])
     const stopTypingListner = useCallback((data)=>{
      if(data.chatId !== chatId) return;
      setUserTyping(false);
   },[chatId])
    const alertListner = useCallback((data)=>{
      if(data.chatId !== chatId) return;
       const messageForAlert = {
        content:data.message,
        sender:{
          _id: "nvnbvcbvtftt",
          name: "Admin",
        },
        chat: chatId,
        createdAt: new Date().toISOString()
       };
     setMessages((prev)=> [...prev,messageForAlert])
    },[chatId])
  const helper = useCallback((data)=>{
   console.log("this is emitted",data);
   if(data.chatId !==chatId) return;
    setMessages(prev=>[...prev,data.message])},[chatId])
     const eventHandlers = {[NEW_MESSAGE_EMIT]:helper,
      [START_TYPING]:startTypingListner,
      [STOP_TYPING]:stopTypingListner,
       [ALERT]:alertListner};
  useSocketsEvents(socket,eventHandlers)
const chatDetails =  useChatDetailsQuery({chatId,skip:!chatId})
 const members = chatDetails?.data?.chat?.members;
 const errors = [{isError:chatDetails.isError,error:chatDetails.error},
  {isError:oldMessagesChunk.isError,error:oldMessagesChunk.error}]
  useErrors(errors);
   console.log(messages)
  const submitHandler = (e)=>{
  e.preventDefault();
  console.log("before emit")
  if(!message.trim()) return;
  if (!socket.connected) {
    console.warn("Socket not connected yet. Delaying emit...");
    return;
  }
  console.log("Inside handler")
   socket.emit(NEW_MESSAGE,{chatId,members,message});
  setMessage("");
}

  const {data:oldMessages,setData:setOldMessages}= useInfiniteScrollTop(containerRef,oldMessagesChunk?.data?.totalPages,page,setPage,oldMessagesChunk?.data?.messages)
 const allMessages = [...oldMessages,...messages]
 const handleFileOpen = (e)=>{
   dispatch(setIsFileMenu(true));
   setFileMenuAnchor(e.currentTarget)

 }
 const messageChangeHandler = (e)=>{
   setMessage(e.target.value);
   if(!iamTyping){
      socket.emit(START_TYPING,{members,chatId});
      setIamTyping(true)
   }
    if(typingTimeout.current) clearTimeout(typingTimeout.current)
    typingTimeout.current=  setTimeout(()=>{
    socket.emit(STOP_TYPING,{members,chatId})
    setIamTyping(false)},[2000])

 }
 useEffect(()=>{
  if(chatDetails.isError){
    return navigate("/");
  }
 },[chatDetails.isError])
 useEffect(()=>{
    socket.emit(CHAT_JOIN,{userId:user._id,members})



    dispatch(removeNewMessagesAlert(chatId));
    return ()=>{
     setMessages([]);
    setMessage("");
    setPage(1);
    setOldMessages([]);
    socket.emit(CHAT_LEFT,{userId:user._id,members});
    }
  },[chatId])
  return chatDetails.isLoading ? (<Skeleton></Skeleton>):(
    <>
      <Stack ref={containerRef}
      boxSizing={"border-box"}
      padding={"1rem"}
      spacing={"1rem"}
      bgcolor={grayColor}
      height={"80vh"}
      sx={{
        overflowX: "hidden",
        overflowY:"auto"
      }}>
      {/* messages */}
      {
        allMessages.map((value)=>
        <MessageComponent message={value} user={user} key={value._id}></MessageComponent>)
      }
      {userTyping && <TypingLoader></TypingLoader>}
      <div ref={bottomRef}/>

    </Stack>
    <form style={{
      height: "10%",

    }}>
      <Stack direction={"row"}
       height={"100%"}
      padding={"1rem"}
      
      position={"relative"}>
        <IconButton sx={
          {
            position: "absolute",
            left: "1.5rem",
            rotate: "30deg"

          }
        } onClick={handleFileOpen}>
          <AttachIcon></AttachIcon>
        </IconButton> 
        <InputBox placeholder='Type Message Here...'
         value={message} onChange={messageChangeHandler}></InputBox>
        <IconButton type='submit' sx={{
          rotate: "-30deg",
          bgcolor: "#ea7070",
          color: "white",
          marginLeft: "1rem",
          padding: "0.5rem",
          "&:hover":{
            bgcolor: "error.dark"
          }
        }} onClick={submitHandler}>
          <SendIcon></SendIcon>
        </IconButton>
      </Stack>

    </form>
    <FileMenu anchorEl={fileMenuAnchor} chatId={chatId}></FileMenu>
    </>
  )
}

export default AppLayout(Chat)