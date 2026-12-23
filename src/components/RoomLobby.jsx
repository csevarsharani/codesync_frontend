import {useState} from 'react'
import {useNavigate,useSearchParams} from 'react-router-dom'
import {useStored} from '../store'
import {api,errorText} from '../services/api'

export default function RoomLobby(){
  const nav=useNavigate()
  const [q]=useSearchParams()
  const [history,setHistory]=useStored('cs:history',[])
  const [host,setHost]=useState(''), [role,setRole]=useState('Interviewer')
  const [id,setId]=useState(q.get('join')||''), [name,setName]=useState('')

  const [busy,setBusy]=useState(false), [error,setError]=useState('')
  const enter=(roomId,user,r,key)=>{
    sessionStorage.setItem('cs:'+roomId,JSON.stringify({name:user,role:r,key,start:Date.now()}))
    setHistory([{roomId,name:user,role:r,key,at:Date.now()},...history.filter(h=>h.roomId!==roomId)].slice(0,6))
    nav('/room/'+roomId)
  }
  const attempt=async fn=>{setBusy(true);setError('');try{await fn()}catch(e){setError(errorText(e))}finally{setBusy(false)}}
  const create=()=>attempt(async()=>{const {room,interviewerKey}=await api.createRoom({hostName:host.trim(),role});enter(room.roomId,host.trim(),role,interviewerKey)})
  const join=(roomId,user,r='Candidate',key)=>attempt(async()=>{await api.getRoom(roomId);enter(roomId,user,r,key)})
  return <main className="mx-auto max-w-4xl px-4 py-12 sm:py-20">
    <p className="font-mono font-semibold text-indigo">{'</>'} CodeSync</p>
    <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Code together. Interview clearly.</h1>
    <p className="mt-3 max-w-xl text-muted">A shared workspace for pair programming and mock interviews.</p>
    <div className="mt-10 grid gap-4 md:grid-cols-2">
      <form className="card space-y-3 p-6" onSubmit={e=>{e.preventDefault();host.trim()&&create()}}>
        <h2 className="font-semibold">Create interview room</h2>
        <input required className="field" placeholder="Host name" aria-label="Host name" value={host} onChange={e=>setHost(e.target.value)}/>
        <select className="field" aria-label="Role" value={role} onChange={e=>setRole(e.target.value)}><option>Interviewer</option><option>Candidate</option></select>
        <button disabled={busy} className="btn w-full bg-indigo">Create room</button>
      </form>
      <form className="card space-y-3 p-6" onSubmit={e=>{e.preventDefault();id.trim()&&name.trim()&&join(id.trim().toUpperCase(),name.trim())}}>
        <h2 className="font-semibold">Join existing room</h2>
        <input required pattern="[A-Za-z0-9\-]+" className="field font-mono" placeholder="Room ID" aria-label="Room ID" value={id} onChange={e=>setId(e.target.value)}/>
        <input required className="field" placeholder="Your name" aria-label="Your name" value={name} onChange={e=>setName(e.target.value)}/>
        <button disabled={busy} className="btn w-full border border-indigo text-ink">Join room</button>
      </form>
    </div>
    {error&&<p role="alert" className="mt-4 text-sm text-red-400">{error}</p>}
    <section className="card mt-4 p-6">
      <h2 className="font-semibold">Recent sessions</h2>
      {!history.length && <p className="mt-3 text-sm text-muted">No sessions yet. Create a room to start one.</p>}
      <ul className="divide-y divide-line">{history.map(h=><li key={h.roomId} className="flex items-center gap-3 py-3 text-sm">
        <span className="font-mono">{h.roomId}</span>
        <span className="min-w-0 flex-1 truncate text-muted">{h.name}, {h.role}, {new Date(h.at).toLocaleDateString()}</span>
        <button className="btn border border-line" onClick={()=>join(h.roomId,h.name,h.role,h.key)}>Rejoin</button>
      </li>)}</ul>
    </section>
  </main>
}
