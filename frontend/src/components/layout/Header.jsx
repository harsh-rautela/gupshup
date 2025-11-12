import React, { Suspense, useState,lazy } from 'react'
import {useNavigate} from "react-router-dom"
import {AppBar, Backdrop, Badge, Box, dividerClasses, IconButton, Toolbar, Tooltip, Typography} from "@mui/material"
import { orange } from '../../constants/color'
import axios from 'axios'
import { server } from '../../constants/config'
import {Menu as MenuIcon, Search as SearchIcon,Add as AddIcon,Group as GroupIcon,Logout as LogoutIcon,Notifications as NotifyIcon} from "@mui/icons-material"
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { userNotExists } from '../../redux/reducers/auth'
import { setIsMobileMenu,setIsSearch ,setIsNotification, setIsNewGroup} from '../../redux/reducers/misc'
import { resetNotificationCount } from '../../redux/reducers/chat'
const Search = lazy(() =>  import("../specific/Search"))
const Notifications = lazy(()=>import("../specific/Notifications"))
const NewGroup = lazy(()=> import("../specific/NewGroup"))
const Header = () => {
  
  const dispatch = useDispatch();
  const {isSearch,isNotification,isNewGroup} = useSelector((state)=>state.misc);
    const {notificationCount} = useSelector((state)=>state.chat);


  const navigate = useNavigate()
  const handleMobile  = ()=> dispatch(setIsMobileMenu(true))
  const openSearchDialog = ( )=>{
   dispatch(setIsSearch(true));
  }
  const openNewGroup =()=>{
dispatch(setIsNewGroup(true))
  }
  const navigateToGroup = ()=>{
    navigate("/groups")
  }
  const handleLogout = async ()=>{
   try{
  const {data } =  await axios.get(`${server}/api/v1/user/logout`,{withCredentials:true});
    dispatch(userNotExists());
  toast.success(data.message)
   } catch(error){
      toast.error(error?.resonse?.data?.message || "something went wrong")
   }

  }
  const openNotification =()=> {
   dispatch(setIsNotification(true));
   dispatch(resetNotificationCount())
  
  }
  return (
    <>
      <Box sx={{
        flexGrow:1
      }} height={"4rem"}>
        <AppBar position='static' sx={{
          bgcolor:orange,

        }}>
          <Toolbar>
            <Typography  variant='h6' sx={
              {
                display:{xs:"none",sm:"block"},
              }
            }>
            Gupshup
            </Typography>
            <Box sx={
              {
                display:{xs:"block",sm:"none"},
              }
            }>
              <IconButton color='inherit' onClick={handleMobile} >
                
                 <MenuIcon>

                 </MenuIcon>
              </IconButton>

            </Box>
            <Box sx={{
              flexGrow:1
            }}>
            </Box>
            <Box>
            <IconBtn title={"Search"} icon={<SearchIcon></SearchIcon>} handler={openSearchDialog}></IconBtn>
            <IconBtn title={"New Group"} icon={<AddIcon></AddIcon>} handler={openNewGroup}></IconBtn>
            <IconBtn title={"Manage Groups"} icon={<GroupIcon></GroupIcon>} handler={navigateToGroup}></IconBtn>
            <IconBtn title={"Notifiactions"} icon={<NotifyIcon></NotifyIcon>} handler={openNotification} value={notificationCount}></IconBtn>
            <IconBtn title={"Logout"} icon={<LogoutIcon></LogoutIcon>} handler={handleLogout}></IconBtn>
            </Box>
          </Toolbar>

        </AppBar>

      </Box>
      {
        isSearch && (
          <Suspense fallback={<Backdrop open></Backdrop>}>
            <Search></Search>
          </Suspense>
        )
      }
      {
        isNotification && (
          <Suspense fallback={<Backdrop open></Backdrop>}>
            <Notifications></Notifications>
          </Suspense>
        )
      }
      {
        isNewGroup && (
          <Suspense fallback={<Backdrop open></Backdrop>}>
            <NewGroup></NewGroup>
          </Suspense>
        )
      }

    </>
  )
}
function IconBtn ({title,icon,handler,value}){
  return (
    <Tooltip title={title}>
      <IconButton onClick={handler} size='large' color='inherit'>
        {
          value ? <Badge badgeContent={value} color='error'>{icon}</Badge> : icon
        }
        
        
      </IconButton>
    </Tooltip>
  )

}

export default Header