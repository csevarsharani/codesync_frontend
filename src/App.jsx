import {Routes,Route} from 'react-router-dom'
import RoomLobby from './components/RoomLobby'
import Room from './components/Room'
export default function App(){
  return <Routes><Route path="/" element={<RoomLobby/>}/><Route path="/room/:roomId" element={<Room/>}/></Routes>
}
