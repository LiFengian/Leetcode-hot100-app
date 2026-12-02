import { byKey, entriesOf, href, keyOf } from './catalog';
import { Icon } from './icons';
import type { IconName } from './icons';
import { WorkbenchDiagram, LibraryDiagram } from './Diagrams';
import { EntryRow } from './components';
import { today } from './store';
import type { Tracker } from './store';

function Metric({icon,tone,label,count,total,unit,caption,to}:{icon:IconName;tone:string;label:string;count:number;total:number;unit:string;caption:string;to:string}){
  const percent=Math.min(100,Math.round(count*100/total));
  return <a className={'metric '+tone} href={href(to)}><div className="metric-top"><span className="metric-icon"><Icon name={icon} size={18}/></span><span>{label}</span></div><div className="metric-amount"><b>{count}</b><span>/ {total} {unit}</span></div><div className="track"><i style={{width:percent+'%'}}/></div><div className="metric-caption"><span>{caption}</span><span>{percent}%</span></div></a>;
}
function LibraryCard({algo=false}:{algo?:boolean}){
  return <a className={'library-card '+(algo?'purple':'blue')} href={href(algo?'algorithm':'stl')}><LibraryDiagram algorithm={algo}/><div className="library-body"><span className="library-count"><Icon name={algo?'flow':'layers'} size={15}/>{algo?'15 种算法思想':'18 个知识条目'}</span><h3>{algo?'算法知识库':'STL 速查手册'}</h3><p>{algo?'理解解题思路，查阅 C++ 算法模板。':'查阅容器、常用 API 与操作复杂度。'}</p><div className="library-tags">{(algo?['双指针','滑动窗口','动态规划']:['vector','unordered_map','stack']).map(s=><span key={s}>{s}</span>)}</div></div><span className="open-circle"><Icon name="chevron" size={15}/></span></a>;
}
export function Dashboard({tracker,openSearch}:{tracker:Tracker;openSearch:(q?:string)=>void}){
  const {items}=tracker.saved;
  const mastered=(g:'stl'|'problem')=>entriesOf(g).filter(e=>items[keyOf(e)]?.status==='已掌握').length;
  const learned=tracker.saved.day===today()?tracker.saved.visited.length:0;
  const recent=Object.keys(items).filter(k=>byKey.has(k)&&items[k].lastRead>0).sort((a,b)=>items[b].lastRead-items[a].lastRead).slice(0,3);
  const favs=Object.keys(items).filter(k=>byKey.has(k)&&items[k].favorite).sort((a,b)=>items[b].lastRead-items[a].lastRead).slice(0,3);
  return <>
    <section className="hero"><WorkbenchDiagram/><div className="hero-copy"><div className="hero-kicker"><Icon name="terminal" size={14}/> C++17 <i/> LEETCODE HOT 100</div><h1>算法学习工作台</h1><p>速查 STL 与算法模板，掌握 Hot100 的每个知识点。</p><button className="hero-search" onClick={()=>openSearch()}><Icon name="search" size={19}/><span>搜索 STL、算法模板、Hot100 题目…</span><kbd>⌘ K</kbd></button><div className="hot-search"><span>热门搜索</span>{['vector','滑动窗口','两数之和'].map(s=><button key={s} onClick={()=>openSearch(s)}>{s}</button>)}</div></div></section>
    <div className="section-heading"><h2>学习概览</h2><a className="text-link" href={href('records')}>学习记录 <Icon name="chevron" size={13}/></a></div>
    <div className="metrics"><Metric icon="flame" tone="orange" label="今日学习" count={learned} total={3} unit="项" caption="每日阅读目标" to="records/recent"/><Metric icon="layers" tone="blue" label="STL 掌握进度" count={mastered('stl')} total={entriesOf('stl').length} unit="项" caption="已掌握知识条目" to="records/stl"/><Metric icon="target" tone="teal" label="Hot100 刷题进度" count={mastered('problem')} total={entriesOf('problem').length} unit="题" caption="已掌握题目" to="records/problem"/></div>
    <div className="section-heading"><h2>知识导航</h2></div><div className="library-grid"><LibraryCard/><LibraryCard algo/></div>
    <div className="activity-grid"><section className="panel"><div className="panel-title"><h2><Icon name="history" size={19}/>最近学习</h2><a className="text-link" href={href('records/recent')}>查看全部 <Icon name="chevron" size={13}/></a></div>
      {recent.length?recent.map(k=><EntryRow key={k} entry={byKey.get(k)!} tracker={tracker}/>):<><p className="panel-hint">从这两个知识点开始，阅读记录会保存在这里。</p>{['stl/vector','algorithm/two-pointers'].map(k=><EntryRow key={k} entry={byKey.get(k)!} tracker={tracker}/>)}</>}
    </section><section className="panel"><div className="panel-title"><h2><Icon name="bookmark" size={18}/>我的收藏</h2><a className="text-link" href={href('records/favorites')}>查看全部 <Icon name="chevron" size={13}/></a></div>{favs.length?favs.map(k=><EntryRow key={k} entry={byKey.get(k)!} tracker={tracker}/>):<div className="favorite-empty"><span><Icon name="bookmark" size={23}/></span><p>还没有收藏内容</p><small>在知识详情中点「收藏」，方便下次复习。</small></div>}</section></div>
  </>;
}
