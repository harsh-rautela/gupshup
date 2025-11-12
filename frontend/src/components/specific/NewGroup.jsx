import React, { useState } from 'react'
import {Dialog,Stack,DialogTitle, Typography, TextField, Button, Skeleton} from "@mui/material"
import {sampleUsers } from "../../constants/sampleData"
import UserItem from '../shared/Useritem'
import { useInputValidation } from '6pp'
import { useAvailableFriendsQuery, useNewGroupMutation } from '../../redux/api/api'
import { useAsyncMutation, useErrors } from '../../hooks/hook'
import { useDispatch, useSelector } from 'react-redux'
import { setIsNewGroup } from '../../redux/reducers/misc'
import {toast} from "react-hot-toast"
const NewGroup = () => {
  const groupName = useInputValidation("");
  const dispatch = useDispatch(); 
   const {isNewGroup} = useSelector((state)=>state.misc)
  const {isError,isLoading,data,error} = useAvailableFriendsQuery()
  console.log(data)
  const [members,setMembers]= useState(sampleUsers);
  const [selected,setSelectedMembers]= useState([]);
  const [createNewGroup,newGroupLoading] = useAsyncMutation(useNewGroupMutation)
  const errors = [{isError,error}]
  useErrors(errors)
  const selectMemberHandler = (id)=>{

    setSelectedMembers(prev => prev.includes(id)? prev.filter(i=> i !== id):[...prev,id]);
    
  }
  const submitHandler = (e)=>{
  if(!groupName.value) return toast.error("Group name is required");
  if(selected.length<2) return toast.error("Please Select atleast three member")
  //  creating group
  createNewGroup("Creating New Group..",{name: groupName.value, members: selected});
   closehandler();
  }
  const closehandler = ()=>{
  dispatch(setIsNewGroup(false))
  }
  return (
    <Dialog open={isNewGroup} onClose={closehandler}>
      <Stack padding={{xs: "1rem",sm: "3rem"}} width={"25rem"} spacing={"2rem"}> 
        <DialogTitle textAlign={"center"} variant='h4'>New Group</DialogTitle>
        <TextField   label="Group Name"  value={groupName.value} onChange={groupName.changeHandler}></TextField>
        <Typography variant='body1'>Members</Typography>
            <Stack>
               {
                   isLoading ? (<Skeleton></Skeleton>)   :    data?.friends.map((user,index)=>(
                           <UserItem user={user} 
                           key={index} 
                           handler={selectMemberHandler} 
                           isAdded={selected.includes(user._id)}
                            >
              
                           </UserItem>
                          ))
              }
            </Stack>
            <Stack direction={"row"} justifyContent={"space-evenly"}>
              <Button variant='contained' color='error' size='large' onClick={closehandler}>Cancel</Button>
              <Button variant='contained' size='large' onClick={submitHandler} disabled={newGroupLoading}>Create</Button>

            </Stack>
      </Stack>
    </Dialog>
  )
}

export default NewGroup