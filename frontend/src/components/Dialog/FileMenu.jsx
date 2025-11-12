import { ListItemText, Menu, MenuItem, MenuList, Tooltip } from '@mui/material'
import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setIsFileMenu, setUploadingLoader } from '../../redux/reducers/misc';
import {Image as ImageIcon,AudioFile as AudioIcon,
  VideoFile as VideoIcon,UploadFile as UploadFileIcon} from "@mui/icons-material"
import {toast} from "react-hot-toast"
import { useSendAttachmentsMutation } from '../../redux/api/api';
const FileMenu = ({anchorEl,chatId}) => {
  const dispatch = useDispatch();
  const imageRef = useRef(null)
  const fileRef = useRef(null)
  const videoRef = useRef(null)
  const audioRef = useRef(null)
  const {isFileMenu} = useSelector((state)=>state.misc)
  const [sendFiles] = useSendAttachmentsMutation();

   const closeFileMenu=()=>{
    dispatch(setIsFileMenu(false));

   }
   const fileChangeHandler = async (e,key)=>{
    const files = Array.from(e.target.files);
    if(files.length <=0) return;
    if(files.length >5) return toast.error(`You can only send five ${key} at a time`)
    dispatch(setUploadingLoader(true));
    const toastId = toast.loading(`Sending ${key}....`)
    closeFileMenu();

    try{
    //  fetching 
    const myFrom = new FormData();
    myFrom.append("chatId",chatId);
    files.forEach((file)=>myFrom.append("files",file));
    const res = await sendFiles(myFrom);
    if(res.data) toast.success(`${key} sent successfully`,{id:toastId})
    else toast.error(`failed to sent ${key}`,{id:toastId});
    
    } catch(error){
      toast.error(error,{id:toastId})
    }
    finally{
      dispatch(setUploadingLoader(false));
    }
   }
   const selectRef =(ref)=>{
    ref.current?.click();
    
   }
  return (
    <Menu  anchorEl={anchorEl} open={isFileMenu} onClose={closeFileMenu}>
    <div style={{
        width: "10rem",
    }} >
        <MenuList  >
          <MenuItem onClick={()=>selectRef(imageRef)}>
            <Tooltip title="image" >
              <ImageIcon></ImageIcon>
            </Tooltip>
            <ListItemText style={{
              marginLeft:"0.5rem",
            }}>
              Images
            </ListItemText>
            <input type='file' multiple accept='image/png,image/jpeg,image/gif' 
            style={{
              display:"none",
            }} onChange={(e)=>fileChangeHandler(e,"Images")} ref={imageRef}></input>
          </MenuItem>
          
          <MenuItem onClick={()=>selectRef(audioRef)}>
            <Tooltip title="Audio" >
               <AudioIcon></AudioIcon>
            </Tooltip>
            <ListItemText style={{
              marginLeft:"0.5rem",
            }}>
              Audio
            </ListItemText>
            <input type='file' multiple accept='audio/mpeg,audio/wav' 
            style={{
              display:"none",
            }} onChange={(e)=>fileChangeHandler(e,"Audios")} ref={audioRef}></input>
          </MenuItem>
          
          <MenuItem onClick={()=>selectRef(videoRef)}>
            <Tooltip title="video" >
              <VideoIcon></VideoIcon>
            </Tooltip>
            <ListItemText style={{
              marginLeft:"0.5rem",
            }}>
              video
            </ListItemText>
            <input type='file' multiple accept='video/mp4,video/webm,video/ogg' 
            style={{
              display:"none",
            }} onChange={(e)=>fileChangeHandler(e,"Videos")} ref={videoRef}></input>
          </MenuItem>
          
          <MenuItem onClick={()=>selectRef(fileRef)}>
            <Tooltip title="Files" >
              <UploadFileIcon></UploadFileIcon>
            </Tooltip>
            <ListItemText style={{
              marginLeft:"0.5rem",
            }}>
              Files
            </ListItemText>
            <input type='file' multiple accept='*' 
            style={{
              display:"none",
            }} onChange={(e)=>fileChangeHandler(e,"Files")} ref={fileRef}></input>
          </MenuItem>
        </MenuList>
        
    </div>
    </Menu>
  )
}

export default FileMenu