import { Box, Typography } from '@mui/material';
import React, { memo } from 'react'
import moment from "moment"
import {fileFormat,transformImage} from "../../lib/features"
import RenderComponent from './RenderComponent';
const MessageComponent = ({message,user}) => {
  const {sender ,content, attachments=[],createdAt } = message;
  const timeAgo = moment(createdAt).fromNow()
  return (
    <div style={{
      alignSelf: sender._id === user._id ? "flex-end" : "flex-start",
      backgroundColor: "white",
      color: "black",
      borderRadius: "5px",
      padding: "0.5rem",
      width: "fit-content",

    }}
    >

      {
        !(sender._id === user._id) && <Typography color='#2694ab' fontWeight={"600"} variant='caption'>
          {sender.name}
        </Typography>
      }
      {
        content && <Typography>
          {content}
        </Typography>
      }
      {/* {attachments } */}
      {
        attachments.length > 0 && (attachments.map((i,index)=> {
          const url = i.url;
          console.log(url);
          const file = fileFormat(url);
          console.log(file);
          return (
            <Box key={index}>
              <a  href={url} target='_blank' download style={{
                color: "black",

              }}>
                
                <RenderComponent url={url} file={file}>

                </RenderComponent>

              </a>

            </Box>
          )
        } ) )
      }
      <Typography variant='caption' color={"text.secondary"} >{timeAgo}</Typography>
    </div>
  )
}

export default memo(MessageComponent)