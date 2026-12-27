import {forwardRef,type CSSProperties} from 'react';
import {templates,cardPalette,isCardColor,cardFrame} from './templates';
import CardDecorations from './CardDecorations';
import PhotoViewport from './PhotoViewport';
import type {PhotoCrop} from './photoCrop';
import type {Card} from './share';
import {occasionOf,occasionGreeting} from './occasions';
const pct=(b:{left:number;top:number;width:number;height:number})=>({left:`${b.left}%`,top:`${b.top}%`,width:`${b.width}%`,height:`${b.height}%`});
export default forwardRef<HTMLDivElement,{card:Card;photoOverride?:string;onPhotoCropChange?:(crop:PhotoCrop)=>void}>(function Postcard({card,photoOverride,onPhotoCropChange},ref){
  const t=templates[card.design]??templates[0];
  const orientation=card.orientation;
  const frame=cardFrame(t,orientation);
  const occasion=occasionOf(card.occasion);
  const originalPortrait=!!t.overlay&&orientation==='portrait'&&occasion==='christmas';
  const heading=occasion==='christmas'?(t.title||(t.layout==='polaroid'?'Christmas memories':'Merry Christmas')):occasionGreeting(occasion);
  const subtitle=occasion==='christmas'?(t.subtitle||(t.layout==='polaroid'?'LOVE, LIGHT & A LITTLE SEA BREEZE':'CHRISTMAS IN FORT KOCHI')):occasion==='new-year'?'NEW BEGINNINGS · FROM FORT KOCHI':'FESTIVE WISHES · FROM FORT KOCHI';
  const photo=photoOverride||card.photo;
  const palette=cardPalette(isCardColor(card.color)?card.color:t.defaultColor);
  const messageSize=orientation==='landscape'?(card.msg.length>110?'1.8cqw':card.msg.length>70?'2.2cqw':'2.7cqw'):
    t.layout==='classic'?(card.msg.length>100?'1.4cqw':card.msg.length>45?'1.8cqw':'2.2cqw'):
    t.layout==='lanterns'?(card.msg.length>90?'1.8cqw':'2.8cqw'):
    t.layout==='gift'?(card.msg.length>90?'2.2cqw':'3cqw'):
    card.msg.length>90?'2.5cqw':'3.3cqw';
  const style={aspectRatio:frame.ratio,containerType:'inline-size','--card-bg':palette.background,'--card-ink':palette.ink,'--card-gold':palette.gold,'--card-muted':palette.muted} as CSSProperties;
  return <div className="w-full">
    <div ref={ref} className={`relative w-full overflow-hidden serif postcard layout-${t.layout} orientation-${orientation} occasion-${occasion}`} style={style}>
      {!originalPortrait&&<div className="card-heading" style={frame.heading?pct(frame.heading):t.layout==='classic'?pct({left:10,top:6,width:80,height:16}):undefined}><div className="card-kicker">{t.layout==='classic'?'WARMEST HOLIDAY WISHES':'A LITTLE FORT KOCHI MAGIC'}</div><h3>{heading}</h3><p>{subtitle}</p></div>}
      <div className="absolute card-photo" style={pct(frame.photo)}>
        {photo?<PhotoViewport src={photo} crop={card.photoCrop} onChange={onPhotoCropChange}/>:<div className="photo-placeholder"><span>✧</span><p>Your favourite memory</p><small>Add a photo or choose a Fort Kochi scene</small></div>}
      </div>
      {originalPortrait?<img src={t.overlay} alt="" className="card-frame-overlay"/>:<CardDecorations layout={t.layout} orientation={orientation}/>}
      {t.overlay&&orientation==='landscape'&&<div className="heritage-corners" aria-hidden="true">{['top-left','top-right','bottom-left','bottom-right'].map(corner=><div key={corner} className={`heritage-corner ${corner}`}><img src={t.overlay} alt=""/></div>)}</div>}
      <p className="absolute card-message flex items-center justify-center text-center italic break-words overflow-hidden" style={{...pct(frame.message),fontSize:messageSize,lineHeight:1.25,padding:'0 1cqw'}}>{card.msg}</p>
      <p className="absolute card-names text-center overflow-hidden" style={{...pct(frame.names),fontSize:orientation==='landscape'?'2cqw':'2.4cqw'}}>For {card.to||'you'} · With love, {card.from||'me'}</p>
    </div></div>;
});
