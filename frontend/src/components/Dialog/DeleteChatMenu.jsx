import { Menu, Stack, Typography } from '@mui/material'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { setIsDeleteMenu } from '../../redux/reducers/misc'
import {ExitToApp as ExitToAppIcon, Delete as DeleteIcon} from "@mui/icons-material"
import { useNavigate } from 'react-router-dom'
import { useAsyncMutation } from '../../hooks/hook'
import { useDeleteChatMutation, useLeaveGroupMutation } from '../../redux/api/api'
const DeleteChatMenu = ({dispatch,deleteOptionAnchor}) => {
    const navigate = useNavigate()
    const {isDeleteMenu,selectedDeleteChat} = useSelector((state)=>state.misc)
    const [deleteChat,_,data] = useAsyncMutation(useDeleteChatMutation)
     const [leaveGroup,__,leaveGroupData] = useAsyncMutation(useLeaveGroupMutation)
    const closeHandler =()=>{
        dispatch(setIsDeleteMenu(false))
        deleteOptionAnchor=null;

    }
    const leaveGroupHandler = ()=>{
        closeHandler();
        leaveGroup("leaving group...",selectedDeleteChat.chatId);
    }
    const deleteChatHandler = ()=>{
        closeHandler();
        deleteChat("Deleting chat..",selectedDeleteChat.chatId);

    }
   useEffect(()=>{
     if(data || leaveGroupData){
        navigate("/")
     }
   },[data,leaveGroupData])
  return (
    <Menu open={isDeleteMenu} onClose={closeHandler}
     anchorEl={deleteOptionAnchor} anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
     }} transformOrigin={{
        vertical: "center",
        horizontal: "center"
     }}>
        <Stack
        sx={{
            width: "10rem",
            padding: "0.5rem",
            cursor: "pointer",
        }}
        direction={"row"}
        alignItems={"center"}
        spacing={"0.5rem"}
        color={"black"}
    
        onClick={ selectedDeleteChat.groupChat? leaveGroupHandler : deleteChatHandler }
        >
       {
        selectedDeleteChat.groupChat ? (<><ExitToAppIcon/> <Typography>Leave Group</Typography></>) :
         (<><DeleteIcon/><Typography>Delete Chat</Typography></>)
       }

        </Stack>

    </Menu>
  )
}

export default DeleteChatMenu