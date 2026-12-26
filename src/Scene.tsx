import {useState,useEffect} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import {Star,House,Net,Tree,Boat,Palm,Church,Bulbs} from './art';
const spots={
 house:{name:'Heritage house',x:170,y:330,text:'The roof tiles are still warm, and someone inside is cutting plum cake.',art:<g transform="translate(20 0) scale(.62)"><House/></g>},
 tree:{name:'Christmas tree',x:575,y:340,text:'Neighbours hung one light each. Now yours is up there too.',art:<g transform="translate(100 40) scale(.8)"><Tree/></g>},
 water:{name:'Waterfront',x:900,y:385,text:'The nets dip, a boat slips past, and the evening smells of salt.',art:<g transform="translate(45 0) scale(.65)"><Net c="#2b1d18"/></g>},
 street:{name:'Festive street',x:310,y:170,text:'Paper stars over every door. Follow them and you will find carols.',art:<>{[40,100,160].map((x,i)=><Star key={x} x={x} y={80-i%2*30}/>)}</>}};
type Key=keyof typeof spots;
export default function Scene(){
  const[open,setOpen]=useState<Key|null>(null),[painted,setPainted]=useState(false);
  useEffect(()=>{const i=new Image();i.onload=()=>setPainted(true);i.src='/art/scene-back.webp'},[]);
  const move=(e:React.PointerEvent<HTMLElement>)=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--px',String((e.clientX-r.left)/r.width-.5));e.currentTarget.style.setProperty('--py',String((e.clientY-r.top)/r.height-.5))};
  const use=(k:Key)=>{window.dispatchEvent(new CustomEvent('pick',{detail:{water:0,house:1,street:2,tree:3}[k]}));setOpen(null);document.getElementById('write')?.scrollIntoView({behavior:'smooth'})};
  return <section className="relative overflow-hidden" onPointerMove={move}>
    <header className="relative z-10 text-center px-4 pt-8 lg:absolute lg:inset-x-0 lg:pointer-events-none"><h1 className="title">Christmas in Fort Kochi</h1><p className="text-lg italic">A festive journey through the heart of Fort Kochi.</p>
      <div className="flex justify-center gap-3 mt-4 pointer-events-auto"><a className="btn" href="#explore">Explore the scene</a><a className="ghost" href="#write">Create a postcard</a></div></header>
    <div id="explore" className="overflow-x-auto"><div className="relative min-w-[1000px]">{painted?<div className="relative aspect-[1200/850] overflow-hidden">{['back','mid','front'].map((n,i)=><img key={n} src={`/art/scene-${n}.webp`} alt="" className={`absolute inset-0 w-full h-full object-cover scale-105 d${i+1}`}/>)}</div>:<svg viewBox="0 -200 1200 850" className="w-full block" role="img" aria-label="Fort Kochi waterfront at Christmas">
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#0f2038"/><stop offset=".4" stopColor="#4b3a66"/><stop offset=".65" stopColor="#f0986a"/></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c9806f"/><stop offset=".35" stopColor="#2a7a78"/><stop offset="1" stopColor="#0e3b48"/></linearGradient>
        <radialGradient id="glow"><stop stopColor="#ffe6a8" stopOpacity=".8"/><stop offset="1" stopColor="#ffe6a8" stopOpacity="0"/></radialGradient></defs>
      <g className="d1"><rect x="-20" y="-200" width="1240" height="850" fill="url(#sky)"/><circle cx="1010" cy="125" r="120" fill="url(#glow)"/><circle cx="1010" cy="125" r="42" fill="#fff1cf"/>
      {Array.from({length:60},(_,i)=><circle key={i} className="twinkle" style={{animationDelay:`${i%7*.3}s`}} cx={i*137%1200} cy={i*53%230} r={i%5?1.3:2.4} fill="#fff6df"/>)}
      </g><g className="d2"><path d="M0 390Q200 340 420 380T820 385T1200 370V420H0Z" fill="#4a3a57"/>
      <rect y="400" width="1200" height="250" fill="url(#sea)"/>
      {Array.from({length:45},(_,i)=><path key={i} className="wave" style={{animationDelay:`${-i%6}s`}} d={`M${640+i*173%580} ${420+i*47%220}h${20+i%4*14}`} stroke={i%3?'#9adfd2':'#ffd9a0'} strokeWidth="3" strokeLinecap="round" opacity=".6"/>)}
      <Palm x={55} y={240} s={1.2}/><Palm x={620} y={250} c="#1d4a42"/>
      <g transform="translate(360 180)"><Church/></g>
      <g transform="translate(70 250) scale(.82)"><House/></g><g transform="translate(270 300) scale(.62)"><House wall="#4d9a9a"/></g><g transform="translate(600 330) scale(.45)"><House wall="#c9606a"/></g>
      </g><g className="d3"><path d="M0 465H650Q700 520 720 650H0Z" fill="#7a4b46"/>
      {Array.from({length:70},(_,i)=><ellipse key={i} cx={(i%14)*48+(Math.floor(i/14)%2)*24} cy={492+Math.floor(i/14)*34} rx="19" ry="8" fill="#a9706055"/>)}
      <g transform="translate(575 370)"><ellipse cy="190" rx="130" ry="30" fill="url(#glow)"/><Tree/></g>
      <g transform="translate(790 265) scale(.95)"><Net/></g><g transform="translate(1030 310) scale(.65)"><Net/></g>
      <g transform="translate(930 535)"><g className="wave"><Boat/></g></g>
      <Bulbs y={140} w={720} n={28}/>{[110,210,310,490].map((x,i)=><Star key={x} x={x} y={[178,190,172,182][i]} s={.7} c={['#f5b942','#ff7a5c','#fff6df','#8fe3d0'][i]}/>)}
      {[40,450].map(x=><g key={x}><circle cx={x} cy="455" r="75" fill="url(#glow)"/><path d={`M${x} 625V465`} stroke="#241713" strokeWidth="9"/><path d={`M${x-15} 440h30l-6 30h-18Z`} fill="#ffe2a0" stroke="#241713" strokeWidth="4"/></g>)}
      <Palm x={1185} y={330} s={1.5} c="#0a2a27"/></g>
      {Array.from({length:22},(_,i)=><ellipse key={i} className="petal" style={{animationDelay:`${-i*.55}s`}} cx={i*211%1200} cy="-20" rx="5" ry="3" fill="#ffd9c7"/>)}
    </svg>}
    {(Object.keys(spots) as Key[]).map(k=><button key={k} onClick={()=>setOpen(k)} style={{left:`${spots[k].x/12}%`,top:`${(spots[k].y+200)/8.5}%`}} className="pin" aria-label={spots[k].name}><span>{spots[k].name}</span></button>)}
    </div></div>
    <p className="sm:hidden text-center py-2 text-sm">Swipe sideways to walk along the waterfront</p>
    <AnimatePresence>{open&&<motion.div key={open} initial={{opacity:0,scale:.85}} animate={{opacity:1,scale:1}} exit={{opacity:0}} role="status" onKeyDown={e=>e.key==='Escape'&&setOpen(null)} className="paper absolute left-0 right-0 mx-auto top-6 w-[min(90%,360px)] p-5 text-center">
      <svg viewBox="0 0 200 170" className="w-full h-36 rounded-lg bg-[#4b3a66]">{spots[open].art}</svg><h2 className="text-2xl mt-3">{spots[open].name}</h2><p>{spots[open].text}</p><button className="btn mt-3 mr-2" onClick={()=>use(open)}>Use this scene for a postcard</button><button autoFocus className="underline mt-3" onClick={()=>setOpen(null)}>Close</button></motion.div>}</AnimatePresence>
  </section>;
}
