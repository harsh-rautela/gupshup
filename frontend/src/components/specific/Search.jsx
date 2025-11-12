import React, { useEffect, useState } from 'react'
import { Dialog, DialogTitle, InputAdornment, List, ListItem, ListItemText, Stack, TextField } from "@mui/material"
import { useInputValidation } from "6pp"
import { Search as SearchIcon } from "@mui/icons-material"
import Useritem from '../shared/Useritem'
import { sampleUsers } from '../../constants/sampleData'
import { useDispatch, useSelector } from 'react-redux'
import { setIsSearch } from '../../redux/reducers/misc'
import { useLazySearchUserQuery, useSendFriendRequestMutation } from '../../redux/api/api'
import toast from 'react-hot-toast'
import { useAsyncMutation } from '../../hooks/hook'
const Search = () => {
  const search = useInputValidation("");
  const dispatch = useDispatch();
  // let isLoadingSendFriendRequest = false;
  const [users,setUsers] = useState([])
  
  const {isSearch} = useSelector((state)=>state.misc);
  const [searchUser] =useLazySearchUserQuery()
  // const [sendFriendRequest] = useSendFriendRequestMutation();
  const [sendFriendRequest,isLoadingSendFriendRequest,data] = useAsyncMutation(useSendFriendRequestMutation)
  const addFriendhandler = async (id)=>{
   await sendFriendRequest("Sending friend request",{userId:id})
  }
  useEffect(()=>{
    const timeOutId = setTimeout(() => {
      searchUser(search.value).then(({data})=>{
      setUsers(data?.users);
      }).catch((error)=>{console.log(error)})

      
    }, 1000);
    return ()=>{
      clearTimeout(timeOutId);
    }

  },[search.value])
  return (
    <Dialog open={isSearch} onClose={()=>dispatch(setIsSearch(false))}>
      <Stack padding={"2rem"} direction={"column"} width={"25rem"}>
        <DialogTitle textAlign={"center"}>Find People</DialogTitle>
        <TextField
          label="Search"
          value={search.value}
          onChange={search.changeHandler}
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <List>
          {
            users?.map((user,index)=>(
             <Useritem user={user} key={index} handler={addFriendhandler} handlerIsLoading={isLoadingSendFriendRequest} >

             </Useritem>
            ))
          }

        </List>

      </Stack>
    </Dialog>
  );
};

export default Search;
