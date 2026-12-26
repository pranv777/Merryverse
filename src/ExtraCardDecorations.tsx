import type {Orientation,Template} from './templates';

function Bow({x,y,scale=1}:{x:number;y:number;scale?:number}){
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#f2b18c" strokeWidth="1">
    <path d="M0 0q-46-37-46-10T0 0q46-37 46-10T0 0m-3 0-15 36 16-10 7 9L7 0" fill="#ad3342"/>
    <path d="M-33-14Q-16-6 0 0L33-14" fill="none" stroke="#f6bd9c" opacity=".5"/>
    <ellipse rx="8" ry="6" fill="#ca4a50"/>
  </g>;
}
function Snowflake({x,y,size=20}:{x:number;y:number;size?:number}){
  return <g transform={`translate(${x} ${y}) scale(${size/25})`} stroke="var(--card-gold)" fill="none" strokeWidth="1">
    {Array.from({length:6},(_,i)=><path key={i} transform={`rotate(${i*60})`} d="M0 0V-25M-7-19 0-12l7-7M-4-24 0-20l4-4"/>)}
  </g>;
}
function House({x,y,width=35,height=31,church=false}:{x:number;y:number;width?:number;height?:number;church?:boolean}){
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0h${width}v${-height}H0Z`} fill="#e8d4aa"/>
    <path d={`M-3 ${-height} ${width/2} ${-height-13} ${width+3} ${-height}Z`} fill="#a75d4e"/>
    <path d={`M${width*.4} 0v-16q${width*.1}-7 ${width*.2} 0V0`} fill="#695147"/>
    {[width*.19,width*.74].map(cx=><rect key={cx} x={cx-3} y={-height+7} width="6" height="9" rx="2" fill="#f8c970"/>)}
    {church&&<><path d={`M${width*.38} ${-height-6}v-19h${width*.24}v19`} fill="#e8d4aa"/><path d={`M${width/2} ${-height-37}v11m-4-6h8`} stroke="var(--card-gold)" strokeWidth="1.5"/></>}
  </g>;
}

export default function ExtraCardDecorations({layout,orientation}:{layout:Template['layout'];orientation:Orientation}){
  const wide=orientation==='landscape',w=wide?400:300,h=wide?300:400;
  return <svg className={`card-decorations decorations-${layout}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
    {layout==='wreath'&&<>
      <rect x="9" y="9" width={w-18} height={h-18} rx="8" fill="none" stroke="var(--card-gold)" strokeWidth=".7"/>
      {(()=>{const cx=wide?136:150,cy=wide?142:208,r=wide?97:107;return <>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#6b8054" strokeWidth="3"/>
        {Array.from({length:28},(_,i)=>{const a=i*Math.PI/14;return <g key={i} transform={`translate(${cx+Math.cos(a)*r} ${cy+Math.sin(a)*r}) rotate(${i*360/28+40})`}>
          <ellipse cy="-4" rx="11" ry="4.5" fill={i%2?'#497254':'#315b45'} stroke="#b6ac73" strokeWidth=".5"/>
          <ellipse cx="4" cy="5" rx="10" ry="4" transform="rotate(50)" fill="#60815b"/>
          {i%4===0&&<><circle r="3" fill="#c84b48"/><circle cx="4" cy="2" r="2.5" fill="#af353e"/></>}
        </g>})}
        <Bow x={cx} y={cy-r} scale={.55}/>
      </>})()}
    </>}
    {layout==='postage'&&<>
      <rect x="10" y="10" width={w-20} height={h-20} fill="none" stroke="var(--card-gold)" strokeWidth=".8" strokeDasharray="3 3"/>
      {Array.from({length:Math.floor(w/12)},(_,i)=><g key={i}><circle cx={12+i*12} cy="3" r="2.3" fill="var(--card-gold)" opacity=".5"/><circle cx={12+i*12} cy={h-3} r="2.3" fill="var(--card-gold)" opacity=".5"/></g>)}
      {Array.from({length:Math.floor(h/12)},(_,i)=><g key={i}><circle cx="3" cy={12+i*12} r="2.3" fill="var(--card-gold)" opacity=".5"/><circle cx={w-3} cy={12+i*12} r="2.3" fill="var(--card-gold)" opacity=".5"/></g>)}
      <g transform={`translate(${w-42} 21)`}><rect width="23" height="28" fill="#b94745" stroke="#eadbb7" strokeWidth="3" strokeDasharray="2 2"/><path d="m11 4 2 5 5 1-4 4 1 6-4-3-5 3 1-6-4-4 5-1Z" fill="#f5dba1"/></g>
      <g transform={`translate(${wide?186:44} ${wide?33:91}) rotate(-15)`} stroke="var(--card-ink)" opacity=".6" fill="none"><circle r="19"/><circle r="16" strokeWidth=".5"/><text y="-3" fontSize="5" stroke="none" fill="var(--card-ink)" textAnchor="middle">NORTH POLE</text><text y="7" fontSize="8" fontFamily="serif" stroke="none" fill="var(--card-ink)" textAnchor="middle">25 DEC</text><path d="M18-8q10-6 20 0t20 0m-40 8q10-6 20 0t20 0m-40 8q10-6 20 0t20 0" strokeWidth=".7"/></g>
      {wide&&<path d="M190 77v174" stroke="var(--card-gold)" strokeWidth=".6" strokeDasharray="2 4"/>}
    </>}
    {layout==='village'&&<>
      <path d={`M0 ${h-10}q${w/4}-17 ${w/2} 0t${w/2} 0V${h}H0Z`} fill="#678d86"/>
      <House x={3} y={h-8} width={wide?46:29} height={wide?30:20}/><House x={wide?51:36} y={h-8} width={wide?40:27} height={wide?23:16}/>
      <House x={w-57} y={h-8} width={37} height={wide?31:21} church/>
      <House x={w-95} y={h-8} width={31} height={wide?23:16}/>
      <g transform={`translate(${wide?117:81} ${h-8})`} stroke="#6f927a" strokeWidth="2" fill="none"><path d="M0 0q5-20 0-39m0 0q-17-16-28 0m28 0q18-16 29 0m-29 0q-9-22-22-18m22 18q10-24 22-20"/></g>
      {[[w*.23,wide?18:8],[w*.55,wide?27:7],[w*.76,wide?15:9],[w*.91,wide?33:6]].map(([x,y],i)=><g key={i} stroke="var(--card-gold)" strokeWidth=".8"><path d={`M${x-3} ${y}h6m-3-3v6`}/></g>)}
      <path d={`M${w*.38} ${h-8}h${w*.15}m-12 5h${w*.2}`} stroke="#e9d7a6" strokeWidth=".7" opacity=".7"/>
    </>}
    {layout==='snowflake'&&<>
      <rect x="10" y="10" width={w-20} height={h-20} rx="6" fill="none" stroke="var(--card-gold)" strokeWidth=".7" strokeDasharray="1 4"/>
      {[[22,22],[w-22,22],[22,h-22],[w-22,h-22]].map(([x,y],i)=><Snowflake key={i} x={x} y={y} size={21}/>)}
      <Snowflake x={w/2} y={wide?24:h-19} size={8}/>
    </>}
    {layout==='gift'&&<>
      <Bow x={wide?126:150} y={wide?49:30} scale={wide?.85:.72}/>
      <g transform={`translate(${wide?176:23} ${wide?281:365}) rotate(10)`}>
        <path d="M-16-4q-8-16-20-10" fill="none" stroke="var(--card-gold)"/>
        <path d="M-20-8-12-16H18V10H-12Z" fill="#f7e8c8" stroke="#c4a262" strokeWidth=".8"/>
        <circle cx="-12" cy="-3" r="1.5" fill="#957957"/><path d="m1-6 2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1Z" fill="#bd554d"/>
      </g>
    </>}
  </svg>;
}
