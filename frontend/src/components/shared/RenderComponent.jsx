import React from 'react'
import {transformImage} from "../../lib/features"
import {FileOpen as FileOpenIcon} from "@mui/icons-material"
const RenderComponent = ({file,url}) => {
    console.log(file);
    console.log(url);
  switch (file) {
    case "video":
        return  <video src={url} preload='none' width={"200px"} controls></video>
        break;
    case "image":
      return   <img src={transformImage(url,200)} alt={"Attachments"} width={"200px"} height={"150px"} style={{
            objectFit: "contain",
        }} ></img>
        break;
    case "audio":
       return  <audio src={url} preload={"none"} controls></audio>
        break;
    default:
       return <FileOpenIcon></FileOpenIcon>
        break;
    
  }
}

export default RenderComponent