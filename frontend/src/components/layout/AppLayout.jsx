import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Drawer, Skeleton } from '@mui/material';
import Header from './Header'; 
import ChatList from '../specific/Chatlist';
import { Samplechats } from '../../constants/sampleData';
import { useNavigate, useParams } from 'react-router-dom';
import Profile from '../specific/Profile';
import { useMyChatsQuery } from '../../redux/api/api';
import { useDispatch, useSelector } from 'react-redux';
import { setIsDeleteMenu, setIsMobileMenu, setSelectedDeleteChat } from '../../redux/reducers/misc';
import { useErrors } from '../../hooks/hook';
import { getSocket } from '../../utils/socket';
import { useSocketsEvents } from '../../hooks/hook';
import { NEW_MESSAGE_ALERT, NEW_REQUEST, ONLINE_USERS, REFRESH_CHAT } from '../../constants/events';
import { incrementNotifiaction, setNewMessagesAlert } from '../../redux/reducers/chat';
import { SaveOnLocalStorage } from '../../lib/features';
import DeleteChatMenu from '../Dialog/DeleteChatMenu';
const AppLayout = (WrappedComponent) => {
  
  // This is the component that will wrap the original one
  const LayoutWrapper = (props) => {
      const navigate = useNavigate();
      const [onlineUsers,setOnlineUsers] = useState([]);
      const params = useParams();
      const deleteMenuAnchor = useRef(null)
      const chatId = params.chatId;
      const dispatch = useDispatch();
      const {isMobileMenu} = useSelector((state)=>state.misc)
      const {newMessagesAlert} = useSelector((state)=>state.chat)
      const {user} = useSelector((state)=>state.auth)
      const socket = getSocket();
        const {isLoading,data,isError,error,refetch} = useMyChatsQuery("");

      const newMessageAlertHandler = useCallback((data)=>{
        if(data.chatId === chatId) return;
       dispatch(setNewMessagesAlert(data));
      },[dispatch,chatId]);
      const newRequestHandler = useCallback(()=>{
        dispatch(incrementNotifiaction())
      },[dispatch])
      const refetchListner = useCallback(()=>{
         refetch();
      navigate("/")
      },[navigate])
      const onlineListner =useCallback((data)=>{
        setOnlineUsers(data);
      },[])
      const eventHandlers = {[NEW_MESSAGE_ALERT]:newMessageAlertHandler,
        [NEW_REQUEST]:newRequestHandler,[REFRESH_CHAT]:refetchListner,
        [ONLINE_USERS]:onlineListner,
      };
       useSocketsEvents(socket,eventHandlers)
            useErrors([{isError,error}])
       useEffect(()=>{
         SaveOnLocalStorage({key:NEW_MESSAGE_ALERT,value: newMessagesAlert})
       },[newMessagesAlert])
       const handleDeleteChat =(e,chatId,groupChat)=>{
        deleteMenuAnchor.current = e.currentTarget;
        dispatch(setIsDeleteMenu(true));
        dispatch(setSelectedDeleteChat({chatId,groupChat}));
        console.log(_id)
      }
      const handleMobile = ()=>{
       dispatch(setIsMobileMenu(false))
      }
    return (
      <>
      <Header />
      <DeleteChatMenu dispatch={dispatch} deleteOptionAnchor={deleteMenuAnchor.current}/>
      {isLoading ? (<Skeleton></Skeleton>):(
        <Drawer open={isMobileMenu} onClose={handleMobile}>
              <ChatList chats={data?.chats} chatId={chatId}
              w='70vw'
              newMessagesAlert={newMessagesAlert} 
              handleDeleteChat={handleDeleteChat}
              onlineUsers={onlineUsers}
               >
            </ChatList>
         </Drawer>)}
      <Box
        display="grid"
        gridTemplateColumns="repeat(3, 1fr)"
        height="calc(100vh - 4rem)"
        
      >
        <Box sx={{  height: '100%' }}>
          {
            isLoading ? (<Skeleton></Skeleton>) :(
            <ChatList chats={data?.chats} chatId={chatId}
          newMessagesAlert={newMessagesAlert} 
          handleDeleteChat={handleDeleteChat}
          onlineUsers={onlineUsers}
          
         ></ChatList>)
          }
        </Box>

        <Box sx={{  height: '100%' }}>
          <WrappedComponent {...props}  chatId={chatId} user={user}/>
        </Box>

        <Box sx={{ bgcolor: 'black', height: '100%' }}>
          <Profile user={user}></Profile>
        </Box>
      </Box>
    </>
    )
  };
  
  return LayoutWrapper;
};

export default AppLayout;