import { keyframes, Skeleton, styled } from "@mui/material"
import {Link} from "react-router-dom"
import { grayColor } from "../../constants/color";
export const  VisuallyHiddenInput = styled("input")({
    border :0,
    clip:"rect(0 0 0 0 )",
    height:1,
    margin:-1,
    overflow:"hidden",
    padding:0,
    position:"absolute",
    whiteSpace:"nowrap",
    width:1,
});
export const LinkStyle = styled(Link)`
text-decoration: none;
color: black;
padding:1rem;
&:hover{
background-color:rgba(0,0,0,0.1);}
`
export const InputBox = styled("input")`
width : 100%;
heigth : 100%;
border : none;
outline : none;
padding: 0 3rem;
border-radius: 1.5rem;
background-color: ${grayColor};
`
export const SearchField = styled("input")`
width : 20vmax;
padding: 1rem 2rem;
border : none;
outline : none;
border-radius: 1.5rem;
background-color: #f1f1f1;
font-size: 1.1rem;
`
export const ColorButton = styled("button")`
padding: 1rem 2rem;
border : none;
outline : none;
cursor: pointer;
border-radius: 1.5rem;
background-color: black;
color: white;
font-size: 1.1rem;
&:hover {
background-color: rgba(0,0,0,0.8)}
`
const bounceAnimation = keyframes`
0% { transform: scale(1);}
50% { transfrom: scale(1.5);}
100% { transform: scale(1);}`;
export const BouncingSkeleton = styled(Skeleton)(()=>({
    animation: `${bounceAnimation} 1s infinite`,
}))