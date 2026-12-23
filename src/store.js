import {useEffect,useState} from 'react'
export const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
export function useStored(key,init){
  const [v,set]=useState(()=>read(key,init))
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[key,v])
  return [v,set]
}
