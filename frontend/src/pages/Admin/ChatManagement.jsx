import React, { useState,useEffect } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Table from '../../components/shared/Table'
import { Avatar, Skeleton, Stack } from '@mui/material';
import AvatarCard from "../../components/shared/AvatarCard"
import axios from 'axios';
import {toast} from "react-hot-toast"
const columns= [{
  field: "id",
  headerName: "ID",
  headerClassName: "table-header",
  width: 100
},{
  field: "avatar",
  headerName: "Avatar",
  headerClassName: "table-header",
  width: 150,
  renderCell: (params)=><Avatar alt={params.row.name} src={params.row.avatar}></Avatar>
},{
  field: "name",
  headerName: "Name",
  headerClassName: "table-header",
  width: 300,
},{
  field: "totalMembers",
  headerName: "TotalMembers",
  headerClassName: "table-header",
  width: 200,
},{
  field: "members",
  headerName: "Members",
  headerClassName: "table-header",
  width: 150,
  renderCell: (params)=> (<AvatarCard max={100} avatar={params.row.members}></AvatarCard>)
},{
  field: "totalMessages",
  headerName: "Total Messages",
  headerClassName: "table-header",
  width: 250,
},{
  field: "creator",
  headerName: "Created By",
  headerClassName: "table-header",
  width: 250,
  renderCell: (params)=>(
    <Stack direction={"row"} alignItems={"center"} spacing={"1rem"}>
      <Avatar alt={params.row.creator.name} src={params.row.creator.avatar}>
       <span>{params.row.creator.name}</span> 

      </Avatar>
    </Stack>
  )
}];
const ChatManagement = () => {
  const [rows,setRows] = useState([]);
  const [loading,setLoading] = useState(false)
  
    // console.log(error)
    useEffect(()=>{
     const fetchData = async ()=>{
      setLoading(true)
    try{
      const res = await axios.get("http://localhost:3000/admin/chats",{withCredentials:true})
         console.log(res.data.chats);
        setRows(res.data.chats.map((i)=>({
          ...i,
          id: i._id,
        })));
    } catch(error){
       toast.error(error.message);
    }
    setLoading(false);
     }
     fetchData();
    },[])
  return (
    <AdminLayout>
        {loading ? (<Skeleton></Skeleton>): <Table heading={"All Chats"} columns={columns} rows={rows} ></Table>}
    </AdminLayout>
  )
}


export default ChatManagement