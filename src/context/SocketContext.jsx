import {createContext,useContext,useState} from 'react'
import {io} from 'socket.io-client'
import {API_URL} from '../services/api'
const Ctx=createContext(null)
export function SocketProvider({children}){
  const [socket]=useState(()=>io(API_URL,{autoConnect:false}))
  return <Ctx.Provider value={socket}>{children}</Ctx.Provider>
}
export const useSocket=()=>useContext(Ctx)
