import { Dialog, DialogTitle ,Stack, Typography,Button, Skeleton} from '@mui/material'
import React ,{useState}from 'react'
import {sampleUsers} from "../../constants/sampleData"
import UserItem from "../shared/Useritem"
import {useAsyncMutation, useErrors} from "../../hooks/hook"
import { useDispatch, useSelector } from 'react-redux'
import { setIsAddMember } from '../../redux/reducers/misc'
import { useAddGroupMemberMutation, useAvailableFriendsQuery } from '../../redux/api/api'
const AddMemberDialog = ({chatId}) => {
   const {isAddMember} = useSelector((state)=>state.misc);
   const dispatch = useDispatch()
    const [members,setMembers]= useState(sampleUsers);
    const [selected,setSelectedMembers]= useState([]);
    const {isLoading,data,isError,error} = useAvailableFriendsQuery(chatId);
    const [addMembers,isLoadingAddMember] = useAsyncMutation(useAddGroupMemberMutation)
    
      const selectMemberHandler = (id)=>{
        setSelectedMembers(prev => prev.includes(id)? prev.filter(i=> i !== id):[...prev,id]);
    
      }
   
    const addMemberSubmitHandler = ()=>{
        addMembers("Adding members...",{members:selected, chatId})
        closeHandler();
    }
    const closeHandler = ()=>{
        setSelectedMembers([]);
        setMembers([]);
        dispatch(setIsAddMember(false));
    }
    useErrors([{isError,error}])
  return (
    <Dialog open={isAddMember} onClose={closeHandler}>
      <Stack p={"2rem"} width={"20rem"} spacing={"2rem"} >
        <DialogTitle textAlign={"center"}>Add Member</DialogTitle>
        <Stack spacing={"1rem"} >
            { isLoading? (<Skeleton></Skeleton>) :
              data?.friends.length > 0 ?  data?.friends.map((user)=><UserItem key={user._id} user={user} handler={selectMemberHandler} isAdded={selected.includes(user._id)}></UserItem>)
             : <Typography textAlign={"center"} >No Friends</Typography>}

        </Stack>
        <Stack direction={"row"} alignItems={"center"} justifyContent={"space-evenly"}>
            <Button color='error' onClick={closeHandler}>Cancel</Button>
            <Button  variant='contained' disabled={isLoadingAddMember} onClick={addMemberSubmitHandler}>Submit</Button>
            
        </Stack>

      </Stack>
      

    </Dialog>
  )
}

export default AddMemberDialog