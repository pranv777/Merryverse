import {useEffect,useState} from 'react';
import {motion} from 'framer-motion';
import {Volume2,VolumeX,ArrowLeft} from 'lucide-react';
import Studio from './Studio';
import Postcard from './Postcard';
import {decode} from './share';
import useChristmasMusic from './useChristmasMusic';
import HomePage,{SiteBrand} from './HomePage';
import {newDraft,selectDesign} from './draft';
import {pageForLocation,isPlainNavigation,type Navigate} from './navigation';
const read=()=>location.hash.startsWith('#c=')?decode(location.hash.slice(3)):null;
export default function App(){
  const[got,setGot]=useState(read),[opened,setOpened]=useState(false);
  const[page,setPage]=useState(()=>pageForLocation(location.pathname,location.hash));
  const[draft,setDraft]=useState(newDraft);
  const{on,available,busy,error,toggle}=useChristmasMusic();
  useEffect(()=>{
    const sync=()=>{
      if(location.hash==='#write')history.replaceState(null,'','/create');
      setPage(pageForLocation(location.pathname,location.hash));setGot(read());setOpened(false);
    };
    sync();addEventListener('hashchange',sync);addEventListener('popstate',sync);
    return()=>{removeEventListener('hashchange',sync);removeEventListener('popstate',sync)};
  },[]);
  useEffect(()=>{
    document.title=got?'A festive postcard for you | Merryverse':page==='create'?'Create a festive postcard | Merryverse':'Merryverse';
  },[page,got]);
  const go=(path:string)=>{
    history.pushState(null,'',path);setPage(pageForLocation(path));setGot(null);setOpened(false);
    window.scrollTo({top:0,behavior:'instant'});
    requestAnimationFrame(()=>document.querySelector<HTMLElement>('[data-page-title]')?.focus({preventScroll:true}));
  };
  const navigate:Navigate=(event,path,design)=>{
    if(!isPlainNavigation(event))return;
    event.preventDefault();
    if(design!==undefined)setDraft(d=>selectDesign(d,design));
    go(path);
  };
  const own=()=>go('/create');
  const musicControl=<button type="button" className="music-toggle btn disabled:opacity-60" onClick={toggle} disabled={!available||busy} aria-pressed={on} aria-label={on?'Pause Christmas music':'Play Christmas music'} title={available?'Instrumental Christmas music':'Add a Christmas carol MP3, WAV, OGG or M4A to public/audio to enable music.'}>{on?<Volume2 size={18} aria-hidden="true"/>:<VolumeX size={18} aria-hidden="true"/>}</button>;
  if(got)return <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
    {!opened?<motion.button onClick={()=>setOpened(true)} whileHover={{rotate:-1,scale:1.03}} className="relative w-[min(90vw,460px)] aspect-[3/2] bg-[#e8cfa0] text-[#4a2118] shadow-2xl">
      <svg viewBox="0 0 300 200" className="absolute inset-0"><path d="M0 200 150 95 300 200" fill="#f0dab0" stroke="#c9954f"/><path d="M0 0 150 120 300 0Z" fill="#dbbb85" stroke="#a8432f"/><circle cx="150" cy="115" r="22" fill="#a8432f"/><path d="m150 101 4 10 11 1-8 7 3 11-10-6-10 6 3-11-8-7 11-1Z" fill="#ffd98a"/></svg>
      <span className="absolute inset-x-0 bottom-4 text-xl">For {got.to||'you'}. Tap to open</span></motion.button>
    :<><motion.div initial={{opacity:0,y:120,rotateX:60}} animate={{opacity:1,y:0,rotateX:0}} transition={{duration:.9}} className={`w-full ${got.orientation==='landscape'?'max-w-2xl':'max-w-md'}`}><Postcard card={got}/></motion.div>
      <button className="btn" onClick={own}>Send your own postcard</button></>}
  </main>;
  return <>
    {page==='home'?<HomePage onNavigate={navigate} musicControl={musicControl}/>:<div className="maker-page"><nav className="maker-nav" aria-label="Card maker navigation"><SiteBrand onNavigate={navigate}/><div className="maker-nav-actions"><a className="maker-back" href="/" onClick={e=>navigate(e,'/')}><ArrowLeft size={16} aria-hidden="true"/>Back to home</a>{musicControl}</div></nav><main><Studio draft={draft} setDraft={setDraft}/></main></div>}
    {error&&<p role="status" className="fixed right-4 bottom-20 z-30 max-w-xs bg-[#fff8e8] text-[#294638] border border-[#d6c7a4] p-3 text-sm rounded shadow-lg">{error}</p>}
    <div className="desktop-music-control">{musicControl}</div>
  </>;
}
