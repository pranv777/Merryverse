export function Star({x=0,y=0,s=1,c='#ffd36b'}:{x?:number;y?:number;s?:number;c?:string}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-35V0" stroke="#49342b" strokeWidth="2"/>
    <path d="m0-19 6 13 14 2-10 10 3 14L0 13l-13 7 3-14-10-10 14-2Z" fill={c}/>
  </g>;
}

export function Bulbs({y=0,w=300,n=12}:{y?:number;w?:number;n?:number}){
  const count=Math.max(0,Math.floor(n));
  return <g transform={`translate(0 ${y})`}>
    <path d={`M0 0Q${w/2} 80 ${w} 0`} fill="none" stroke="#30251f" strokeWidth="3"/>
    {Array.from({length:count},(_,i)=>{
      const t=(i+.5)/count,cy=80*t*(1-t);
      return <g key={i}><path d={`M${t*w} ${cy}v8`} stroke="#30251f" strokeWidth="2"/>
        <circle className="twinkle" cx={t*w} cy={cy+11} r="5" fill={['#ffd36b','#ff8a65','#fff3d6'][i%3]}/></g>;
    })}
  </g>;
}

export function House({wall='#e8cfa0'}:{wall?:string}){
  return <g>
    <path d="M0 65h210v130H0Z" fill={wall}/>
    <path d="m-18 65 35-55h175l35 55Z" fill="#943f32" stroke="#512c26" strokeWidth="5"/>
    {[30,90,150].map(x=><g key={x}><path d={`M${x} 85h30v45h-30Z`} fill="#ffe2a0" stroke="#624334" strokeWidth="5"/>
      <path d={`M${x+15} 85v45`} stroke="#624334" strokeWidth="3"/></g>)}
    <path d="M85 195v-50h40v50" fill="#634334"/>
    <path d="M-10 140h230M10 140v55m190-55v55" fill="none" stroke="#f4dfb8" strokeWidth="7"/>
    <Star x={105} y={65} s={.45}/>
  </g>;
}

export function Net({c='#382d27'}:{c?:string}){
  return <g fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 190 65 0l85 190M65 0l145 75M10 90l200-15M65 0 10 90"/>
    <path d="M10 90q85 130 200-15" fill={c} fillOpacity=".12" strokeWidth="2"/>
    {[.2,.4,.6,.8].map(t=><path key={t} d={`M${10+200*t} ${90-15*t}q${45*(1-t)} ${85*(1-t)} ${90*(1-t)} ${-15*(1-t)}`} strokeWidth="1"/>)}
    <path d="M0 195h165"/>
  </g>;
}

export function Tree(){
  return <g>
    <path d="M-10 145h20v45h-20Z" fill="#70432c"/>
    <path d="m0-80-55 85h25l-60 80h35l-70 85h250L55 85h35L30 5h25Z" fill="#235846"/>
    <path d="M-35-10 35 5-60 65l135 30-170 50" fill="none" stroke="#f0c36a" strokeWidth="4"/>
    {[-1,1].flatMap(side=>[0,1,2].map(i=><circle key={`${side}-${i}`} cx={side*(20+i*20)} cy={25+i*53} r="6" fill={i%2?'#ffd36b':'#ef7960'}/>))}
    <Star y={-85} s={.9}/>
  </g>;
}

export function Boat(){
  return <g>
    <path d="M-75 0Q0 20 80-5L50 30h-95Z" fill="#743c30" stroke="#30251f" strokeWidth="4"/>
    <path d="M0 0v-65L45-5Z" fill="#e8cfa0" stroke="#624334" strokeWidth="3"/>
  </g>;
}

export function Palm({x=0,y=0,s=1,c='#173d36'}:{x?:number;y?:number;s?:number;c?:string}){
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M-8 200Q15 100 0 0h12q25 100 0 200Z"/>
    {[-65,-30,10,50,90].map(angle=><path key={angle} transform={`rotate(${angle})`} d="M5 5Q-70-100-130-20-65-45 5 5Z"/>)}
  </g>;
}

export function Church(){
  return <g>
    <path d="M0 90h130v110H0Z" fill="#dfd6bc"/>
    <path d="m-10 90 75-60 75 60Z" fill="#9b5146"/>
    <path d="M40 55V0h50v55" fill="#f5e7ce"/>
    <path d="m30 0 35-45L100 0Z" fill="#9b5146"/>
    <path d="M65-65v25m-10-15h20" fill="none" stroke="#e8cfa0" strokeWidth="5"/>
    <path d="M48 200v-50a17 17 0 0 1 34 0v50" fill="#624334"/>
    {[20,100].map(x=><path key={x} d={`M${x-8} 125v-15a8 8 0 0 1 16 0v15Z`} fill="#ffe2a0"/>)}
  </g>;
}

export const Lights=()=><svg viewBox="0 0 1200 90" preserveAspectRatio="xMidYMin slice" className="absolute top-0 inset-x-0 w-full h-16 pointer-events-none" aria-hidden="true">
  <path d="M0 8q150 70 300 0t300 0 300 0 300 0" fill="none" stroke="#1c140f" strokeWidth="2"/>
  {Array.from({length:40},(_,i)=>{const t=(i%10+.5)/10;return <circle key={i} className="twinkle" style={{animationDelay:`${i%7*.35}s`}} cx={i*30+15} cy={12+140*t*(1-t)} r="6" fill={['#ffd36b','#ff8a65','#fff3d6'][i%3]}/>})}</svg>;
