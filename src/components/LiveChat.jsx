import {useEffect,useRef,useState} from 'react'
export default function LiveChat({me,messages,onSend}){
  const [text,setText]=useState(''), end=useRef()
  useEffect(()=>{end.current?.scrollIntoView({block:'nearest'})},[messages])
  return <div className="flex h-full flex-col">
    <ul className="flex-1 space-y-3 overflow-auto">{messages.map((m,i)=><li key={i} className="text-sm">
      <b className={m.from===me?'text-indigo':'text-emerald'}>{m.from}</b> <time className="text-xs text-muted">{new Date(m.at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</time>
      <p className="break-words">{m.text}</p></li>)}<li ref={end}/></ul>
    <form className="mt-3 flex gap-2" onSubmit={e=>{e.preventDefault();if(text.trim()){onSend(text.trim());setText('')}}}>
      <input aria-label="Message" placeholder="Message the room" className="field" value={text} onChange={e=>setText(e.target.value)}/><button className="btn bg-indigo">Send</button>
    </form>
  </div>
}
