import { Avatar, IconButton, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import React, { memo } from 'react'
import {Add as AddIcon,Remove as RemoveIcon} from "@mui/icons-material"
const UserItem = ({user,handler,handlerIsLoading,isAdded=false,styling ={}}) => {
    const {name,_id,avatar} = user;
  return (
    <ListItem >
        <Stack direction={"row"}
        alignItems={"center"}
        spacing={"1rem"}
        width={"100%"}
        {...styling}
        >
            <Avatar src={avatar}>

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
            >{name}</Typography>
            <IconButton onClick={()=> handler(_id)} disabled={handlerIsLoading} 
                size='small'
                sx={{
                    bgcolor: isAdded ? "error.main" : "primary.main",
                    color: "white",
                    "&:hover" : {
                        bgcolor: isAdded ? "error.dark" : "primary.dark"
                    }
                }}>
               {
                isAdded ? <RemoveIcon ></RemoveIcon> : <AddIcon></AddIcon>
               }
            </IconButton>
            
        </Stack>
    </ListItem>
  )
}

export default memo(UserItem)