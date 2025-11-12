import React, { useState ,useEffect} from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Table from '../../components/shared/Table'
import { Avatar, Skeleton } from '@mui/material';
import {toast} from "react-hot-toast"
import axios from 'axios';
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
  width: 150,
},{
  field: "username",
  headerName: "Username",
  headerClassName: "table-header",
  width: 200,
},{
  field: "friends",
  headerName: "Friends",
  headerClassName: "table-header",
  width: 150,
},{
  field: "groups",
  headerName: "Groups",
  headerClassName: "table-header",
  width: 250,
}];
const UserManagement = () => {
  const [rows,setRows] = useState([]);
  const [loading,setLoading] = useState(false)
  
    // console.log(error)
    useEffect(()=>{
     const fetchData = async ()=>{
      setLoading(true)
    try{
      const res = await axios.get("http://localhost:3000/admin/users",{withCredentials:true})
         
        setRows(res.data.users.map((i)=>({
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
      {  loading ? (<Skeleton></Skeleton>): <Table heading={"All Users"} columns={columns} rows={rows} ></Table>}
    </AdminLayout>
  )
}

export default UserManagement