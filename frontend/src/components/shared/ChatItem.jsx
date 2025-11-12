import { Stack, Typography ,Box} from '@mui/material'
import React from 'react'
import AvatarCard from './AvatarCard'
import { LinkStyle as Link } from '../styles/StyleComponent'
const ChatItem = ({avatar=[],name,_id,groupChat=false,sameSender,isOnline,newMessageAlert,index=0,handleDeleteChat}) => {
  return (
    <Link to={`/chat/${_id}`} onContextMenu={(e)=>handleDeleteChat(e,_id,groupChat)}
    sx={{
        padding: "0"
    }}>
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: "1rem",
            padding: "1rem",
            backgroundColor: sameSender?"black":"unset",
            color: sameSender ? "White":"Black",
            position:"relative",
        }}>
            {/* Avatar Card */}
            <AvatarCard avatar={avatar}>

            </AvatarCard>
            <Stack>
                <Typography>{name}</Typography>
                {
                    newMessageAlert &&  (<Typography>{newMessageAlert?.count} New Message</Typography>)
                }
            </Stack>
            {
                isOnline && < Box  sx={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "green",
                    position: "absolute",
                    top: "50%",
                    right: "1rem",
                    transform: "translateY(-50%)",
                }}/>
            }

        </div>
    </Link>
  )
}

export default ChatItem