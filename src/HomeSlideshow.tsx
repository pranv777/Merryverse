import {useEffect,useState} from 'react';

export const homePhotos=[
  {src:'/photos/scenery/fort-kochi-christmas-tree.jpg',alt:'Rain tree in Fort Kochi covered in Christmas lights, topped by a star'},
  {src:'/photos/scenery/fort-kochi-christmas-tree-wide.avif',alt:'Christmas tree and festive lights in Fort Kochi'},
  {src:'/photos/scenery/fort-kochi-church-christmas.png',alt:'White twin-towered church and Christmas decorations in Fort Kochi'},
];
export const HOME_PHOTO_DELAY=5000;
export function nextReadyPhoto(current:number,ready:readonly boolean[]){
  for(let step=1;step<ready.length;step++){
    const index=(current+step)%ready.length;if(ready[index])return index;
  }
  return current;
}

export default function HomeSlideshow(){
  const[active,setActive]=useState(0);
  const[ready,setReady]=useState(()=>homePhotos.map(()=>false));
  const[failed,setFailed]=useState(()=>homePhotos.map(()=>false));
  const[paused,setPaused]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const[hidden,setHidden]=useState(()=>typeof document!=='undefined'&&document.hidden);
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduce=()=>setPaused(media.matches);
    const visibility=()=>setHidden(document.hidden);
    media.addEventListener('change',reduce);document.addEventListener('visibilitychange',visibility);
    return()=>{media.removeEventListener('change',reduce);document.removeEventListener('visibilitychange',visibility)};
  },[]);
  useEffect(()=>{
    if(failed[active]){
      const replacement=ready.findIndex(Boolean);if(replacement!==-1)setActive(replacement);
    }
  },[active,failed,ready]);
  useEffect(()=>{
    if(paused||hidden||!ready[active]||ready.filter(Boolean).length<2)return;
    const timer=window.setTimeout(()=>setActive(index=>nextReadyPhoto(index,ready)),HOME_PHOTO_DELAY);
    return()=>window.clearTimeout(timer);
  },[active,paused,hidden,ready]);
  return <div className="home-tree home-slideshow" role="group" aria-roledescription="carousel" aria-label="Fort Kochi photo slideshow" aria-live="off" data-active-photo={active+1}>
    {homePhotos.map((photo,index)=><img key={photo.src} src={photo.src} alt={photo.alt} className={`home-photo-slide${active===index?' is-active':''}`}
      loading="eager" decoding="async" aria-hidden={active!==index}
      onLoad={()=>setReady(values=>values.map((value,i)=>i===index?true:value))}
      onError={()=>{setFailed(values=>values.map((value,i)=>i===index?true:value));setReady(values=>values.map((value,i)=>i===index?false:value))}}/>) }
  </div>;
}
