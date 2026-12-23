export default function OutputConsole({run,stdin,setStdin}){
  const a=run.analysis
  return <div className="space-y-4">
    <label className="block text-sm text-muted">Custom input (stdin)<textarea rows="3" className="field mt-1 font-mono text-ink" value={stdin} onChange={e=>setStdin(e.target.value)}/></label>
    <div aria-live="polite" className="card !bg-bg p-3 font-mono text-sm">{run.loading
      ?<div className="animate-pulse space-y-2" aria-label="Working"><div className="h-3 w-3/4 rounded bg-line"/><div className="h-3 w-1/2 rounded bg-line"/></div>
      :a?<div className="space-y-2"><p>Time: {a.timeComplexity}</p><p>Space: {a.spaceComplexity}</p><p className="whitespace-pre-wrap font-sans">{[].concat(a.suggestions).join('\n')}</p></div>
      :<><pre className="whitespace-pre-wrap">{run.output||(!run.error&&'Run your code to see output here.')}</pre><pre className="whitespace-pre-wrap text-red-400">{run.error}</pre></>}</div>
    {run.executionTime!=null&&<p className="text-sm text-muted">Round-trip time: <b className="text-emerald">{run.executionTime} ms</b></p>}
  </div>
}
