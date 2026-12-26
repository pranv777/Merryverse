import {useRef,useState,type PointerEvent} from 'react';
import {normalizePhotoCrop,photoOverflow,panPhotoCrop,type PhotoCrop,type PhotoOverflow} from './photoCrop';

interface Drag{
  pointer:number;startX:number;startY:number;crop:PhotoCrop;overflow:PhotoOverflow;inverse:DOMMatrix;
}
export default function PhotoViewport({src,crop,onChange}:{src:string;crop?:PhotoCrop;onChange?:(crop:PhotoCrop)=>void}){
  const image=useRef<HTMLImageElement>(null),drag=useRef<Drag|null>(null);
  const[dragging,setDragging]=useState(false);
  const position=normalizePhotoCrop(crop),editable=!!onChange;
  const start=(event:PointerEvent<HTMLDivElement>)=>{
    if(!onChange||event.button!==0||!event.isPrimary||drag.current)return;
    const node=event.currentTarget,img=image.current;
    if(!img?.naturalWidth||!img.naturalHeight)return;
    // Convert pointer movement back into the photo's local axes, including tilted templates.
    let matrix=new DOMMatrix();
    for(let parent:HTMLElement|null=node;parent;parent=parent.parentElement){
      const transform=getComputedStyle(parent).transform;
      if(transform!=='none')matrix=new DOMMatrix(transform).multiply(matrix);
    }
    drag.current={pointer:event.pointerId,startX:event.clientX,startY:event.clientY,crop:position,
      overflow:photoOverflow(node.clientWidth,node.clientHeight,img.naturalWidth,img.naturalHeight,position.zoom),inverse:matrix.inverse()};
    node.setPointerCapture(event.pointerId);node.focus({preventScroll:true});setDragging(true);event.preventDefault();
  };
  const move=(event:PointerEvent<HTMLDivElement>)=>{
    const active=drag.current;if(!active||active.pointer!==event.pointerId||!onChange)return;
    const dx=event.clientX-active.startX,dy=event.clientY-active.startY,m=active.inverse;
    onChange(panPhotoCrop(active.crop,m.a*dx+m.c*dy,m.b*dx+m.d*dy,active.overflow));
  };
  const stop=(event:PointerEvent<HTMLDivElement>)=>{
    if(drag.current?.pointer!==event.pointerId)return;
    drag.current=null;setDragging(false);
    if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);
  };
  return <div className={`photo-viewport${editable?' photo-editable':''}${dragging?' photo-dragging':''}`} role={editable?'group':undefined}
    tabIndex={editable?0:undefined} aria-label={editable?'Photo position':undefined} aria-describedby={editable?'photo-crop-hint':undefined}
    title={editable?'Drag to reposition your photo. Arrow keys move it too.':undefined}
    onPointerDown={editable?start:undefined} onPointerMove={editable?move:undefined} onPointerUp={editable?stop:undefined} onPointerCancel={editable?stop:undefined}
    onLostPointerCapture={()=>{drag.current=null;setDragging(false)}}
    onKeyDown={event=>{
      if(!onChange||event.altKey||event.ctrlKey||event.metaKey)return;
      const delta=event.shiftKey?10:2;
      const directions:Record<string,[number,number]>={ArrowLeft:[delta,0],ArrowRight:[-delta,0],ArrowUp:[0,delta],ArrowDown:[0,-delta]};
      const change=directions[event.key];if(!change)return;
      event.preventDefault();onChange(normalizePhotoCrop({...position,x:position.x+change[0],y:position.y+change[1]}));
    }}>
    <img ref={image} src={src} alt="Your chosen Christmas card photo" draggable={false} className="w-full h-full object-cover"
      style={{objectPosition:`${position.x}% ${position.y}%`,transform:`scale(${position.zoom})`,transformOrigin:`${position.x}% ${position.y}%`}}/>
  </div>;
}
