// Axonometric diagrams share the same projection on all three illustrations.
type Point = [number,number,number];
function iso([x,y,z]:Point){return [x-y,(x+y)*.48-z];}
const points=(...p:Point[])=>p.map(x=>iso(x).join(',')).join(' ');
function Block({x=0,y=0,z=0,w=30,d=w,h=11,tone=0}:{x?:number;y?:number;z?:number;w?:number;d?:number;h?:number;tone?:number}){
  const colors=[['#b6cfff','#80a7fa','#5c8deb','#477edc'],['#e2edff','#bdd5ff','#a6c3fa','#86a8e5'],['#497df1','#3064dc','#2456c1','#2a5dc9'],['#ebe3ff','#c9b5f5','#b39ae6','#936ccf']][tone];
  const a:Point=[x,y,z+h],b:Point=[x+w,y,z+h],c:Point=[x+w,y+d,z+h],e:Point=[x,y+d,z+h];
  return <g stroke={colors[3]} strokeWidth="1.15" strokeLinejoin="round"><polygon points={points(e,c,[x+w,y+d,z],[x,y+d,z])} fill={colors[1]}/><polygon points={points(b,c,[x+w,y+d,z],[x+w,y,z])} fill={colors[2]}/><polygon points={points(a,b,c,e)} fill={colors[0]}/></g>;
}
export function WorkbenchDiagram(){
  // A small array, a stack and a linked node connected on an isometric grid.
  return <svg className="workbench-diagram" viewBox="0 0 380 235" aria-hidden="true" fill="none">
    <defs><pattern id="hero-grid" width="42" height="20.16" patternUnits="userSpaceOnUse"><path d="M0 0 42 20.16M42 0 0 20.16" stroke="#aecaf6" strokeWidth=".75"/></pattern><radialGradient id="grid-fade"><stop offset="40%" stopColor="white"/><stop offset="100%" stopColor="black"/></radialGradient><mask id="grid-mask"><ellipse cx="190" cy="124" rx="197" ry="118" fill="url(#grid-fade)"/></mask></defs>
    <rect width="380" height="235" fill="url(#hero-grid)" mask="url(#grid-mask)"/>
    <g transform="translate(179 127)">
      <g stroke="#6292e0" strokeWidth="1.6" strokeLinejoin="round">
        <polyline points={points([-74,9,0],[-21,9,0],[-21,-23,0],[18,-23,0])}/>
        <polyline points={points([35,-23,0],[78,-23,0],[78,3,0],[106,3,0])}/>
        <polyline points={points([28,15,0],[28,73,0],[-18,73,0])} strokeDasharray="4 4"/>
      </g>
      <g transform="translate(-103 -14)"><Block w={20} h={17} tone={1}/><Block x={23} w={20} h={17} tone={0}/><Block x={46} w={20} h={17} tone={2}/></g>
      <g transform="translate(98 17)"><Block w={24} h={20} tone={1}/><Block w={24} z={23} h={7} tone={0}/></g>
      <g transform="translate(-4 -6)">
        <Block w={58} h={10} tone={1}/><Block x={2} y={2} w={54} z={16} h={11} tone={0}/><Block x={2} y={2} w={54} z={33} h={11} tone={2}/><Block x={2} y={2} w={54} z={51} h={11} tone={0}/>
        <polygon points={points([14,14,62.5],[44,14,62.5],[44,44,62.5],[14,44,62.5])} fill="#d9e8ff" stroke="#739deb"/>
        <path d="m-11 -35 0 5 8 .2 M11 -35l-.2-5-8-.2 M-1 -31l3-10" stroke="#3264c1" strokeWidth="2.3" strokeLinecap="round"/>
      </g>
      <g transform="translate(-83 51)"><Block w={13} h={12} tone={1}/></g>
      <g fill="#ecf4ff" stroke="#89a9df" strokeWidth="1.5"><ellipse cx="-101" cy="-31" rx="3" ry="1.7"/><ellipse cx="109" cy="57" rx="3" ry="1.7"/></g>
    </g>
  </svg>;
}
export function LibraryDiagram({algorithm=false}:{algorithm?:boolean}){
  if(algorithm) return <svg className="library-diagram" aria-hidden="true" viewBox="0 0 135 110" fill="none"><g transform="translate(75 44)" stroke="#ac8cd8" strokeWidth="1.7"><path d="M0 0v13L-36 30v9M0 13l35 17v8"/><g transform="translate(0 -4)"><Block w={14} h={14} tone={3}/></g><g transform="translate(-36 37)"><Block w={13} h={12} tone={3}/></g><g transform="translate(35 37)"><Block w={13} h={12} tone={3}/></g></g></svg>;
  return <svg className="library-diagram" aria-hidden="true" viewBox="0 0 135 110"><g transform="translate(74 57)"><Block w={32} h={7} tone={1}/><Block w={32} z={12} h={8} tone={0}/><Block w={32} z={26} h={7} tone={1}/><g stroke="#739ce8" strokeWidth="2" strokeLinecap="round"><polyline points={points([7,7,34],[23,7,34])}/><polyline points={points([7,13,34],[20,13,34])}/><polyline points={points([7,19,34],[15,19,34])}/></g></g></svg>;
}
