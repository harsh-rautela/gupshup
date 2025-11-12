import React, { lazy, memo, useDebugValue, useEffect, useState } from 'react'
import {Backdrop, Box,Button,CircularProgress,Drawer,Grid, IconButton, Skeleton, Stack, TextField, Tooltip, Typography} from "@mui/material"
import {KeyboardBackspace, KeyboardBackspace as KeyBoardBackSpaceIcon,Menu as MenuIcon,Edit as EditIcon,Done as DoneIcon,Delete as DeleteIcon,Add as AddIcon} from "@mui/icons-material"
import {useNavigate,Link,useSearchParams} from "react-router-dom"
import {LinkStyle} from "../components/styles/StyleComponent"
import AvatarCard from "../components/shared/AvatarCard"
import {Samplechats, sampleUsers} from "../constants/sampleData"
import { Suspense } from 'react'
import UserItem from '../components/shared/Useritem'
import { useAddGroupMemberMutation, useChatDetailsQuery, useDeleteChatMutation, useMyGroupsQuery, useRemoveGRoupMemberMutation, useRenameGroupMutation } from '../redux/api/api'
import { useAsyncMutation, useErrors } from '../hooks/hook'
import { useDispatch, useSelector } from 'react-redux'
import { setIsAddMember } from '../redux/reducers/misc'
const ConfirmDeleteDialog = lazy(()=>import("../components/Dialog/ConfirmDeleteDialog"))
const AddMemberDialog = lazy(()=>import("../components/Dialog/AddMemberDialog"));
const Groups = () => {
  const chatId = useSearchParams()[0].get("group")
  const {isAddMember} = useSelector((state)=> state.misc)
  const dispatch = useDispatch()
  const [isMobileMenuOpen,setIsMobileMenuOpen] = useState(false);
  const [isEdit,setIsEdit] = useState(false);
  const [members,setMembers] = useState([])
  const [groupName,setGroupName] = useState("")
  const [groupNameUpdatedValue,setGroupNameUpdatedValue] = useState("")
  const [confirmDeleteDialog,setConfirmDeleteDialog] = useState(false);
  const [updateGroup,isLoadingGroupName] = useAsyncMutation(useRenameGroupMutation)
  const groupDetails = useChatDetailsQuery({chatId,populate: true},{skip: !chatId})
   const [removeMember,isLoadingRemoveMember] = useAsyncMutation(useRemoveGRoupMemberMutation)
   const [addMembers,isLoadingAddMember] = useAsyncMutation(useAddGroupMemberMutation)
  const [deleteChat,isLoadingDeleteMember] = useAsyncMutation(useDeleteChatMutation)
   const navigate = useNavigate();
  const myGroups = useMyGroupsQuery("")
  const errors = [{isError: myGroups.isError,
    error: myGroups.error
  },{isError: groupDetails.isError,
    error: groupDetails.error
  }]
  useErrors(errors)
  const navigateBack = ()=>{
    navigate("/");
  }
  const handleMobile = ()=>{
      setIsMobileMenuOpen(prev => !prev);
  }
  const handleMobileClose = ()=>{
    setIsMobileMenuOpen(false);
  }
 const deleteHandler = ()=>{
  deleteChat("Deleting Group... ",chatId)
 closeConfirmDeleteHandler();
 navigate("/groups")

 }
  const updateGroupNameHandler =()=> {
    setIsEdit(false);
    updateGroup("Updating Group Name",{
      chatId, name: groupNameUpdatedValue,
    });
  }
  const openConfirmDeleteHandler =()=>{
    setConfirmDeleteDialog(true);

  }
  const closeConfirmDeleteHandler =()=>{
    setConfirmDeleteDialog(false)
  }
  const openAddMemberHandler = ()=>{
    dispatch(setIsAddMember(true));

  }
  const removeMemberhandler = (userId)=>{
    removeMember("removing member...",{chatId, userId});

  }
   useEffect(()=>{
      if(chatId) {
        setGroupName(`Group Name ${chatId}`);
      setGroupNameUpdatedValue(`Group Name ${chatId}`);
      }
       return ()=>{
        setGroupName("");
        setGroupNameUpdatedValue("")
        setIsEdit(false);
       }
   },[chatId]);
   useEffect(()=>{
    if(groupDetails.data) {
      setGroupName(groupDetails.data.chat.name);
      setGroupNameUpdatedValue(groupDetails.data.chat.name)
      setMembers(groupDetails.data.chat.members)
    }
     return ()=>{
      setGroupName("");
      setGroupNameUpdatedValue("")
      setMembers([]);
     setIsEdit(false)
     }
   },[groupDetails.data])
  const IconBtns = <>
          <Box sx={{
            display: {
              xs: "block",
              sm: "none",
              position: "fixed",
              right: "1rem",
              top: "1rem",
            }
          }}>
              <IconButton onClick={handleMobile}>
            <MenuIcon>

            </MenuIcon>
          </IconButton>
          </Box>
          <Tooltip title={"back"}>
            <IconButton sx={{
              position: "absolute",
              top: "2rem",
              left: "2rem",
              bgcolor: "rgba(0,0,0,0.8)",
              color: "white",
              ":hover":{
                bgcolor: "rgba(0,0,0,0.7)"
              }
            }} onClick={navigateBack}>
              <KeyBoardBackSpaceIcon></KeyBoardBackSpaceIcon>
            </IconButton>
            </Tooltip>
      </>
    const GroupName = 
    
     <> <Stack direction={"row"} alignItems={"center"} justifyContent={"center"} spacing={"1rem"} padding={"3rem"}>
        {
          isEdit ? (
          <>
            <TextField value={groupNameUpdatedValue} onChange={(e)=>setGroupNameUpdatedValue(e.target.value)}></TextField>
            <IconButton onClick={updateGroupNameHandler} disabled={isLoadingGroupName}>
              <DoneIcon ></DoneIcon>

            </IconButton>

          </>) :(<>
          <Typography variant='h4' >{groupName}</Typography>
          <IconButton onClick={()=>setIsEdit(true)} disabled={isLoadingGroupName}>
            <EditIcon></EditIcon>
          </IconButton>
          </>)
        }

      </Stack>
      </>
    const ButtonGroup = <>
    <Stack direction={{
      sm: "row",
      xs: "column-reverse",
    }} spacing={"1rem"} padding={{xs: "0",sm: "1rem",md: "1rem 4rem"}}>
      <Button size='large' variant='contained' startIcon={<AddIcon></AddIcon>} onClick={openAddMemberHandler}>Add Member</Button>
      <Button  size='large' variant='contained' color='error' startIcon={<DeleteIcon></DeleteIcon>} onClick={openConfirmDeleteHandler}>Delete Group</Button>

    </Stack>
    </>
  return myGroups.isLoading ? (<Skeleton></Skeleton>): (
    <Grid container spacing={2} height={"100vh"}>
  <Grid size={{ sm: 4}} sx={{
    display: {
      xs: "none",
      sm: "block"
    },
  }} bgcolor={"bisque"}>
    <GroupList myGroups={myGroups?.data?.groups} chatId={chatId}></GroupList>
  </Grid>
  <Grid size={{ xs: 12, md: 8 }} sx={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    padding: "1rem 3rem"
    

  }}>
    { IconBtns}
    {groupName && 
    <>
       {GroupName}
       <Typography margin={"2rem"} alignSelf={"flex-start"} variant='body1'>Members</Typography>
       <Stack
       maxWidth={"45rem"}
       width={"100%"}
       boxSizing={"border-box"}
       padding={{
        sm: "1rem",
        xs: "0",
        md: "1rem  4rem"

       }} spacing={"2rem"}
      
       height={"50vh"}
       overflow={"auto"}>
        { isLoadingRemoveMember ? (<CircularProgress></CircularProgress>):
          members.map((value)=><UserItem 
          user={value} 
          isAdded key={value._id} 
          styling={
            {
              boxShadow: "0 0 0.5rem rgba(0,0,0,0.2)",
              padding: "1rem 2rem",
              borderRadius: "1rem"
            }
          } handler={removeMemberhandler}></UserItem>)
        }



        
       </Stack>
       {ButtonGroup}
    </>}
    
  </Grid>
  {
    isAddMember && 
    <Suspense fallback={<Backdrop open></Backdrop>}>
       <AddMemberDialog chatId={chatId}></AddMemberDialog>

    </Suspense>
  }




  {
    confirmDeleteDialog && <Suspense fallback={<Backdrop open></Backdrop>}>
      <ConfirmDeleteDialog 
      open={confirmDeleteDialog} 
      handleClose={closeConfirmDeleteHandler} 
      deleteHandler={deleteHandler}></ConfirmDeleteDialog>

    </Suspense>
  }
  <Drawer open={isMobileMenuOpen} onClose={handleMobileClose} sx={{
    display: {
      xs: "block",
      sm: "none",
    }
  }}>
    <GroupList w={"50vw"} myGroups={myGroups?.data?.groups} chatId={chatId} ></GroupList>

  </Drawer>
 
</Grid>


  )
}

const GroupList = ({w="100%",myGroups = [], chatId})=>{
  return (
    <Stack width={w}>
    {
      myGroups.length > 0 ? myGroups.map((group)=><GroupListItem group={group} chatId={chatId} key={group._id}></GroupListItem>): (<Typography textAlign={"center"} padding={"1rem"}>No Groups</Typography>)
    }
  </Stack>
  )



}
const GroupListItem = memo(({group,chatId})=>{
  const {name,avatar,_id} = group;
  return <LinkStyle to={`?group=${_id}`} onClick={e=>{if(chatId === _id) e.preventDefault()}}>
  <Stack direction={"row"} spacing={"1rem"} alignItems={"center"}>
    <AvatarCard avatar={avatar}></AvatarCard>
    <Typography>{name}</Typography>

    
  </Stack>
  </LinkStyle>

})

export default Groups