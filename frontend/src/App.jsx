import React, { Suspense, useEffect } from 'react'
import {lazy} from "react"
import {BrowserRouter,Route,Routes} from "react-router-dom"
import { LayoutLoader } from './components/layout/Loaders'
import axios from "axios"
import { server } from './constants/config'
import {Toaster} from "react-hot-toast"
const Home = lazy(()=>import("./pages/Home"))
const Login = lazy(()=>import("./pages/Login"))
const Chat = lazy(()=>import("./pages/Chat"))
const Groups = lazy(()=>import("./pages/Groups"))
const AdminLogin = lazy(()=>import("./pages/Admin/AdminLogin"))
const Dashboard = lazy(()=>import("./pages/Admin/Dashboard"))
const MessageManagement = lazy(()=>import("./pages/Admin/MessageManagement"))
const UserManagement = lazy(()=>import("./pages/Admin/UserManagement"))
const ChatManagement = lazy(()=>import("./pages/Admin/ChatManagement"))
import ProtectRoute from './components/auth/ProtectRoute'
import Error from './pages/Error'
import { useDispatch, useSelector } from 'react-redux'
import { userExists, userNotExists } from './redux/reducers/auth'
import {SocketProvider} from "./utils/socket"
const App = () => {
  const {user,loader} = useSelector((state)=>state.auth);
  const dispatch = useDispatch()
  useEffect( ()=>{
        axios.get(`${server}/api/v1/user/me`,{withCredentials:true}).then(({data})=>{
        dispatch(userExists(data.user))
       }).catch((error)=>{
          dispatch(userNotExists());
       })

  },[dispatch])
  return loader ? (<LayoutLoader></LayoutLoader>) :(
    
  <BrowserRouter>
    <Suspense fallback={<LayoutLoader></LayoutLoader>}>
      <Routes>
         <Route element={<SocketProvider ><ProtectRoute user={user}></ProtectRoute></SocketProvider>}>
             <Route path='/' element={<Home></Home>}></Route>
            <Route path='/chat/:chatId' element={<Chat></Chat>}></Route>
            <Route path="/groups" element={<Groups></Groups>}></Route>
         </Route>
         
         <Route path='/login' element={<ProtectRoute user={!user} redirect='/'><Login></Login></ProtectRoute>}></Route>
         <Route path='/admin' element={<AdminLogin></AdminLogin>}></Route>
         <Route path='/admin/dashboard' element={<Dashboard></Dashboard>}></Route>
         <Route path='/admin/users' element={<UserManagement></UserManagement>}></Route>
         <Route path='/admin/chats' element={<ChatManagement></ChatManagement>}></Route>
         <Route path='/admin/messages' element={<MessageManagement></MessageManagement>}></Route>

         <Route path='*' element={<Error></Error>} ></Route>
      </Routes>
    </Suspense>
    <Toaster position='center'></Toaster>
  </BrowserRouter>  
      
     
   
  )
}

export default App