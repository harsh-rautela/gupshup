import React, { useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Table from '../../components/shared/Table'
import { Avatar, Stack } from '@mui/material';
import { fileFormat } from '../../lib/features';
import RenderComponent from "../../components/shared/RenderComponent"
const columns= [{
  field: "id",
  headerName: "ID",
  headerClassName: "table-header",
  width: 100
},{
  field: "attachments",
  headerName: "Attachments",
  headerClassName: "table-header",
  width: 150,
  renderCell: (params)=>{
   const {atttachments}   = params.row;
   return atttachments.length>0? atttachments.map((i)=>{
    const url = i.url;
    const file = fileFormat(url);
    return <Box>
        <a href={url}  download={true} target='_blank'>{RenderComponent(file,url)}</a>
    </Box>
   }) :"No attachments"
   return  <Avatar alt={params.row.name} src={params.row.avatar}></Avatar>
  }
},{
  field: "content",
  headerName: "Content",
  headerClassName: "table-header",
  width: 400,
},{
  field: "sender",
  headerName: " send by",
  headerClassName: "table-header",
  width: 200,
  renderCell: (params)=>(<Stack>
    <Avatar alt={params.row.sender.name} src={params.row.sender.avatar}></Avatar>
    <span>{params.row.sender.name}</span>
  </Stack>)
},{
  field: "chat",
  headerName: "chat",
  headerClassName: "table-header",
  width: 220,
},{
  field: "groupChat",
  headerName: "Group Chat",
  headerClassName: "table-header",
  width: 100,
},{
  field: "createdAt",
  headerName: "Time",
  headerClassName: "table-header",
  width: 100,
}];
const MessageManagement = () => {
  const [rows,setRows] = useState([]);
  return (
    <AdminLayout>
        <Table heading={"All Chats"} columns={columns} rows={200} ></Table>
    </AdminLayout>
  )
}


export default MessageManagement