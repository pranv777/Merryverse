import type {Template,Orientation} from './templates';
import ExtraCardDecorations from './ExtraCardDecorations';
import NewYearDecorations from './NewYearDecorations';

function Holly({x,y,rotate=0}:{x:number;y:number;rotate?:number}){
  return <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <path d="M0 0Q-25-28-64-17q18 0 9-17 14 12 18-5 7 19 19 11Q-17-7 0 0Z" fill="#427659" stroke="#bba668" strokeWidth=".7"/>
    <path d="M0 0Q-5-30 20-57q-6 19 9 16-12 10 1 19-18 0-15 13Q3-16 0 0Z" fill="#295f48" stroke="#bba668" strokeWidth=".7"/>
    {[-1,1].map(side=><g key={side} transform={`rotate(${side*40})`}><path d="M0 0 0-60" stroke="#c6a865" strokeWidth="1"/>
      {Array.from({length:8},(_,i)=><path key={i} d={`M0 ${-5-i*6}l${12-i} -13M0 ${-5-i*6}l${i-12} -13`} stroke="#568365" strokeWidth="2"/>)}</g>)}
    {[[-6,-5],[6,-3],[0,7]].map(([cx,cy],i)=><g key={i}><circle cx={cx} cy={cy} r="6" fill="#bd3940"/><circle cx={cx-1.5} cy={cy-2} r="1.5" fill="#f69b82"/></g>)}
  </g>;
}
function PaperStar({x,y,size=18,fill='var(--card-gold)'}:{x:number;y:number;size?:number;fill?:string}){
  return <g transform={`translate(${x} ${y}) scale(${size/20})`}>
    <path d="m0-20 5.8 12 13.2 1.8-9.5 9.3 2.3 13.2L0 10l-11.8 6.3 2.3-13.2-9.5-9.3 13.2-1.8Z" fill={fill}/>
    <path d="M0-20V10M-19-6.2 0 0l19-6.2M-11.8 16.3 0 0l11.8 16.3" stroke="var(--card-bg)" strokeWidth=".8" opacity=".45"/>
    <circle r="1.8" fill="#fff4c7"/>
  </g>;
}
export default function CardDecorations({layout,orientation}:{layout:Template['layout'];orientation:Orientation}){
  if(['fireworks','confetti','midnight'].includes(layout))return <NewYearDecorations layout={layout} orientation={orientation}/>;
  if(['wreath','postage','village','snowflake','gift'].includes(layout))return <ExtraCardDecorations layout={layout} orientation={orientation}/>;
  if(orientation==='landscape')return <svg className={`card-decorations decorations-${layout}`} viewBox="0 0 400 300" aria-hidden="true">
    {(layout==='classic'||layout==='holly')&&<>
      <rect x="9" y="9" width="382" height="282" rx="2" fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
      <rect x="13" y="13" width="374" height="274" fill="none" stroke="var(--card-gold)" strokeWidth=".4"/>
      <path d="M232 173h140l-8 32 8 32H232l8-32Z" fill="var(--card-gold)"/>
      <rect x="239" y="172" width="127" height="66" rx="2" fill="#f6e7c3" stroke="#b8893a"/>
      {layout==='holly'&&<>
        <g transform="translate(0 0) scale(.7)"><Holly x={48} y={38} rotate={-20}/></g>
        <g transform="translate(400 0) scale(.7)"><Holly x={-40} y={38} rotate={100}/></g>
        <g transform="translate(0 300) scale(.7)"><Holly x={44} y={-30} rotate={-110}/></g>
        <g transform="translate(400 300) scale(.7)"><Holly x={-40} y={-30} rotate={160}/></g>
      </>}
      {layout==='classic'&&<>
        <path d="M224 65q-12 15 0 30t0 30m0 6q-12 15 0 30t0 30m0 6q-12 15 0 30t0 30" fill="none" stroke="var(--card-gold)" strokeWidth=".6"/>
        <PaperStar x={300} y={45} size={9}/>
      </>}
    </>}
    {layout==='lanterns'&&<>
      <path d="M-5 10Q200 49 405 10" fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
      {[30,100,180,260,350].map((x,i)=>{const y=[31,45,36,42,30][i];return <g key={x}><path d={`M${x} 0v${y}`} stroke="var(--card-gold)" strokeWidth=".7"/><PaperStar x={x} y={y} size={i%2?11:17} fill={i%2?'#da7261':'var(--card-gold)'}/></g>})}
      <path d="M-5 271Q200 306 405 271" fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
      {Array.from({length:21},(_,i)=>{const t=(i+.5)/21;return <circle key={i} cx={t*400} cy={271+70*t*(1-t)} r="1.8" fill="#ffe8a8"/>})}
    </>}
    {layout==='polaroid'&&<>
      {[[23,40],[376,31],[26,267],[369,270]].map(([x,y],i)=><g key={i}><path d={`M${x-5} ${y}h10m-5-5v10`} stroke="var(--card-gold)" strokeWidth="1.2"/><circle cx={x+9} cy={y-8} r="1.2" fill="var(--card-gold)"/></g>)}
      <path d="M364 58q-20-8-19 5t22 12" fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
    </>}
    {layout==='ornaments'&&<>
      {[48,340,280].map((x,i)=>{const y=[39,41,24][i],r=[18,20,10][i];return <g key={x}>
        <path d={`M${x} 0v${y-r-6}`} stroke="var(--card-gold)" strokeWidth="1"/>
        <rect x={x-4} y={y-r-5} width="8" height="6" rx="1" fill="var(--card-gold)"/>
        <circle cx={x} cy={y} r={r} fill={i===1?'#bd3940':'var(--card-gold)'} stroke="#f5dda3" strokeWidth=".8"/>
        <path d={`M${x-r+3} ${y-4}q${r} 10 ${r*2-6} 0m${-r*2+6} 7q${r} 10 ${r*2-6} 0`} fill="none" stroke="#fff0cd" strokeWidth="1.2"/>
        <ellipse cx={x-r*.35} cy={y-r*.4} rx={r*.16} ry={r*.26} fill="#fff" opacity=".35"/>
      </g>})}
      <g transform="translate(130 254) scale(.65)"><path d="M0 0q-50-37-50-10t50 10q50-37 50-10T0 0m0 0-16 29 16-9 16 9Z" fill="#bd3940" stroke="#e7af7a" strokeWidth="1"/></g>
    </>}
  </svg>;
  return <svg className={`card-decorations decorations-${layout}`} viewBox="0 0 300 400" aria-hidden="true">
    {layout==='classic'&&<><rect x="9" y="9" width="282" height="382" fill="none" stroke="var(--card-gold)"/><rect x="14" y="14" width="272" height="372" fill="none" stroke="var(--card-gold)" strokeWidth=".5"/><path d="M58 342h184l-6 14 6 14H58l6-14Z" fill="#f6e7c3" stroke="var(--card-gold)"/></>}
    {layout==='holly'&&<>
      <rect x="9" y="9" width="282" height="382" rx="2" fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
      <rect x="13" y="13" width="274" height="374" fill="none" stroke="var(--card-gold)" strokeWidth=".4"/>
      <Holly x={48} y={35} rotate={-20}/><Holly x={252} y={35} rotate={100}/>
      <Holly x={44} y={373} rotate={-110}/><Holly x={256} y={373} rotate={160}/>
      <path d="M22 337h256l-12 16 12 16H22l12-16Z" fill="var(--card-gold)"/>
      <path d="M41 333h218v39H41Z" fill="#f6e7c3" stroke="#b8893a"/>
    </>}
    {layout==='lanterns'&&<>
      <path d="M-5 12Q150 65 305 12" fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
      {[25,75,150,225,275].map((x,i)=>{const y=[47,63,50,63,47][i];return <g key={x}><path d={`M${x} 0v${y}`} stroke="var(--card-gold)" strokeWidth=".7"/><PaperStar x={x} y={y} size={i%2?12:20} fill={i%2?'#da7261':'var(--card-gold)'}/></g>})}
      <path d="M-5 342Q150 399 305 342" fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
      {Array.from({length:16},(_,i)=>{const t=(i+.5)/16;return <circle key={i} cx={t*300} cy={342+114*t*(1-t)} r="2.3" fill="#ffe8a8"/>})}
    </>}
    {layout==='polaroid'&&<>
      {[[24,36],[266,73],[30,303],[276,330]].map(([x,y],i)=><g key={i}><path d={`M${x-6} ${y}h12m-6-6v12`} stroke="var(--card-gold)" strokeWidth="1.5"/><circle cx={x+11} cy={y-10} r="1.5" fill="var(--card-gold)"/></g>)}
      <path d="M228 12q-8 18 9 25t-3 24" fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
    </>}
    {layout==='ornaments'&&<>
      {[48,250,204].map((x,i)=>{const y=[61,68,34][i],r=[22,26,13][i];return <g key={x}>
        <path d={`M${x} 0v${y-r-7}`} stroke="var(--card-gold)" strokeWidth="1"/>
        <rect x={x-5} y={y-r-6} width="10" height="7" rx="1" fill="var(--card-gold)"/>
        <circle cx={x} cy={y} r={r} fill={i===1?'#bd3940':'var(--card-gold)'} stroke="#f5dda3" strokeWidth=".8"/>
        <path d={`M${x-r+3} ${y-5}q${r} 12 ${r*2-6} 0m${-r*2+6} 9q${r} 12 ${r*2-6} 0`} fill="none" stroke="#fff0cd" strokeWidth="1.5"/>
        <ellipse cx={x-r*.35} cy={y-r*.4} rx={r*.16} ry={r*.26} fill="#fff" opacity=".35"/>
      </g>})}
      <path d="M145 341q-50-37-50-10t50 10q50-37 50-10t-50 10m0 0-16 29 16-9 16 9Z" fill="#bd3940" stroke="#e7af7a" strokeWidth="1"/>
    </>}
  </svg>;
}
