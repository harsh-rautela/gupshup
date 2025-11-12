import React from 'react'
import {Avatar, Stack, Typography} from "@mui/material"
import {Face as FaceIcon,AlternateEmail as EmailIcon,CalendarMonth as CalenderIcon} from "@mui/icons-material"
import {transformImage} from "../../lib/features"
import moment from "moment"
const Profile = ({user}) => {
  return (
    <Stack spacing={"2rem"} direction={"column"} alignItems={"center"}>
    <Avatar 
    src={user?.avatar?.url}
    sx={{
        width:200,
        height:200,
        onjectFit: "contain",
        marginBottom: "1rem",
        border: "5px solid white",
    }}>
</Avatar>
    <ProfileCard heading={"Bio"} text={user?.bio}></ProfileCard>
    <ProfileCard heading={"Username"} text={user?.username} Icon={<EmailIcon></EmailIcon>}></ProfileCard>
    <ProfileCard heading={"Name"} text={user?.name} Icon={<FaceIcon></FaceIcon>}></ProfileCard>
    <ProfileCard heading={"Joined"} text={moment(user?.createdAt).fromNow()} Icon={<CalenderIcon></CalenderIcon>}></ProfileCard>

    </Stack>
  )
}
const ProfileCard =({text,Icon,heading})=>{
    return (
        <Stack direction={"row"} alignItems={"center"} spacing={"1rem"} color={"White"} textAlign={"center"}>
            {
                Icon && Icon

            }
            <Stack>
                <Typography variant='body1'>{text}</Typography>
                <Typography color='gray' variant='caption'>{heading}</Typography>

            </Stack>
        </Stack>
    )

}
export default Profile