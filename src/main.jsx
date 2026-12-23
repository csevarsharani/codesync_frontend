import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import {SocketProvider} from './context/SocketContext'
import App from './App'
import './index.css'
createRoot(document.getElementById('root')).render(<BrowserRouter><SocketProvider><App/></SocketProvider></BrowserRouter>)
