import React from 'react'
import {Box,Skeleton, Stack} from "@mui/material"
import { BouncingSkeleton } from '../styles/StyleComponent'
 const LayoutLoader =()=>{
    return (
        <Box
        display="grid"
        gridTemplateColumns="repeat(3, 1fr)"
        height="calc(100vh - 4rem)"
        gap={"1rem"}
        
      >
        <Box sx={{  height: '100%' }}>
          <Skeleton variant='rectangular' height={"100vh"}></Skeleton>
        </Box>

        <Box sx={{  height: '100%' }}>
         <Stack spacing={"1rem"}>
             {Array.from({length:10}).map((_,index)=>{
            <Skeleton variant='rectangular' height={"5rem"} key={index} bgcolor={"#75757180"}></Skeleton>
          })}

            </Stack>        
        </Box>

        <Box sx={{ bgcolor: 'primary.main', height: '100%' }}>
          <Skeleton variant='rectangular' height={"100vh"}></Skeleton>
        </Box>
      </Box>
    )
}
 const TypingLoader =()=>{
  return <Stack
  spacing={"0.5rem"}
  direction={"row"}
  padding={"0.5rem"}
  justifyContent={"center"}>
    <BouncingSkeleton variant='circular' width={15} height={15} style={{
      animationDelay: "0.1s"
    }}></BouncingSkeleton>
    <BouncingSkeleton variant='circular' width={15} height={15} style={{
      animationDelay: "0.2s"
    }}></BouncingSkeleton>
    <BouncingSkeleton variant='circular' width={15} height={15} style={{
      animationDelay: "0.4s"
    }}></BouncingSkeleton>
    <BouncingSkeleton variant='circular' width={15} height={15} style={{
      animationDelay: "0.6s"
    }}></BouncingSkeleton>
  </Stack>

}
export {TypingLoader,LayoutLoader}