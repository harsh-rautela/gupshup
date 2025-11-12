import React, { useEffect, useState } from 'react'
import AdminLayout from "../../components/layout/AdminLayout"
import { AppBar, Box, Container, Paper, Skeleton, Stack, Typography } from '@mui/material'
import {AdminPanelSettings as AdminPanelSettingsIcon,Notifications as NotifyIcon,Group as GroupIcon,Person as PersonIcon, Message} from "@mui/icons-material"
import moment from "moment"
import {SearchField,ColorButton} from "../../components/styles/StyleComponent"
import {LineChart,DoughnutChart} from "../../components/specific/Charts"
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import {useFetchData} from "6pp"
import { server } from '../../constants/config'
import axios from 'axios'
import {toast} from "react-hot-toast"
const Dashboard = () => {
  const {isAdmin} = useSelector((state)=>state.auth);
  const [loading,setLoading] = useState(false)
  const [stats,setStats] = useState({})
  // console.log(error)
  useEffect(()=>{
   const fetchData = async ()=>{
    setLoading(true)
  try{
    const res = await axios.get("http://localhost:3000/admin/stats",{withCredentials:true})
       console.log(res.data.stats)
      setStats(res.data.stats);
  } catch(error){
     toast.error(error.message);
  }
  setLoading(false);
   }
   fetchData();
  },[])
  const Appbar = <Paper elevation={3} sx={{
    padding: "2rem",
    margin: "2rem 0",
    borderRadius: "1rem"
  }}>
    <Stack direction={"row"} alignItems={"center"} spacing={"1rem"}>
      <AdminPanelSettingsIcon  sx={{
        fontSize: "3rem"
      }}/>
      <SearchField></SearchField>
      <ColorButton>Search</ColorButton>
      <Box flexGrow={1}/>
      <Typography>
        {moment().format('MMMM DD YYYY, h:mm:ss a')}
      </Typography>
      <NotifyIcon></NotifyIcon>

    </Stack>

  </Paper>;
  const Widgets = <>
  <Stack direction={{xs: "column", sm: "row"}} justifyContent={"space-between"} alignItems={"center"} margin={"2rem 0"}>
      <Widget title={"Users"} value={stats?.usersCount} Icon={<PersonIcon></PersonIcon>}></Widget>
      <Widget title={"Chats"} value={stats?.totalChatsCount} Icon={<GroupIcon></GroupIcon>}></Widget>
      <Widget title={"Messages"} value={stats?.messagesCount} Icon={<Message></Message>}></Widget>
    </Stack></>
  return  loading? (<Skeleton></Skeleton>):(
    <AdminLayout>
     <Container component={"main"}>
      {Appbar}
      <Stack
      direction={"row"} spacing={"2rem"} flexWrap={"wrap"} justifyContent={"center"}>
        <Paper sx={{
          padding: "2rem 3.5rem",
          borderRadius: "1rem",
          width: "50%",
          maxWidth: "45rem",
        }}>
          <Typography >Last Messages</Typography>
          <LineChart value={stats?.messagesChart || []} />
        </Paper> 
        <Paper elevation={3}
        sx={{
          padding: "1rem",
          borderRadius: "1rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: {
            xs: "100%",
            sm: "50%",
          },
          position: "relative",
          maxWidth: "25rem"
        }}>
            <DoughnutChart labels={["singel chats","Group Chat"]} 
            value={[stats?.totalChatsCount-stats?.groupsCount || 0,stats?.groupsCount || 0]}></DoughnutChart>
            <Stack position={"absolute"}
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
            spacing={"0.5rem"}
            width={"100%"}
            height={"100%"}>
              <GroupIcon></GroupIcon>
              <Typography>Vs</Typography>
              <PersonIcon></PersonIcon>


            </Stack>
        </Paper>
        

      </Stack>
      {
        Widgets
      }
      


     </Container>
    </AdminLayout>
  )
}
const Widget = ({title,value,Icon})=><Paper sx={{
  padding: "2rem",
  margin: "2rem 0",
  borderRadius: "1rem",
  width: "20rem",
}}>
  <Stack alignItems={"center"} spacing={"1rem"}>
    <Typography 
    sx={{
      color: "rgba(0,0,0,0.7)",
      borderRadius: "50%",
      border: "5px solid rgba(0,0,0,0.9)",
      width: "5rem",
      height: "5rem",
      display: "flex",
      justifyContent: 'center',
      alignItems: "center",
    }}>{value}</Typography>
    <Stack direction={"row"} spacing={"1rem"} alignItems={"center"}>
      {Icon}
      <Typography>{title}</Typography>
    </Stack>


  </Stack>
</Paper>
export default Dashboard