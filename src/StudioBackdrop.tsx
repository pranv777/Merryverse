// Decorative paper stars and a postal mark keep the editor's artwork outside card exports.
import {occasionOf,type Occasion} from './occasions';
export default function StudioBackdrop({occasion}:{occasion?:Occasion}){
  return <div className="studio-backdrop" aria-hidden="true">
    <svg className="studio-lanterns" viewBox="0 0 1440 280" fill="none" preserveAspectRatio="xMidYMin slice">
      <path d="M-20 18Q720 164 1460 18" stroke="#7a7855" strokeWidth="1.2"/>
      {[{x:86,y:107,s:28,c:'#b35d48'},{x:249,y:99,s:17,c:'#b38a42'},{x:520,y:42,s:12,c:'#b38a42'},{x:900,y:62,s:15,c:'#b35d48'},{x:1164,y:81,s:25,c:'#b38a42'},{x:1362,y:123,s:34,c:'#326251'}].map(({x,y,s,c},i)=><g key={x} transform={`translate(${x} 0)`}>
        <g className="studio-lantern-sway" style={{animationDuration:`${6.5+i*.7}s`,animationDelay:`${-i*1.3}s`}}>
        <path d={`M0 0V${y-s}`} stroke="#8d805c"/>
        <g transform={`translate(0 ${y}) scale(${s/20})`}>
          <path d="m0-20 5.8 12 13.2 1.8-9.5 9.3 2.3 13.2L0 10l-11.8 6.3 2.3-13.2-9.5-9.3 13.2-1.8Z" fill={c}/>
          <path d="M0-20V10M-19-6.2 0 0l19-6.2M-11.8 16.3 0 0l11.8 16.3" stroke="#f3e4c5" strokeWidth=".6" opacity=".65"/>
          <circle r="1.5" fill="#f9e8bd"/>
        </g>
        </g>
      </g>)}
      {Array.from({length:28},(_,i)=>{
        const t=(i+.5)/28,x=-20+1480*t,y=18+292*t*(1-t);
        return <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0v6" stroke="#8d805c" strokeWidth="1"/>
          <rect x="-1.8" y="4" width="3.6" height="3" rx=".6" fill="#8b7953"/>
          <g className="studio-fairy-light" style={{animationDuration:`${3.2+i%6*.47}s`,animationDelay:`${-i*.73}s`}}>
            <circle cy="10" r="11" fill={i%5===0?'#c37450':'#e5ad46'} opacity=".18"/>
            <circle cy="10" r="6" fill="#e5ad46" opacity=".22"/>
            <ellipse cy="9.5" rx="2.8" ry="3.7" fill={i%5===0?'#d58c68':'#efc06a'} stroke="#ac7f3b" strokeWidth=".5"/>
            <circle cx="-.6" cy="8.5" r="1.1" fill="#fff9d9"/>
          </g>
        </g>;
      })}
    </svg>
    <svg className="studio-postmark" viewBox="0 0 240 130" fill="none">
      <g transform="rotate(-13 80 65)" stroke="currentColor"><circle cx="70" cy="65" r="52"/><circle cx="70" cy="65" r="45" strokeWidth=".6"/>
        <path d="M40 50h60M40 80h60" strokeWidth=".6"/>
        <text x="70" y="42" fill="currentColor" stroke="none" textAnchor="middle" fontSize="10" letterSpacing="1.5">FORT KOCHI</text>
        <text x="70" y="72" fill="currentColor" stroke="none" textAnchor="middle" fontSize={occasionOf(occasion)==='both'?15:22} fontFamily="serif">{occasionOf(occasion)==='christmas'?'25 DEC':occasionOf(occasion)==='new-year'?'01 JAN':'DEC → JAN'}</text>
        <text x="70" y="96" fill="currentColor" stroke="none" textAnchor="middle" fontSize="8" letterSpacing="2">WITH LOVE</text>
      </g>
      {[45,59,73,87].map(y=><path key={y} d={`M114 ${y}q18-10 36 0t36 0 36 0`} stroke="currentColor" strokeWidth="1.2"/>)}
    </svg>
    <span className="desk-spark spark-one">✧</span><span className="desk-spark spark-two">✦</span><span className="desk-spark spark-three">✧</span>
  </div>;
}
