import {useEffect,useRef,useState} from 'react'
import {Navigate,useParams} from 'react-router-dom'
import Navbar from './Navbar'
import CodeEditorPane from './CodeEditorPane'
import OutputConsole from './OutputConsole'
import InterviewerNotes from './InterviewerNotes'
import LiveChat from './LiveChat'
import {useSocket} from '../context/SocketContext'
import {api,errorText} from '../services/api'

export default function Room(){
  const {roomId}=useParams()
  const me=JSON.parse(sessionStorage.getItem('cs:'+roomId)||'null')
  if(!me) return <Navigate to={'/?join='+roomId} replace/>
  return <Workspace key={roomId} roomId={roomId} me={me}/>
}
function Workspace({roomId,me}){
  const socket=useSocket(), box=useRef()
  const [tab,setTab]=useState('Console'), [width,setWidth]=useState(65)
  const [joined,setJoined]=useState(false), [error,setError]=useState('')
  const [doc,setDoc]=useState({code:'',language:'javascript'})
  const [run,setRun]=useState({}), [stdin,setStdin]=useState('')
  const [participants,setParticipants]=useState([]), [messages,setMessages]=useState([])
  const [review,setReview]=useState(null), [status,setStatus]=useState('')
  const isInterviewer=me.role==='Interviewer'

  useEffect(()=>{
    const join=()=>socket.emit('join-room',{roomId,name:me.name,key:me.key},res=>{
      if(res.error)return setError(res.error)
      setDoc({code:res.code,language:res.language});setJoined(true);setError('')
    })
    const events={
      connect:join,
      disconnect:()=>setJoined(false),
      connect_error:()=>setError('Cannot reach the server. Retrying.'),
      participants:setParticipants,
      'code-change':d=>setDoc(d),
      'language-change':d=>setDoc(d),
      'code-output':setRun,
      'receive-message':m=>setMessages(list=>[...list,m])}
    Object.entries(events).forEach(([n,f])=>socket.on(n,f))
    socket.connect()
    return()=>{Object.entries(events).forEach(([n,f])=>socket.off(n,f));socket.disconnect()}
  },[socket,roomId])

  useEffect(()=>{
    if(isInterviewer) api.getRoom(roomId,me.key)
      .then(r=>setReview({notes:r.notes||'',scorecard:r.scorecard||{}}))
      .catch(e=>setStatus(errorText(e)))
  },[roomId])

  const changeCode=code=>{const next={...doc,code};setDoc(next);socket.emit('code-change',next)}
  const share=result=>{setRun(result);socket.emit('code-output',result)}
  const execute=async kind=>{
    setTab('Console');share({loading:true})
    try{
      const body={...doc,stdin}
      share(kind==='run'?await api.execute(body):{analysis:await api.analyze(body)})
    }catch(e){share({error:errorText(e)})}
  }
  const save=async()=>{
    setStatus('Saving')
    try{await api.saveNotes(roomId,me.key,review);setStatus('Saved')}catch(e){setStatus(errorText(e))}
  }
  const resize=w=>setWidth(Math.min(75,Math.max(40,w)))
  const drag=e=>{
    if(!e.currentTarget.hasPointerCapture(e.pointerId))return
    const r=box.current.getBoundingClientRect();resize((e.clientX-r.left)/r.width*100)
  }
  const tabs=['Console',...(isInterviewer?['Scorecard']:[]),'Chat']
  return <div className="flex min-h-screen flex-col lg:h-screen">
    <Navbar roomId={roomId} me={me} participants={participants}/>
    {(error||!joined)&&<p role="status" className="px-3 py-1 text-sm text-muted">{error||'Connecting to the room'}</p>}
    <div ref={box} className="flex min-h-0 flex-1 flex-col lg:flex-row" style={{'--left':width+'%'}}>
      <div className="h-[65vh] min-w-0 lg:h-auto lg:w-[var(--left)]">
        <CodeEditorPane doc={doc} disabled={!joined} busy={run.loading} onCode={changeCode} onLanguage={l=>socket.emit('language-change',l)} onExecute={execute}/></div>
      <div role="separator" aria-label="Resize panes" tabIndex={0} className="hidden w-1 cursor-col-resize touch-none bg-line hover:bg-indigo focus:bg-indigo lg:block"
        onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag}
        onKeyDown={e=>{if(e.key==='ArrowLeft')resize(width-2);if(e.key==='ArrowRight')resize(width+2)}}/>
      <aside className="flex h-[32rem] min-w-0 flex-1 flex-col bg-panel lg:h-auto">
        <div className="flex border-b border-line">{tabs.map(t=><button key={t} onClick={()=>setTab(t)} className={`flex-1 border-b-2 py-3 text-sm ${tab===t?'border-indigo':'border-transparent text-muted hover:text-ink'}`}>{t}</button>)}</div>
        <div className="min-h-0 flex-1 overflow-auto p-4">
          {tab==='Console'&&<OutputConsole run={run} stdin={stdin} setStdin={setStdin}/>}
          {tab==='Scorecard'&&(review?<InterviewerNotes value={review} onChange={v=>{setReview(v);setStatus('Unsaved changes')}} onSave={save} status={status}/>:<p className="text-sm text-muted">{status||'Loading notes'}</p>)}
          {tab==='Chat'&&<LiveChat me={me.name} messages={messages} onSend={text=>socket.emit('send-message',text)}/>}
        </div>
      </aside>
    </div>
  </div>
}
