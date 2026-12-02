import { useState } from 'react';
import type { ReactNode } from 'react';
import { byKey, entries, entriesOf, groupIcon, groupLabel, href, keyOf, relations, summary } from './catalog';
import type { Entry, Group } from './catalog';
import { Icon } from './icons';
import { CodeBlock, Empty, EntryRow, StatusBadge } from './components';
import { blank, statuses } from './store';
import type { Status, Tracker } from './store';

function Heading({children,description}:{children:ReactNode;description:string}){
  return <header className="page-heading"><h1>{children}</h1><p>{description}</p></header>;
}
function Select({label,value,onChange,children}:{label:string;value:string;onChange:(v:string)=>void;children:ReactNode}){
  return <label className="select-wrap"><span className="sr-only">{label}</span><select value={value} onChange={e=>onChange(e.target.value)}>{children}</select><Icon name="down" size={15}/></label>;
}
export function CatalogPage({group,tracker}:{group:Group;tracker:Tracker}){
  const [category,setCategory]=useState(''),[difficulty,setDifficulty]=useState(''),[query,setQuery]=useState('');
  const collection=entriesOf(group);
  const categories=[...new Set(collection.map(e=>e.data.category))];
  const q=query.trim().toLowerCase();
  const results=collection.filter(e=>(!category||e.data.category===category)&&(!difficulty||e.group==='problem'&&e.data.difficulty===difficulty)&&(!q||[e.data.name,String(e.data.id),e.data.category,summary(e),...(e.group!=='problem'?e.data.aliases:e.data.stl)].some(s=>s.toLowerCase().includes(q))));
  const description={stl:'查阅 18 个数据结构与 STL 条目，掌握常用 API、时间复杂度和 C++17 写法。',algorithm:'从解题步骤到 C++17 代码，查阅 15 种算法思想与实用模板。',problem:'按力扣 Hot100 分类查题，追踪每题的掌握状态与关联知识。'};
  return <><Heading description={description[group]}>{group==='stl'?'STL 速查手册':group==='algorithm'?'算法知识库':'Hot100 题目索引'}</Heading>
    <div className="catalog-layout"><aside className="catalog-sidebar"><h2>按分类浏览</h2><button className={!category?'selected':''} onClick={()=>setCategory('')}><span>全部条目</span><small>{collection.length}</small></button>{categories.map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}><span>{c}</span><small>{collection.filter(e=>e.data.category===c).length}</small></button>)}</aside>
    <div className="catalog-content"><div className="filters"><label className="local-search"><Icon name="search" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="在此模块搜索…" aria-label="在此模块搜索"/></label><div className="mobile-category"><Select label="知识分类" value={category} onChange={setCategory}><option value="">全部分类</option>{categories.map(c=><option key={c}>{c}</option>)}</Select></div>{group==='problem'&&<Select label="题目难度" value={difficulty} onChange={setDifficulty}><option value="">全部难度</option>{['简单','中等','困难'].map(v=><option key={v}>{v}</option>)}</Select>}</div>
    <div className="result-count" aria-live="polite">{results.length} {group==='problem'?'道题目':'个条目'}</div>
    {results.length===0?<Empty title="没有符合条件的条目">试试其他关键词或分类。</Empty>:group==='problem'?<div className="panel problem-list">{results.map(e=>e.group==='problem'&&<EntryRow key={keyOf(e)} entry={e} tracker={tracker} meta={e.data.category+' · '+e.data.difficulty}/>)}</div>:<div className="concept-grid">{results.map(e=><a className="concept-card" key={keyOf(e)} href={href(keyOf(e))}><span className="concept-top"><span className={'row-icon '+group}><Icon name={groupIcon[group]} size={20}/></span><StatusBadge status={tracker.saved.items[keyOf(e)]?.status||'未学习'}/></span><h2>{e.data.name}</h2><p>{summary(e)}</p><span className="concept-bottom">{e.data.category}<Icon name="chevron" size={15}/></span></a>)}</div>}
    </div></div></>;
}
function Section({title,children,id}:{title:string;children:ReactNode;id?:string}){return <section className="doc-section" id={id}><h2>{title}</h2>{children}</section>}
function List({items,ordered=false}:{items:string[];ordered?:boolean}){const Tag=ordered?'ol':'ul';return <Tag>{items.map(s=><li key={s}>{s}</li>)}</Tag>}
function Chips({items}:{items:Entry[]}){return items.length>0&&<div className="chips">{items.map(e=><a key={keyOf(e)} href={href(keyOf(e))}>{e.group==='problem'?e.data.id+' · ':''}{e.data.name}<Icon name="chevron" size={13}/></a>)}</div>;}
export function DetailPage({entry,tracker}:{entry:Entry;tracker:Tracker}){
  const k=keyOf(entry),row=tracker.saved.items[k]||blank,related=relations(entry);
  const relatedProblems=related.filter(e=>e.group==='problem');
  const linkedStl=related.filter(e=>e.group==='stl'),linkedAlgorithms=related.filter(e=>e.group==='algorithm');
  const structureLinks=entry.group==='problem'?linkedStl.filter(e=>e.group==='stl'&&['binary-tree','bst','graph','dsu','trie','monotonic-stack','monotonic-queue'].includes(e.data.id)):[];
  const structureNames=entry.group==='problem'?entry.data.structures:[];
  return <><a className="back-link" href={href(entry.group)}><Icon name="back" size={15}/>{groupLabel[entry.group]}</a>
    <div className="detail-head"><div><div className="detail-meta"><span>{entry.data.category}</span>{entry.group==='problem'&&<span className={'difficulty d-'+entry.data.difficulty}>{entry.data.difficulty} · #{entry.data.id}</span>}{entry.group==='stl'&&<span>{entry.data.kind}</span>}</div><h1>{entry.data.name}</h1>{entry.group!=='problem'&&<p>{entry.data.summary}</p>}</div><button aria-pressed={row.favorite} className={'button '+(row.favorite?'is-favorite':'')} onClick={()=>tracker.edit(k,{favorite:!row.favorite})}><Icon name="bookmark" size={18}/>{row.favorite?'已收藏':'收藏'}</button></div>
    <div className="detail-layout"><article className="doc">
      {entry.group==='stl'&&<>
        <Section title="基本概念"><p>{entry.data.concept}</p></Section>
        <Section title="使用场景"><List items={entry.data.scenarios}/></Section>
        <Section title="声明与初始化"><CodeBlock code={entry.data.declaration} title="C++17 声明"/></Section>
        <Section title="常用 API 与时间复杂度"><div className="table-scroll" tabIndex={0} aria-label="API 表格"><table><thead><tr><th>API</th><th>用途</th><th>时间复杂度</th></tr></thead><tbody>{entry.data.apis.map(a=><tr key={a.name}><td><code>{a.name}</code></td><td>{a.description}</td><td>{a.complexity}</td></tr>)}</tbody></table></div></Section>
        <Section title="完整示例"><CodeBlock code={entry.data.code}/></Section>
        <Section title="常见错误"><List items={entry.data.pitfalls}/></Section>
      </>}
      {entry.group==='algorithm'&&<>
        <Section title="核心思想"><p>{entry.data.summary}</p></Section>
        <Section title="适用场景"><List items={entry.data.scenarios}/></Section>
        <Section title="解题步骤"><List items={entry.data.steps} ordered/></Section>
        <Section title="C++ 模板"><CodeBlock code={entry.data.code} title="C++17 模板"/></Section>
        <Section title="复杂度"><dl className="complexity"><div><dt>时间复杂度</dt><dd>{entry.data.time}</dd></div><div><dt>空间复杂度</dt><dd>{entry.data.space}</dd></div></dl></Section>
      </>}
      {entry.group==='problem'&&<><Section title="涉及的数据结构"><div className="chips">{structureNames.map(name=>{
        const link=structureLinks.find(e=>e.data.name===name);
        return link?<a key={name} href={href(keyOf(link))}>{name}<Icon name="chevron" size={13}/></a>:<span key={name}>{name}</span>;
      })}</div><Chips items={structureLinks.filter(e=>!structureNames.includes(e.data.name))}/></Section>
        <Section title="涉及的 STL">{entry.data.stl.length?<Chips items={entry.data.stl.map(id=>byKey.get('stl/'+id)).filter((e):e is Entry=>!!e)}/>:<p>此题的常用解法可直接使用节点、下标或基本类型。</p>}</Section>
        <Section title="算法思想与技巧"><Chips items={linkedAlgorithms}/>{entry.data.techniques?.length?<div className="chips">{entry.data.techniques.map(t=><span key={t}>{t}</span>)}</div>:null}</Section>
        <Section title="原题"><a className="button" href={'https://leetcode.cn/problems/'+entry.data.slug+'/'} rel="noreferrer" target="_blank">在力扣打开题目<Icon name="external" size={16}/></a></Section></>}
      {entry.group!=='problem'&&<Section title="关联 Hot100 题目">{relatedProblems.length?<Chips items={relatedProblems}/>:<p>这项知识可用于复习同类问题，Hot100 题单无直接对应题目。</p>}</Section>}
      {entry.group==='algorithm'&&linkedStl.length>0&&<Section title="关联数据结构与 STL"><Chips items={linkedStl}/></Section>}
      {entry.group==='stl'&&linkedAlgorithms.length>0&&<Section title="关联算法模板"><Chips items={linkedAlgorithms}/></Section>}
    </article><aside className="personal panel"><h2><Icon name="record" size={19}/> 学习状态</h2><div className="status-options" aria-label="学习状态">{statuses.map(status=><button key={status} aria-pressed={row.status===status} className={row.status===status?'selected':''} onClick={()=>tracker.edit(k,{status})}>{status}</button>)}</div><label htmlFor="note"><Icon name="note" size={17}/> 个人笔记</label><textarea id="note" rows={6} placeholder="记下解题思路、易错点或复习计划…" value={row.note} onChange={e=>tracker.edit(k,{note:e.target.value})}/><small role="status">{tracker.error?'本机存储不可用':'自动保存到此浏览器'}</small></aside></div></>;
}
const recordTabs=[['stl','数据结构'],['algorithm','算法模板'],['problem','Hot100 题目'],['favorites','收藏夹'],['notes','个人笔记'],['recent','最近学习']];
export function Records({tab,tracker}:{tab:string;tracker:Tracker}){
  const [filter,setFilter]=useState('');
  const {items}=tracker.saved;
  const active=recordTabs.some(([id])=>id===tab)?tab:'stl';
  const tracked=(active==='stl'||active==='algorithm'||active==='problem');
  const results=entries.filter(e=>{
    const row=items[keyOf(e)]||blank;
    if(tracked)return e.group===active&&(!filter||row.status===filter);
    return active==='favorites'?row.favorite:active==='notes'?row.note.trim():row.lastRead>0;
  });
  if(!tracked)results.sort((a,b)=>items[keyOf(b)].lastRead-items[keyOf(a)].lastRead);
  return <><Heading description="回顾学习进度、收藏和笔记。记录自动保存在当前浏览器。">学习记录</Heading><div className="tabs" aria-label="学习记录分类">{recordTabs.map(([id,n])=><a key={id} href={href('records/'+id)} aria-current={active===id?'page':undefined}>{n}</a>)}</div>
    <div className="record-header"><h2>{recordTabs.find(x=>x[0]===active)![1]} <small>{results.length} 项</small></h2>{tracked&&<Select label="掌握状态" value={filter} onChange={setFilter}><option value="">全部状态</option>{statuses.map(s=><option key={s}>{s}</option>)}</Select>}</div>
    {results.length?<div className="panel problem-list">{results.map(e=><EntryRow key={keyOf(e)} entry={e} tracker={tracker} notes={active==='notes'}/>)}</div>:<Empty title={active==='favorites'?'还没有收藏':active==='notes'?'还没有笔记':active==='recent'?'还没有阅读记录':'没有符合筛选条件的条目'}><a className="text-link" href={href('stl')}>浏览 STL 速查</a></Empty>}</>;
}
export function Missing(){return <Empty title="找不到此条目"><a className="text-link" href={href('')}>返回工作台</a></Empty>;}
