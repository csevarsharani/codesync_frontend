import {useEffect,useState} from 'react'
import Editor,{loader} from '@monaco-editor/react'
const languages={javascript:'JavaScript',java:'Java',python:'Python',cpp:'C++'}
export default function CodeEditorPane({doc,disabled,busy,onCode,onLanguage,onExecute}){
  const [dark,setDark]=useState(true), [failed,setFailed]=useState(false)
  useEffect(()=>{loader.init().catch(()=>setFailed(true))},[])
  return <section className="flex h-full flex-col">
    <div className="flex flex-wrap items-center gap-2 border-b border-line p-2">
      <select aria-label="Language" disabled={disabled} className="field !w-auto" value={doc.language} onChange={e=>onLanguage(e.target.value)}>{Object.entries(languages).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>
      <button className="btn border border-line" onClick={()=>setDark(!dark)}>{dark?'Light editor':'Dark editor'}</button>
      <button disabled={disabled||busy} className="btn ml-auto border border-indigo" onClick={()=>onExecute('analyze')}>Analyze Complexity (AI)</button>
      <button disabled={disabled||busy} className="btn bg-emerald text-bg" onClick={()=>onExecute('run')}>Run Code</button>
    </div>
    <div className="min-h-0 flex-1">{failed
      ?<textarea aria-label="Code" spellCheck={false} readOnly={disabled} value={doc.code} onChange={e=>onCode(e.target.value)} className="h-full w-full resize-none bg-bg p-4 font-mono text-sm outline-none"/>
      :<Editor language={doc.language} value={doc.code} onChange={v=>onCode(v??'')} theme={dark?'vs-dark':'light'} options={{readOnly:disabled,fontFamily:'JetBrains Mono',minimap:{enabled:false},automaticLayout:true}}/>}</div>
  </section>
}
