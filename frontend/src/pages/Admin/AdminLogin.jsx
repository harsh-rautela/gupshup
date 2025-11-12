import React ,{useState}from 'react'
import { Button, Container ,Paper, TextField, Typography,Stack,Avatar, IconButton} from '@mui/material'
import {CameraAlt} from '@mui/icons-material' 
import { VisuallyHiddenInput } from '../../components/styles/StyleComponent';
import {useFileHandler, useInputValidation, useStrongPassword} from "6pp"
import { usernameValidator} from '../../utils/validator';
import { Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { adminLogin, getAdmin } from '../../redux/thunks/admin';
import { useEffect } from 'react';

const AdminLogin = () => {
     const {isAdmin} = useSelector((state)=>state.auth)
     const dispatch = useDispatch();
    const secretKey=useInputValidation("");
    const submitHandler = (e)=>{
        e.preventDefault();
        dispatch(adminLogin(secretKey.value))
    }
    useEffect(()=>{
      dispatch(getAdmin())
    },[dispatch])
    if(isAdmin) return <Navigate to="/admin/dashboard"></Navigate>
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
     
            <Typography
            variant='h5' >
                  Admin Login
            </Typography>
                <form style={
                {
                    width:"100%",
                    marginTop:"1rem",
                }
                } onSubmit={submitHandler}>
                    <TextField 
                        required 
                        fullWidth 
                        label="secretKey"
                        margin='normal'
                        variant='outlined'
                        value={secretKey.value}
                        type='password'
                        onChange={secretKey.changeHandler}
                    ></TextField>
                    <Button sx={{
                        marginTop:"1rem"
                    }} variant='contained' 
                    color='primary' 
                    fullWidth
                    type='submit'>
                        Login
                    </Button>
                </form>
     </Paper>
   </Container>
   </div>
    )
}

export default AdminLogin