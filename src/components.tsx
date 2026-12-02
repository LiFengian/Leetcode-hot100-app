import { useRef, useState } from 'react';
import { groupIcon, href, keyOf } from './catalog';
import type { Entry } from './catalog';
import { Icon } from './icons';
import { blank } from './store';
import type { Status, Tracker } from './store';

export function StatusBadge({status}:{status:Status}){return <span className={'status status-'+({'未学习':'new','学习中':'active','已掌握':'done'}[status])}>{status}</span>}
export function Empty({title,children}:{title:string;children?:React.ReactNode}){return <div className="empty"><strong>{title}</strong>{children&&<p>{children}</p>}</div>}
export function EntryRow({entry,tracker,meta,notes=false}:{entry:Entry;tracker:Tracker;meta?:string;notes?:boolean}){
  const k=keyOf(entry),row=tracker.saved.items[k]||blank;
  return <a className="entry-row" href={href(k)}><span className={'row-icon '+entry.group}><Icon name={groupIcon[entry.group]} size={19}/></span><span className="row-info"><strong>{entry.group==='problem'?entry.data.id+'. ':''}{entry.data.name}</strong><small>{notes?row.note:(meta||entry.data.category)}</small></span><StatusBadge status={row.status}/><Icon name="chevron" size={15}/></a>;
}
const syntax=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|^\s*#\s*\w+|\b(?:int|long|bool|char|double|void|size_t|auto|const|for|while|if|else|return|using|namespace|struct|class|public|private|template|typename|static|switch|case|break|continue|nullptr|true|false|unsigned|new|delete|vector|string|unordered_map|unordered_set|stack|queue|deque|priority_queue|map|set|list|pair|std)\b|\b\d+\b)/gm;
function Highlight({code}:{code:string}){
  return <>{code.split(syntax).map((s,i)=>i%2===0?s:<span key={i} className={'tok-'+(s.startsWith('/')?'comment':s.startsWith('"')||s.startsWith("'")?'str':/^\d/.test(s)?'num':s.trimStart().startsWith('#')?'pre':'key')}>{s}</span>)}</>;
}
export function CodeBlock({code,title='C++17 示例'}:{code:string;title?:string}){
  const [open,setOpen]=useState(true),[result,setResult]=useState('');
  const block=useRef<HTMLElement>(null);
  async function copy(){
    try{
      if(!navigator.clipboard?.writeText)throw Error();
      await navigator.clipboard.writeText(code);setResult('已复制');
    }catch{
      const field=document.createElement('textarea');field.value=code;
      field.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.append(field);field.select();field.setSelectionRange(0,code.length);
      let copied=false;try{copied=document.execCommand('copy');}catch{/* Selection fallback below. */}
      field.remove();setResult(copied?'已复制':'请选择并复制代码');
      if(!copied){setOpen(true);requestAnimationFrame(()=>{if(!block.current)return;const r=document.createRange();r.selectNodeContents(block.current);const s=getSelection();s?.removeAllRanges();s?.addRange(r);});}
    }
  }
  return <div className="codebox"><div className="codebar"><span><Icon name="code" size={16}/>{title}</span><div><button onClick={copy} aria-label={'复制'+title}><Icon name={result==='已复制'?'check':'copy'} size={15}/><span aria-live="polite">{result||'复制'}</span></button><button onClick={()=>setOpen(!open)} aria-expanded={open}>{open?'折叠':'展开'}</button></div></div>{open&&<pre><code ref={block}><Highlight code={code}/></code></pre>}</div>;
}
