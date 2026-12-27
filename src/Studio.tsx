import {useEffect,useRef,useState,type Dispatch,type SetStateAction} from 'react';
import {toPng} from 'html-to-image';
import {Copy,Download,Share2,RotateCcw,Move} from 'lucide-react';
import Postcard from './Postcard';
import StudioBackdrop from './StudioBackdrop';
import ScrollablePicker from './ScrollablePicker';
import {templates,cardColors} from './templates';
import {Card,blank,encode,isGalleryPhoto} from './share';
import {selectDesign,selectOccasion,type StudioDraft} from './draft';
import {normalizePhotoCrop,type PhotoCrop} from './photoCrop';
import {occasions,occasionOf,wishes,defaultWish,occasionGreeting,postcardFilename} from './occasions';
export default function Studio({draft,setDraft}:{draft:StudioDraft;setDraft:Dispatch<SetStateAction<StudioDraft>>}){
  const{card,upload,colors}=draft;
  const occasion=occasionOf(card.occasion),ideas=wishes[occasion];
  const[note,setNote]=useState('');
  const[photos,setPhotos]=useState<{src:string;name:string}[]>([]),[galleryError,setGalleryError]=useState(false);
  const[uploading,setUploading]=useState(false);
  const ref=useRef<HTMLDivElement>(null);
  const actionBar=useRef<HTMLDivElement>(null);
  const template=templates[card.design]??templates[0];
  const color=card.color||template.defaultColor;
  const crop=normalizePhotoCrop(card.photoCrop),hasPhoto=!!(upload||card.photo);
  useEffect(()=>{
    const bar=actionBar.current,page=bar?.closest<HTMLElement>('.maker-page');
    if(!bar||!page)return;
    const measure=()=>page.style.setProperty('--mobile-actions-height',`${Math.ceil(bar.getBoundingClientRect().height)}px`);
    measure();
    const observer=new ResizeObserver(measure);observer.observe(bar);
    return()=>{observer.disconnect();page.style.removeProperty('--mobile-actions-height')};
  },[]);
  useEffect(()=>{
    const controller=new AbortController();
    fetch('/photo-gallery.json',{signal:controller.signal}).then(r=>{if(!r.ok)throw new Error('Gallery unavailable');return r.json()})
      .then(items=>{if(!Array.isArray(items))throw new Error('Invalid gallery');setPhotos(items.filter(p=>isGalleryPhoto(p?.src)&&typeof p.name==='string'))})
      .catch(e=>{if(e.name!=='AbortError')setGalleryError(true)});
    return()=>controller.abort();
  },[]);
  useEffect(()=>{const f=(e:Event)=>setDraft(d=>selectDesign(d,(e as CustomEvent<number>).detail));addEventListener('pick',f);return()=>removeEventListener('pick',f)},[setDraft]);
  const setUpload=(upload:string)=>setDraft(d=>({...d,upload}));
  const set=(p:Partial<Card>)=>{setDraft(d=>({...d,card:{...d.card,...p}}));setNote('')};
  const setPhotoCrop=(photoCrop:PhotoCrop)=>set({photoCrop:normalizePhotoCrop(photoCrop)});
  const chooseDesign=(design:number)=>{
    setDraft(d=>selectDesign(d,design));setNote('');
  };
  const link=()=>`${location.origin}/#c=${encode(card)}`;
  const hasUpload=!!upload&&!!template.photo;
  const copy=async()=>{if(hasUpload){setNote('Save or send this card as an image to include your uploaded photo.');return}try{await navigator.clipboard.writeText(link());setNote('Link copied')}catch{setNote(link())}};
  const render=async()=>{
    await document.fonts.ready;
    await Promise.all(Array.from(ref.current!.querySelectorAll('img')).map(img=>img.decode()));
    return toPng(ref.current!,{pixelRatio:1728/ref.current!.offsetWidth});
  };
  const download=async()=>{try{const a=document.createElement('a');a.href=await render();a.download=postcardFilename(occasion);a.click();setNote('Postcard downloaded')}catch{setNote('Download failed. Check that your chosen photo can load and try again.')}};
  const share=async()=>{
    if(hasUpload){
      try{
        const blob=await(await fetch(await render())).blob();
        const file=new File([blob],postcardFilename(occasion),{type:'image/png'});
        if(navigator.canShare?.({files:[file]})){await navigator.share({title:'Merryverse',files:[file]});return}
        await download();
      }catch(e){if((e as Error).name!=='AbortError')setNote('Could not share the image. Try Save image instead.')}
      return;
    }
    if(!navigator.share)return copy();try{await navigator.share({title:`${occasionGreeting(occasion)} from Merryverse`,url:link()})}catch(e){if((e as Error).name!=='AbortError')copy()}
  };
  const readUpload=async(file?:File)=>{
    if(!file)return;
    if(!/^image\/(jpeg|png|webp|avif|gif)$/.test(file.type)){setNote('Choose a JPG, PNG, WebP, AVIF or GIF image.');return}
    if(file.size>12*1024*1024){setNote('Choose an image smaller than 12 MB.');return}
    setUploading(true);
    try{
      const src=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result as string);reader.onerror=reject;reader.readAsDataURL(file)});
      const img=new Image();img.src=src;await img.decode();
      setUpload(src);set({photo:undefined,photoCrop:undefined});
    }catch{setNote('This image could not be opened. Try another photo.')}finally{setUploading(false)}
  };
  return <section id="write" className="studio">
    <StudioBackdrop occasion={occasion}/>
    <header className="studio-heading"><p className="studio-eyebrow">Merryverse</p>
      <h1 className="serif page-title" data-page-title tabIndex={-1}>A little paper.<br/><em>A little festive magic.</em></h1>
      <p className="studio-intro">Pick a frame, add a memory, send a little love from Fort Kochi.</p>
      <div className="studio-heading-rule" aria-hidden="true"><span/>✧<span/></div>
    </header>
    <div className="studio-layout">
      <div className="studio-preview">
        <div className="studio-preview-label"><span>Your postcard</span><span className="preview-live"><i/>Live preview</span></div>
        <div className={`studio-desk ${card.orientation==='portrait'?'portrait-desk':''}`}>
          <div className={`preview-sleeve mx-auto ${card.orientation==='portrait'?'max-w-md':'w-full'}`}><Postcard ref={ref} card={card} photoOverride={upload} onPhotoCropChange={setPhotoCrop}/></div>
        </div>
        {hasPhoto&&<p className="studio-crop-tip"><Move size={13} aria-hidden="true"/>Drag the photo in your preview to reposition it.</p>}
        <p className="studio-desk-note serif">A keepsake from the coast, made by you.</p>
        <div ref={actionBar} className="studio-action-bar" role="group" aria-label="Postcard actions">
          <div className="studio-actions flex flex-wrap justify-center gap-2"><button type="button" className="btn" onClick={share}><Share2 size={18} aria-hidden="true"/>Send</button><button type="button" className="btn" onClick={copy}><Copy size={18} aria-hidden="true"/>Copy link</button><button type="button" className="btn" onClick={download}><Download size={18} aria-hidden="true"/>Save image</button></div>
          <p role="status" className="studio-status break-all text-center">{note}</p>
        </div></div>
      <div className="studio-controls">
        <fieldset><legend className="text-lg mb-3">Choose an occasion</legend><div className="flex flex-wrap gap-3">
          {occasions.map(o=><button key={o.value} type="button" className="tab" aria-pressed={occasion===o.value} onClick={()=>{setDraft(d=>selectOccasion(d,o.value));setNote('')}}>{o.label}</button>)}
        </div><p className="text-sm mt-2 opacity-80">Changes the card greeting and suggested wishes. Your own message stays yours.</p></fieldset>
        <fieldset><legend className="text-lg mb-3">Card orientation</legend><div className="flex flex-wrap gap-3">
          <button className="tab inline-flex items-center gap-2" aria-pressed={card.orientation==='landscape'} onClick={()=>set({orientation:'landscape'})}><span className="orientation-icon landscape-icon" aria-hidden="true"/>Landscape</button>
          <button className="tab inline-flex items-center gap-2" aria-pressed={card.orientation==='portrait'} onClick={()=>set({orientation:'portrait'})}><span className="orientation-icon portrait-icon" aria-hidden="true"/>Portrait</button>
        </div></fieldset>
        <fieldset><legend className="text-lg mb-3">1. Choose a design</legend><ScrollablePicker id="card-designs" label="Card designs" count={templates.length} kind="designs">{templates.map((t,i)=><button key={t.name} className={`template-choice ${card.design===i?'selected':''}`} aria-pressed={card.design===i} title={t.description} onClick={()=>chooseDesign(i)}>
          <div className="pointer-events-none" aria-hidden="true"><Postcard card={{...blank,occasion,orientation:card.orientation,design:i,color:i===card.design?color:colors[i]||t.defaultColor,msg:defaultWish(occasion),to:'you',from:'me'}}/></div><span>{t.name}</span>
        </button>)}</ScrollablePicker></fieldset>
        <p className="text-sm opacity-80">{template.description}</p>
        <fieldset><legend className="text-lg mb-3">2. Pick your card colour</legend>
          <div className="flex flex-wrap gap-3 items-center">{cardColors.map(c=><button key={c.value} className="colour-swatch" style={{background:c.value}} aria-label={c.name} title={c.name} aria-pressed={color.toLowerCase()===c.value} onClick={()=>set({color:c.value})}>{color.toLowerCase()===c.value&&<span>✓</span>}</button>)}
            <label className="custom-colour">Custom colour<input type="color" value={color} onChange={e=>set({color:e.target.value})}/></label>
          </div><p className="text-sm mt-2 opacity-80">Choose any colour for this design. Your colour choice is remembered as you switch designs.</p>
        </fieldset>
        <fieldset><legend className="text-lg mb-3">3. Add a photo</legend>
          <div className="flex flex-wrap items-center gap-3 mb-3"><label className="btn cursor-pointer">{uploading?'Opening photo…':'Upload your photo'}<input type="file" className="sr-only" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" disabled={uploading} onChange={e=>{void readUpload(e.target.files?.[0]);e.target.value=''}}/></label>
            <button className="tab" aria-pressed={!upload&&!card.photo} onClick={()=>{setUpload('');set({photo:'',photoCrop:undefined})}}>Empty photo box</button></div>
          <p className="text-sm opacity-80 mb-3">Or choose a Fort Kochi scene. Photos fill the frame without stretching.</p>
          {galleryError?<p role="status">Scenery photos could not load. You can still upload your own photo.</p>:<ScrollablePicker id="scenery-photos" label="Scenery photos" count={photos.length} kind="photos">{photos.map(photo=><button key={photo.src} className={`scenery-choice ${card.photo===photo.src&&!upload?'selected':''}`} aria-label={`Use ${photo.name}`} aria-pressed={card.photo===photo.src&&!upload} onClick={()=>{if(card.photo!==photo.src||upload){setUpload('');set({photo:photo.src,photoCrop:undefined})}}}>
            <img src={photo.src} alt={photo.name} loading="lazy"/><span>{photo.name}</span></button>)}</ScrollablePicker>}
          {!photos.length&&!galleryError&&<p className="text-sm">Add scenery images to public/photos/scenery to fill this gallery.</p>}
          {hasPhoto&&<div className="photo-crop-controls" role="group" aria-label="Photo crop controls">
            <div className="photo-crop-header"><p>Fit your photo</p><button className="crop-reset" onClick={()=>set({photoCrop:undefined})}><RotateCcw size={13} aria-hidden="true"/>Reset crop</button></div>
            <p id="photo-crop-hint">Drag the photo in your preview, or use these sliders. Zoom in for more room to move. Arrow keys also move a focused photo.</p>
            <label className="crop-slider-label" htmlFor="photo-zoom">Zoom<output htmlFor="photo-zoom">{Math.round(crop.zoom*100)}%</output></label>
            <input id="photo-zoom" type="range" min="1" max="3" step="0.01" value={crop.zoom} aria-label="Photo zoom" aria-valuetext={`${Math.round(crop.zoom*100)} percent`} onChange={e=>setPhotoCrop({...crop,zoom:Number(e.target.value)})}/>
            <div className="crop-position-sliders"><div>
              <label className="crop-slider-label" htmlFor="photo-position-x">Horizontal position<output htmlFor="photo-position-x">{Math.round(crop.x)}%</output></label>
              <input id="photo-position-x" type="range" min="0" max="100" step="1" value={crop.x} aria-label="Horizontal photo position" onChange={e=>setPhotoCrop({...crop,x:Number(e.target.value)})}/>
              <div className="crop-range-ends" aria-hidden="true"><span>Left</span><span>Right</span></div>
            </div><div>
              <label className="crop-slider-label" htmlFor="photo-position-y">Vertical position<output htmlFor="photo-position-y">{Math.round(crop.y)}%</output></label>
              <input id="photo-position-y" type="range" min="0" max="100" step="1" value={crop.y} aria-label="Vertical photo position" onChange={e=>setPhotoCrop({...crop,y:Number(e.target.value)})}/>
              <div className="crop-range-ends" aria-hidden="true"><span>Top</span><span>Bottom</span></div>
            </div></div>
          </div>}
          {upload&&<p className="text-sm mt-3">Your photo stays in this browser. Save or send the card as an image to include it.</p>}
        </fieldset>
        <fieldset className="studio-letter"><legend className="text-lg mb-3">4. Write a little wish</legend><div className="studio-names">
          <label className="block">To<input className="line" maxLength={30} value={card.to} onChange={e=>set({to:e.target.value})}/></label>
          <label className="block">From<input className="line" maxLength={30} value={card.from} onChange={e=>set({from:e.target.value})}/></label>
        </div><label className="block">Message<textarea className="line" rows={3} maxLength={160} value={card.msg} onChange={e=>set({msg:e.target.value})}/></label>
        <p className="wish-suggestions-label">A little inspiration</p><div className="space-y-2">{ideas.map(m=><button key={m} className="tab block text-left" aria-pressed={card.msg===m} onClick={()=>set({msg:m})}>{m}</button>)}</div></fieldset></div>
    </div></section>;
}
