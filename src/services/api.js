import axios from 'axios'
export const API_URL=import.meta.env.VITE_API_URL||'http://localhost:5000'
const http=axios.create({baseURL:API_URL+'/api',timeout:30000})
const auth=key=>({headers:{'x-interviewer-key':key||''}})
const data=p=>p.then(r=>r.data)
export const errorText=e=>e.response?.data?.error||e.message
export const api={
  createRoom:body=>data(http.post('/rooms/create',body)),
  getRoom:(id,key)=>data(http.get('/rooms/'+id,auth(key))),
  saveNotes:(id,key,body)=>data(http.put(`/rooms/${id}/notes`,body,auth(key))),
  execute:body=>data(http.post('/code/execute',body)),
  analyze:body=>data(http.post('/code/analyze',body))}
