import React, { useState } from 'react'
import { Button, Container ,Paper, TextField, Typography,Stack,Avatar, IconButton} from '@mui/material'
import {CameraAlt} from '@mui/icons-material' 
import { VisuallyHiddenInput } from '../components/styles/StyleComponent';
import {useFileHandler, useInputValidation, useStrongPassword} from "6pp"
import { usernameValidator} from '../utils/validator';
import {transformImage} from "../lib/features"
import axios from 'axios';
import { server } from '../constants/config';
import { useDispatch } from 'react-redux';
import { userExists } from '../redux/reducers/auth';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const dispatch = useDispatch();
    const [isLoading,setIsLoading] = useState(false);
    const navigate = useNavigate();
    const [isLogin,setIsLogin] = useState(true);
    const name =useInputValidation("");
    const bio =useInputValidation("");
    const username =useInputValidation("",usernameValidator);
    const password =useStrongPassword();
    const avatar = useFileHandler("single");
    const handleLogin = async  (e)=>{
        e.preventDefault();
        setIsLoading(true);
        const config = {
            withCredentials: true,
            headers: {
                "Content-Type":"application/json",
            }
        }
        try{
          const {data} = await  axios.post(`${server}/api/v1/user/login`,{
            username:username.value,
            password: password.value
        },config);
        console.log(data);
         dispatch(userExists(data.user));
         toast.success(data.message)
         } catch(error){
            console.log(error)
           toast.error( "something went wrong")

        }finally{
            setIsLoading(false)
        }
    }
    const handleSignup = async (e) =>{
        e.preventDefault();
        setIsLoading(true);
        const formData = new FormData();
        formData.append("avatar",avatar.file);
        formData.append("name",name.value);
        formData.append("bio",bio.value);
        formData.append("username",username.value);
        formData.append("password",password.value);
        const config = {
            withCredentials: true,
            headers: {
                "Content-Type":"multipart/from-data",
            }
        }
        try{
            console.log("before")
            const {data} = await axios.post(`${server}/api/v1/user/new`,formData,config)
             console.log("after")
            dispatch(userExists(data.user));
            console.log("i am here")
            toast.success(data.message)
        } catch(error){
            console.log(error)
         toast.error( "something went wrong")

        } finally{
            setIsLoading(false)
        }

    }
    return (
   <div style={{
    backgroundImage:"linear-gradient(rgba(238,133,46,0.72),rgba(208, 225, 218, 0.96),rgba(66,184,53,1))"
   }}>
       <Container component={"main"} maxWidth="xs" sx={{
    height:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    padding:"4rem"

   }}>
     <Paper
     elevation={3}
     sx={{
        padding:4,
        display:"flex",
        flexDirection:"column",
        alignItems:"center",
        objectFit:"contain"
     }}> 
     {
        isLogin ? 
        <>
            <Typography
            variant='h5' >
                    Login
            </Typography>
                <form style={
                {
                    width:"100%",
                    marginTop:"1rem",
                }
                } onSubmit={handleLogin}>
                    <TextField 
                        required 
                        fullWidth 
                        label="Username"
                        margin='normal'
                        variant='outlined'
                        value={username.value}
                        onChange={username.changeHandler}
                    ></TextField>
                    
                <TextField 
                        required 
                        fullWidth 
                        label="Password"
                        margin='normal'
                        variant='outlined'
                        value={password.value}
                        onChange={password.changeHandler}
                    ></TextField>
                    <Button sx={{
                        marginTop:"1rem"
                    }} variant='contained' 
                    color='primary' 
                    fullWidth
                    type='submit'
                   disabled={isLoading}  >
                        Login
                    </Button>
                    <Typography textAlign={"center"} m={"1rem"}>
                    Or 
                    </Typography>
                    <Button
                    variant='text'
                    fullWidth
                    color='primary'
                    onClick={()=>setIsLogin(false)}>
                    sign in
                    </Button>
                </form>
            </>
 : <>
            <Typography
            variant='h5'  >
                    Sign up
            </Typography>
                <form style={
                {
                    width:"100%",
                    marginTop:"1rem",
                }
                } onSubmit={handleSignup}>
                    <Stack position={"relative"}
                    width={"10rem"}
                    margin={"auto"}
                           
                    >
                        <Avatar sx={{
                            width:"10rem",
                            height:"10rem",
                            objectFit:"contain",
                            

                        }} src={avatar.preview}>
                            

                        </Avatar>
                     
                       <IconButton
                       sx={{
                        position:"absolute",
                        bottom:"0",
                        right:"0",
                        color:"white",
                        bgcolor:"rgba(0,0,0,0.5)",
                        ":hover":{
                            bgcolor:"rgba(0,0,0,0.7)"
                        }
                       }}
                       component="label">
                          <>
                           <CameraAlt>

                           </CameraAlt>
                           <VisuallyHiddenInput type="file" onChange={avatar.changeHandler}>

                           </VisuallyHiddenInput>
                          </>
                        </IconButton> 

                    </Stack>
                       {
                        avatar.error && (
                           <Typography color='error' 
                           variant='captain' 
                           m={"1rem"} 
                           
                           width={"fit-content"} 
                           display={"flex"}
                            >
                            {avatar.error}
                           </Typography> 
                        )
                    }
                    <TextField 
                        required 
                        fullWidth 
                        label="Name"
                        margin='normal'
                        variant='outlined'
                        value={name.value}
                        onChange={name.changeHandler}
                    ></TextField>   
                    <TextField 
                        required 
                        fullWidth 
                        label="Bio"
                        margin='normal'
                        variant='outlined'
                        value={bio.value}
                        onChange={bio.changeHandler}
                    ></TextField>                   
                    <TextField 
                        required 
                        fullWidth 
                        label="Username"
                        margin='normal'
                        variant='outlined'
                        value={username.value}
                        onChange={username.changeHandler}
                    ></TextField>
                    {
                        username.error && (
                           <Typography color='error' variant='captain'>
                            {username.error}
                           </Typography> 
                        )
                    }
                <TextField 
                        required 
                        fullWidth 
                        label="Password"
                        margin='normal'
                        variant='outlined'
                        value={password.value}
                        onChange={password.changeHandler}
                    ></TextField>
                    {
                        password.error && (
                           <Typography color='error' variant='captain'>
                            {password.error}
                           </Typography> 
                        )
                    }
                    <Button sx={{
                        marginTop:"1rem"
                    }} variant='contained' 
                    color='primary' 
                    fullWidth
                    type='submit'
                    disabled={isLoading}>
                        Sign up
                    </Button>
                    <Typography textAlign={"center"} m={"1rem"}>
                    Or 
                    </Typography>
                    <Button
                    variant='text'
                    fullWidth
                    color='primary'
                    onClick={()=>setIsLogin(true)}>
                    Login in
                    </Button>
                </form>
            </>

     }

     </Paper>
   </Container>
   </div>
  )
}
export default Login
