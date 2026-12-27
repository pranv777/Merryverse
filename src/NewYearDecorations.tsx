import type {Template,Orientation} from './templates';
function Burst({x,y,r}:{x:number;y:number;r:number}){
  return <g transform={`translate(${x} ${y})`} stroke="var(--card-gold)" strokeLinecap="round" fill="none">
    {Array.from({length:16},(_,i)=><g key={i} transform={`rotate(${i*22.5})`}><path d={`M0 ${-r*.35}V${-r*.8}`} strokeWidth={i%2?'.7':'1.4'}/><circle cy={-r} r="1" fill="var(--card-gold)"/></g>)}
  </g>;
}
export default function NewYearDecorations({layout,orientation}:{layout:Template['layout'];orientation:Orientation}){
  const wide=orientation==='landscape',w=wide?400:300,h=wide?300:400;
  return <svg className={`card-decorations decorations-${layout}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
    {layout==='fireworks'&&<>
      <rect x="8" y="8" width={w-16} height={h-16} rx="5" fill="none" stroke="var(--card-gold)" strokeWidth=".6"/>
      <Burst x={wide?45:24} y={wide?37:24} r={wide?30:25}/><Burst x={w-22} y={wide?24:42} r={wide?25:32}/><Burst x={w-22} y={h-20} r={18}/>
      <path d={`M16 ${h-20}q${w/4}-17 ${w/2} 0t${w/2-32} 0`} fill="none" stroke="var(--card-gold)" strokeWidth=".7"/>
      {Array.from({length:15},(_,i)=><circle key={i} cx={15+(i*67)%(w-30)} cy={i%2?15:h-12} r={i%3===0?1.4:.7} fill="var(--card-gold)"/>)}
    </>}
    {layout==='confetti'&&<>
      {Array.from({length:38},(_,i)=>{const x=10+(i*53)%(w-20),y=i%2? h-10-(i*7)%21:10+(i*11)%29;return <g key={i} transform={`translate(${x} ${y}) rotate(${i*37})`} fill={['#c56b58','#4a8979','#c49b45','#7f82b2'][i%4]}>
        {i%3===0?<circle r="2.2"/>:<rect x="-1.5" y="-3" width="3" height="6" rx=".5"/>}</g>})}
      {[18,w-18].map((x,i)=><path key={x} d={`M${x} 40q${i?-12:12} 14 0 26t0 26`} fill="none" stroke={i?'#c56b58':'#4a8979'} strokeWidth="2"/>)}
    </>}
    {layout==='midnight'&&<>
      <rect x="9" y="9" width={w-18} height={h-18} fill="none" stroke="var(--card-gold)" strokeWidth="1"/>
      <rect x="14" y="14" width={w-28} height={h-28} fill="none" stroke="var(--card-gold)" strokeWidth=".4"/>
      {[[22,22],[w-22,22],[22,h-22],[w-22,h-22]].map(([x,y],i)=><path key={i} d={`M${x-8} ${y}l8-8 8 8-8 8Z`} fill="var(--card-bg)" stroke="var(--card-gold)"/>)}
      <g transform={`translate(${wide?119:150} ${wide?37:31})`} stroke="var(--card-gold)" fill="none">
        <circle r="17"/><circle r="20" strokeWidth=".5"/>
        {Array.from({length:12},(_,i)=><path key={i} transform={`rotate(${i*30})`} d="M0-13V-15" strokeWidth="1"/>)}
        <path d="M0 0V-11M0 0l-2-8" strokeWidth="1.5"/><circle r="1.5" fill="var(--card-gold)"/>
      </g>
    </>}
  </svg>;
}
