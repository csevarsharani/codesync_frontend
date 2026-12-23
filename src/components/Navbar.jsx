import {useEffect,useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
export default function Navbar({roomId,me,participants}){
  const nav=useNavigate()
  const [now,setNow]=useState(Date.now()), [toast,setToast]=useState('')
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[])
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2500);return()=>clearTimeout(t)},[toast])
  const s=Math.max(0,Math.floor((now-me.start)/1000))
  const time=[s/3600,s/60%60,s%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':')
  const copy=async()=>{try{await navigator.clipboard.writeText(location.href);setToast('Invite link copied')}catch{setToast('Could not copy. Copy the address bar instead.')}}
  return <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line bg-panel px-3 sm:gap-4">
    <Link to="/" className="font-mono font-semibold text-indigo">{'</>'}<span className="ml-2 hidden text-ink md:inline">CodeSync</span></Link>
    <button onClick={copy} title="Copy invite link" className="btn border border-line font-mono"><span>{roomId}</span><span className="hidden font-sans text-muted md:inline">Copy invite link</span></button>
    <div className="ml-auto hidden -space-x-2 sm:flex">{participants.map(({name:n},i)=><span key={i} title={n+' (online)'} className="relative grid h-8 w-8 place-items-center rounded-full border-2 border-panel bg-line text-xs font-semibold">{n[0].toUpperCase()}<i className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald"/></span>)}</div>
    <time className="ml-auto font-mono text-xs text-muted sm:ml-0 sm:text-sm">{time}</time>
    <button onClick={()=>{sessionStorage.removeItem('cs:'+roomId);nav('/')}} className="btn whitespace-nowrap bg-red-600">Leave<span className="hidden sm:inline">&nbsp;Room</span></button>
    {toast&&<div role="status" className="card fixed right-3 top-16 z-50 px-4 py-3 text-sm">{toast}</div>}
  </header>
}
