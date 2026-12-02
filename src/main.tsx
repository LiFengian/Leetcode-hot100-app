import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { byKey, groupLabel, href, keyOf, search } from './catalog';
import type { Group } from './catalog';
import { BrandMark, Icon } from './icons';
import type { IconName } from './icons';
import { Dashboard } from './Dashboard';
import { CatalogPage, DetailPage, Records, Missing } from './Pages';
import { Empty, EntryRow } from './components';
import { useLearning } from './store';
import type { Tracker } from './store';
import { useOffline } from './offline';
import './style.css';

const nav: {id:string;label:string;mobile:string;icon:IconName}[] = [
  {id:'',label:'学习工作台',mobile:'首页',icon:'dashboard'},
  {id:'stl',label:'STL 速查',mobile:'STL',icon:'book'},
  {id:'algorithm',label:'算法知识库',mobile:'算法',icon:'flow'},
  {id:'problem',label:'Hot100 题库',mobile:'题库',icon:'problem'},
  {id:'records',label:'学习记录',mobile:'记录',icon:'record'},
];
const suggestions=['unordered_map','小顶堆','滑动窗口','DFS','两数之和'];
function SearchDialog({initial,close,tracker}:{initial:string;close:()=>void;tracker:Tracker}){
  const [query,setQuery]=useState(initial),[group,setGroup]=useState<Group|''>('');
  const dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    const d=dialog.current;
    if(!d)return;
    d.showModal();input.current?.focus();
    return ()=>{d.close();};
  },[]);
  const results=query.trim()?search(query).filter(e=>!group||e.group===group):[];
  return <dialog aria-labelledby="search-title" ref={dialog} className="search-dialog" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}}>
    <div className="search-dialog-inner">
      <div className="search-dialog-title"><h2 id="search-title">全局搜索</h2><button className="icon-button" aria-label="关闭搜索" onClick={close}><Icon name="x"/></button></div>
      <label className="dialog-input"><Icon name="search" size={21}/><input ref={input} autoComplete="off" value={query} placeholder="搜索知识、模板或题目…" aria-label="全局搜索关键词" onChange={e=>setQuery(e.target.value)}/>{query&&<button aria-label="清空关键词" onClick={()=>{setQuery('');input.current?.focus();}}><Icon name="x" size={16}/></button>}</label>
      <div className="search-tabs" aria-label="搜索结果分类">{(['','stl','algorithm','problem'] as const).map(g=><button key={g} aria-pressed={g===group} onClick={()=>setGroup(g)}>{g?groupLabel[g]:'全部'}</button>)}</div>
      <div className="search-results" onClick={e=>{if((e.target as HTMLElement).closest('a'))close();}}>
      {!query.trim()?<div className="search-examples"><p>试试这些关键词</p><div className="chips">{suggestions.map(s=><button key={s} onClick={()=>setQuery(s)}>{s}</button>)}</div></div>:results.length?<><div className="result-count">{results.length} 项结果</div>{results.map(e=><EntryRow key={keyOf(e)} entry={e} tracker={tracker} meta={groupLabel[e.group]+' · '+e.data.category}/>)}</>:<Empty title="未找到相关内容">试试其他关键词或切换结果分类。</Empty>}
      </div>
    </div>
  </dialog>;
}
function App(){
  const [path,setPath]=useState(()=>location.hash.startsWith('#/')?location.hash.slice(2):'');
  const [searchTerm,setSearchTerm]=useState<string|null>(null);
  const tracker=useLearning(),offline=useOffline();
  const [systemDark,setSystemDark]=useState(()=>matchMedia('(prefers-color-scheme: dark)').matches);
  const dark=tracker.saved.theme==='system'?systemDark:tracker.saved.theme==='dark';
  useEffect(()=>{
    const onHash=()=>setPath(location.hash.startsWith('#/')?location.hash.slice(2):'');
    window.addEventListener('hashchange',onHash);return ()=>window.removeEventListener('hashchange',onHash);
  },[]);
  useEffect(()=>{
    const m=matchMedia('(prefers-color-scheme: dark)'), change=(e:MediaQueryListEvent)=>setSystemDark(e.matches);
    m.addEventListener('change',change);return ()=>m.removeEventListener('change',change);
  },[]);
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';},[dark]);
  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearchTerm(s=>s===null?'':null);}};
    window.addEventListener('keydown',onKey);return ()=>window.removeEventListener('keydown',onKey);
  },[]);
  const [root,section]=path.split('/');
  const entry=byKey.get(path);
  const editVisit=useRef(tracker.visit);
  editVisit.current=tracker.visit;
  useEffect(()=>{
    window.scrollTo(0,0);
    if(entry)editVisit.current(path);
    const label=entry?.data.name||nav.find(x=>x.id===root)?.label||'算法学习工作台';
    document.title=label+' · Hot100 Lab';
  },[path,entry,root]);
  function openSearch(q=''){setSearchTerm(q);}
  const sideLink=(id:string,label:string,icon:IconName)=><a key={id} href={href(id)} aria-current={(id.includes('/')?path===id:root===id)?'page':undefined}><Icon name={icon} size={19}/><span>{label}</span></a>;
  return <div className="app-shell">
    <a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus();}}>跳到主要内容</a>
    <aside className="sidebar"><a className="brand" href={href('')}><BrandMark/><span><strong>Hot100 Lab</strong><small>C++ 算法速查助手</small></span></a>
      <nav className="side-nav" aria-label="主导航"><div className="nav-label">工作区</div>{nav.map(x=>sideLink(x.id,x.label,x.icon))}<div className="nav-label nav-label-secondary">个人空间</div>{sideLink('records/favorites','我的收藏','bookmark')}{sideLink('records/recent','最近学习','history')}</nav>
      <div className="sidebar-footer"><span className="offline-icon"><Icon name="laptop" size={17}/></span><span><strong>{offline==='ready'?'离线可用':offline==='preparing'?'正在缓存知识…':'本地学习空间'}</strong><small>学习记录保存在本机</small></span></div>
    </aside>
    <div className="workspace">
      <header className="topbar"><a href={href('')} className="mobile-brand"><BrandMark/><strong>Hot100 Lab</strong></a><div className="breadcrumbs"><Icon name="dashboard" size={16}/><span>工作台</span><Icon name="chevron" size={13}/><strong>{nav.find(x=>x.id===root)?.label||'知识详情'}</strong></div><div className="top-actions"><span className="top-date"><Icon name="calendar" size={16}/>{new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'short'}).format(new Date())}</span>{offline==='ready'&&<span className="mobile-offline" role="status"><Icon name="cloud" size={16}/><span>离线可用</span></span>}<button className="icon-button top-search" aria-label="全局搜索" onClick={()=>openSearch()}><Icon name="search" size={19}/></button><button className="icon-button" aria-label={dark?'切换浅色模式':'切换深色模式'} onClick={()=>tracker.theme(dark?'light':'dark')}><Icon name={dark?'sun':'moon'} size={19}/></button></div></header>
      <main className="content" id="main" tabIndex={-1}>
        {tracker.error&&<div role="alert" className="storage-alert">当前浏览器暂时无法写入本机存储。</div>}
        {entry?<DetailPage key={path} entry={entry} tracker={tracker}/>:!path?<Dashboard tracker={tracker} openSearch={openSearch}/>:root==='records'?<Records key={section} tab={section} tracker={tracker}/>:((root==='stl'||root==='algorithm'||root==='problem')&&!section)?<CatalogPage key={root} group={root} tracker={tracker}/>:<Missing/>}
      </main>
      <nav className="bottom-nav" aria-label="主导航">{nav.map(x=><a href={href(x.id)} key={x.id} aria-current={root===x.id?'page':undefined}><Icon name={x.icon} size={21}/><span>{x.mobile}</span></a>)}</nav>
    </div>
    {searchTerm!==null&&<SearchDialog initial={searchTerm} close={()=>setSearchTerm(null)} tracker={tracker}/>}
  </div>;
}
createRoot(document.getElementById('root')!).render(<App/>);
