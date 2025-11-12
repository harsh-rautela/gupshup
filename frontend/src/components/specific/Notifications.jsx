import { Dialog, DialogTitle, Stack, Typography,ListItem,Avatar, Button, Skeleton} from '@mui/material'
import React, { memo } from 'react'
import { sampleNotifications } from '../../constants/sampleData'
import { useAcceptFriendRequestMutation, useGetNotificationsQuery } from '../../redux/api/api'
import { useErrors } from '../../hooks/hook'
import { useDispatch, useSelector } from 'react-redux'
import {  setIsNotification } from '../../redux/reducers/misc'
import toast from 'react-hot-toast'
const Notifications = () => {
  const {isLoading,data,error,isError} = useGetNotificationsQuery();
  const {isNotification} = useSelector((state)=>state.misc)
  const dispatch = useDispatch()
  const [acceptRequest] = useAcceptFriendRequestMutation();
  const friendRequestHandler = async ({_id,accept,})=>{
    dispatch(setIsNotification(false));
    try{
      const res = await acceptRequest({requestId:_id,accept});
      if(res.data?.success){
        toast.success(res.data.message);
        
      }
      else{
        toast.error(res.data?.error ||"somethng went wrong" )
      }
    }
    catch(error){
    toast.error("something went wrong");
    }
  }
  const onClosehandler = ()=>{
   dispatch(setIsNotification(false))
  }
  useErrors([{error,isError}])
  return (
    <Dialog open={isNotification} onClose={onClosehandler}>
      <Stack padding={{xs: "1rem",sm: "2rem"}} maxWidth={"25rem"}> 
        <DialogTitle >
          Notifications
        </DialogTitle>
        {
          isLoading ? (<Skeleton></Skeleton>):( 
          data?.allRequests?.length > 0 ? ( data?.allRequests?.map((vlaue)=><NotificationIcon sender={vlaue.sender} _id={vlaue._id} handler={friendRequestHandler} key={vlaue._id}></NotificationIcon>)
          ): (<Typography  textAlign={"center"}>0 Notificaitions</Typography>))
        }
      </Stack>
    </Dialog>
  )
}
const NotificationIcon = memo(({sender,_id,handler})=>{
  return (
     <ListItem >
        <Stack direction={"row"}
        alignItems={"center"}
        spacing={"1rem"}
        width={"100%"}
        >
            <Avatar src={sender.avatar}>

            </Avatar>
            <Typography variant='body1'
            sx={{
                flexGrow:1,
                display: "-webkit-box",
                WebkitLineClamp: 1,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                textOverflow: "ellipsis"
            }}
            >{`${sender.name} sent you a friend request `}</Typography>
            <Stack direction={{
              xs: "column",
              sm: "row"
            }}>
              <Button onClick={()=>handler({_id,accept:true})}>
                Accept
              </Button>
              <Button onClick={()=>handler({_id,accept:false})} color='error'>
                Reject
              </Button>
            </Stack>
            
        </Stack>
    </ListItem>
  )

})
export default Notifications