import React, { useState } from 'react'
import {Link, Navigate, useLocation} from "react-router-dom"
import { Box, Drawer, Grid, IconButton, Stack, styled, Typography } from '@mui/material'
import {Menu as MenuIcon,Close as CloseIcon, Dashboard as DashboardIcon,
    ManageAccounts as ManageAccountIcon, Groups as GroupIcon,Message as MessageIcon,ExitToApp as ExitToAppIcon} from "@mui/icons-material"
import { useDispatch, useSelector } from 'react-redux';
import { adminLogout } from '../../redux/thunks/admin';
// import {adminTabs} from "../../constants/route"

const adminTabs = [
    {
        name: "dashboard",
        path: "/admin/dashboard",
        icon: <DashboardIcon/>,
    },
    {
        name: "user",
        path: "/admin/users",
        icon: <ManageAccountIcon/>,
    },
    {
        name: "Groups",
        path: "/admin/chats",
        icon: <GroupIcon/>,
    },
    {
        name: "Messages",
        path: "/admin/messages",
        icon: <MessageIcon/>,
    },
];

const LinkComponent = styled(Link)`
text-decoration: none;
border-radius: 2rem;
padding: 1rem 2rem;
color: black;
&:hover {
color: rgba(0,0,0,0.54)}`
const Sidebar = ({w="100%"})=>{
    const location = useLocation();
    const dispatch = useDispatch();
    const  logoutHandler = ()=>{
        dispatch(adminLogout());
    }
    return (
        <Stack width={w}
        direction={"column"}
        padding={"3rem"}
        spacing={"3rem"}>
            <Typography variant='h5' textTransform={"uppercase"}>
                Chattu

            </Typography>
        <Stack spacing={"1rem"}>


        </Stack>
        {
            adminTabs.map((tab)=>(
                <LinkComponent key={tab.path} to={tab.path}
                sx={ location.pathname === tab.path && {
                    bgcolor: "magenta",
                    color: "white",
                    ":hover":{
                        color: "burlywood"
                    }
                }
                    
                }>
                    <Stack direction={"row"} alignItems={"center"} spacing={"1rem"}>
                        {tab.icon}
                        <Typography fontSize={"1.2rem"}>{tab.name}</Typography>
                    </Stack>
                </LinkComponent>

            ))
        }
        <LinkComponent  
              onClick={logoutHandler} >
                    <Stack direction={"row"} alignItems={"center"} spacing={"1rem"}>
                        <ExitToAppIcon></ExitToAppIcon>
                        <Typography fontSize={"1.2rem"}>Logout</Typography>
                    </Stack>
                </LinkComponent>





        </Stack>
    )
}

const AdminLayout = ({children}) => {
    const {isAdmin} = useSelector((state)=>state.auth);
 const [isMobile,setIsMobile]= useState(false);
  const handleMobile = ()=> setIsMobile(prev=>!prev)
  const handleClose = ()=> setIsMobile(false)
  if(!isAdmin) return <Navigate to={"/admin"}></Navigate>
  
    return (
    <Grid container minHeight={"100vh"} width={"100vw"}>
        <Grid
        width={"30%"}
        sx={{
            display: {
                xs: "none",
                md: "block"
            }
        }}>
            <Sidebar></Sidebar>

        </Grid>
        <Box sx={{
            display: {
                xs: "block",
                md: "none"
            },
            position: "fixed",
            right: "1rem",
            top: "1rem"
        }}>
            <IconButton onClick={handleMobile}>
                {
                    isMobile ? <CloseIcon></CloseIcon>:<MenuIcon></MenuIcon>
                }
            </IconButton>
            
        </Box>
        <Grid
         width={"70%"}
        sx={{
            bgcolor: "#aef9f9"
        }}>
            {children}

        </Grid>
        <Drawer open={isMobile} onClick={handleClose}>
            <Sidebar w={"50vw"}>


            </Sidebar>

        </Drawer>


    </Grid>
  )

  
  
}

export default AdminLayout