import React from 'react'
import ChatItem from '../shared/ChatItem'
import { Stack } from '@mui/material'
const ChatList = ({w="100%",chats=[],chatId,onlineUsers=[],newMessagesAlert,handleDeleteChat}) => {
  return (
    <Stack width={w} direction={"column"} overflow={"auto"} height={"100%"}>
        {
         chats?.map((data,index)=>{
            
            const {avatar,name,_id,groupChat,members} = data;
            
            const newMessageAlert = newMessagesAlert.find((alert)=>alert.chatId === _id)
    
             const isOnline = members?.some((member)=>onlineUsers.includes(member._id));
            
            
            
            return <ChatItem key={index} newMessageAlert={newMessageAlert} isOnline={isOnline} avatar={avatar} name={name} 
            _id={_id} groupChat={groupChat} members={members}  sameSender={chatId === _id} handleDeleteChat={handleDeleteChat}></ChatItem>
         })
        }

    </Stack>
  )
}

export default ChatList