import {useEffect,useRef,useState,type ReactNode} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';

export default function ScrollablePicker({id,label,count,kind,children}:{id:string;label:string;count:number;kind:'designs'|'photos';children:ReactNode}){
  const rail=useRef<HTMLDivElement>(null);
  const[edges,setEdges]=useState({previous:false,next:false});
  useEffect(()=>{
    const node=rail.current;if(!node)return;
    const update=()=>setEdges({previous:node.scrollLeft>2,next:node.scrollLeft+node.clientWidth<node.scrollWidth-2});
    const selected=node.querySelector<HTMLElement>('[aria-pressed="true"]');
    if(selected&&(selected.offsetLeft<node.scrollLeft||selected.offsetLeft+selected.offsetWidth>node.scrollLeft+node.clientWidth)){
      node.scrollLeft=Math.max(0,selected.offsetLeft-6);
    }
    update();
    const observer=new ResizeObserver(update);observer.observe(node);
    node.addEventListener('scroll',update,{passive:true});
    return()=>{observer.disconnect();node.removeEventListener('scroll',update)};
  },[count]);
  const move=(direction:number)=>{
    const node=rail.current;if(!node)return;
    node.scrollBy({left:direction*node.clientWidth*.85,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  };
  return <div className="scrollable-picker">
    <div className="picker-toolbar"><p id={`${id}-hint`}>{count} {kind==='designs'?'designs':'photos'} · scroll to explore</p><div className="picker-arrows">
      <button type="button" aria-label={`Previous ${label.toLowerCase()}`} aria-controls={id} disabled={!edges.previous} onClick={()=>move(-1)}><ChevronLeft size={16} aria-hidden="true"/></button>
      <button type="button" aria-label={`Next ${label.toLowerCase()}`} aria-controls={id} disabled={!edges.next} onClick={()=>move(1)}><ChevronRight size={16} aria-hidden="true"/></button>
    </div></div>
    <div id={id} ref={rail} className={`picker-rail ${kind}-rail`} role="region" aria-label={label} aria-describedby={`${id}-hint`} tabIndex={0} onKeyDown={event=>{
      if(event.target!==event.currentTarget)return;
      if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1)}
    }}>{children}</div>
  </div>;
}
