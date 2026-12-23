export default function InterviewerNotes({value,onChange,onSave,status}){
  return <div className="space-y-4">
    <label className="block text-sm text-muted">Private notes (Markdown)<textarea rows="10" className="field mt-1 font-mono text-ink" value={value.notes} onChange={e=>onChange({...value,notes:e.target.value})}/></label>
    {Object.entries({problemSolving:'Problem Solving',codeQuality:'Code Quality',communication:'Communication'}).map(([c,label])=><div key={c} className="flex flex-wrap items-center justify-between gap-2 text-sm">{label}
      <div>{[1,2,3,4,5].map(n=><button key={n} aria-label={`${label}: ${n} of 5`} aria-pressed={value.scorecard[c]===n} onClick={()=>onChange({...value,scorecard:{...value.scorecard,[c]:n}})} className={`px-1 text-2xl transition hover:scale-110 ${n<=(value.scorecard[c]||0)?'text-indigo':'text-gray-600'}`}>★</button>)}</div>
    </div>)}
    <button className="btn bg-indigo" onClick={onSave}>Save Notes</button>
    <p role="status" className="text-sm text-muted">{status}</p>
  </div>
}
