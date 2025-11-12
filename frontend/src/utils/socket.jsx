import { useContext } from "react";
import { Children, createContext, useMemo } from "react";
import io from "socket.io-client"
const SocketContext = createContext();
const getSocket = ()=> useContext(SocketContext)
const SocketProvider = ({children})=>{
    const socket = useMemo(()=>io(`http://localhost:3000`,{withCredentials:true,
        transports: ["websocket"],
}),[])
    return (
        <SocketContext.Provider value={socket}>
          {children}
        </SocketContext.Provider>
    )
}
export {SocketProvider,getSocket}