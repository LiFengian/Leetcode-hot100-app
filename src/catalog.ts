import { structures } from './data/structures';
import { algorithms } from './data/algorithms';
import { problems } from './data/problems';
import type { Algorithm, Problem, Structure } from './data/types';
import type { IconName } from './icons';

export type Group = 'stl' | 'algorithm' | 'problem';
export type Entry = { group: 'stl'; data: Structure } | { group: 'algorithm'; data: Algorithm } | { group: 'problem'; data: Problem };
export const groupLabel = {stl:'STL 与数据结构', algorithm:'算法模板', problem:'Hot100 题目'};
export const groupIcon: Record<Group, IconName> = {stl:'layers',algorithm:'flow',problem:'code'};
export const entries: Entry[] = [
  ...structures.map(data=>({group:'stl' as const,data})),
  ...algorithms.map(data=>({group:'algorithm' as const,data})),
  ...problems.map(data=>({group:'problem' as const,data})),
];
export const keyOf = (e: Entry) => e.group+'/'+e.data.id;
export const byKey = new Map(entries.map(e=>[keyOf(e), e]));
export const entriesOf = (group: Group) => entries.filter(e=>e.group===group);
export const href = (key: string) => '#/'+key;
export function summary(e:Entry){
  if(e.group==='problem') return [...e.data.structures,...(e.data.techniques || [])].join(' · ');
  return e.data.summary;
}
const related = new Map<string, Set<string>>();
function connect(a:string,b:string){
  if(!byKey.has(a)||!byKey.has(b)) return;
  for(const [from,to] of [[a,b],[b,a]]){
    if(!related.has(from)) related.set(from,new Set());
    related.get(from)!.add(to);
  }
}
for(const e of entries){
  const k=keyOf(e);
  if(e.group!=='problem') e.data.problems.forEach(id=>connect(k,'problem/'+id));
  if(e.group==='algorithm') e.data.structures.forEach(id=>connect(k,'stl/'+id));
  if(e.group==='problem'){
    e.data.stl.forEach(id=>connect(k,'stl/'+id));
    e.data.algorithms.forEach(id=>connect(k,'algorithm/'+id));
    const linked: Record<string,string>={'二叉树':'binary-tree','二叉搜索树':'bst','图':'graph','并查集':'dsu','前缀树':'trie','Trie':'trie'};
    e.data.structures.forEach(name=>{if(linked[name]) connect(k,'stl/'+linked[name]);});
  }
}
export const relations = (e:Entry) => [...(related.get(keyOf(e))||[])].map(k=>byKey.get(k)!);
const norm = (s:string) => s.toLowerCase().normalize('NFKC').replace(/[\s_\-:]/g,'');
function words(e:Entry){
  if(e.group==='problem') return [String(e.data.id), e.data.slug, ...e.data.structures, ...e.data.stl,...(e.data.techniques||[])];
  return [e.data.id,...e.data.aliases,...(e.group==='stl'?e.data.apis.map(x=>x.name):[])];
}
function near(a:string,b:string){
  if(a.length<3 || Math.abs(a.length-b.length)>1) return false;
  let i=0,j=0,d=0;
  while(i<a.length && j<b.length){
    if(a[i]===b[j]){i++;j++;continue;}
    if(++d>1) return false;
    if(a.length>=b.length)i++;
    if(b.length>=a.length)j++;
  }
  return d+(a.length-i)+(b.length-j)<=1;
}
const index = entries.map(entry=>({entry,n:norm(entry.data.name),cat:norm(entry.data.category),w:words(entry).map(norm),body:norm(summary(entry))}));
export function search(query:string):Entry[]{
  const q=norm(query.trim()); if(!q) return entries;
  const scores=new Map<string,number>();
  for(const {entry,n,cat,w,body} of index){
    const score=n===q?100:w.includes(q)?92:n.includes(q)?85:w.some(x=>x.includes(q))?75:cat.includes(q)?60:body.includes(q)?44:[n,...w].some(x=>near(q,x))?35:0;
    if(score) scores.set(keyOf(entry),score);
  }
  for(const [k,s] of [...scores]){
    if(s<75)continue;
    for(const other of related.get(k)||[]) scores.set(other,Math.max(scores.get(other)||0,s/4));
  }
  return entries.filter(e=>scores.has(keyOf(e))).sort((a,b)=>scores.get(keyOf(b))!-scores.get(keyOf(a))!);
}
