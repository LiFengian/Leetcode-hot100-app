import { useEffect, useState } from 'react';
export type Status = '未学习' | '学习中' | '已掌握';
export const statuses:Status[] = ['未学习','学习中','已掌握'];
export interface Learning {status: Status; favorite: boolean; note: string; lastRead: number}
export const blank:Learning={status:'未学习', favorite:false,note:'',lastRead:0};
export interface Saved {items:Record<string,Learning>; day:string; visited:string[]; theme:'light'|'dark'|'system'}
const key='hot100-lab.v1';
export const today=(date=new Date())=>[date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
function fresh():Saved{return {items:{},day:today(),visited:[],theme:'system'};}
function load():Saved{
  const initial=fresh();
  try {
    const raw=JSON.parse(localStorage.getItem(key)||'null');
    if(!raw||typeof raw!=='object') return initial;
    if(raw.theme==='light'||raw.theme==='dark') initial.theme=raw.theme;
    if(raw.day===initial.day && Array.isArray(raw.visited)) initial.visited=raw.visited.filter((x:unknown)=>typeof x==='string');
    for(const [id,v] of Object.entries(raw.items||{})){
      if(!v || typeof v!=='object')continue;
      const row=v as Partial<Learning>;
      initial.items[id]={status:statuses.includes(row.status!)?row.status!:'未学习',favorite:row.favorite===true,note:typeof row.note==='string'?row.note:'',lastRead:typeof row.lastRead==='number'?row.lastRead:0};
    }
  } catch { /* Private storage may be unavailable. */ }
  return initial;
}
export function useLearning(){
  const [saved,setSaved]=useState<Saved>(load);
  const [error,setError]=useState(false);
  useEffect(()=>{
    const sync=(event:StorageEvent)=>{if(event.key===key||event.key===null)setSaved(load());};
    window.addEventListener('storage',sync);return ()=>window.removeEventListener('storage',sync);
  },[]);
  function update(fn:(prev:Saved)=>Saved){
    const base=error?saved:load();
    const next=fn(base);
    try{localStorage.setItem(key,JSON.stringify(next));setError(false);}catch{setError(true);}
    setSaved(next);
  }
  function edit(id:string,patch:Partial<Learning>){
    update(p=>({...p,items:{...p.items,[id]:{...blank,...p.items[id],...patch}}}));
  }
  function visit(id:string){
    update(p=>{
      const day=today();
      const visited=new Set(p.day===day?p.visited:[]);visited.add(id);
      return {...p,day,visited:[...visited],items:{...p.items,[id]:{...blank,...p.items[id],lastRead:Date.now()}}};
    });
  }
  return {saved,error,edit,visit,theme:(theme:Saved['theme'])=>update(p=>({...p,theme}))};
}
export type Tracker=ReturnType<typeof useLearning>;
