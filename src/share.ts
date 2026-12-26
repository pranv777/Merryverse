import {templates,isCardColor,type Orientation} from './templates';
import {normalizePhotoCrop,type PhotoCrop} from './photoCrop';
import {legacyPhotoPaths} from './photoPaths';
export interface Card{to:string;from:string;msg:string;design:number;theme:number;photo?:string;color?:string;orientation:Orientation;photoCrop?:PhotoCrop}
export const blank:Card={to:'',from:'',msg:'May your Christmas glow like a star lantern on Princess Street.',design:1,theme:0,orientation:'landscape'};
export const isGalleryPhoto=(src:unknown):src is string=>typeof src==='string'&&/^\/(photos(?:\/scenery)?|cards)\/[^/\\?#]+\.(jpe?g|png|webp|avif|gif)$/i.test(src);
export function encode(c:Card){
  const bytes=new TextEncoder().encode(JSON.stringify(c));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
export function decode(s:string):Card|null{
  try{
    const bin=atob(s.replace(/-/g,'+').replace(/_/g,'/'));
    const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(bin,ch=>ch.charCodeAt(0))));
    if(typeof o.to!=='string'||typeof o.from!=='string'||typeof o.msg!=='string')return null;
    if(typeof o.photo==='string')o.photo=legacyPhotoPaths[o.photo]??o.photo;
    const idx=(n:unknown,max:number)=>Number.isInteger(n)&&(n as number)>=0&&(n as number)<max?n as number:0;
    return{to:o.to.slice(0,30),from:o.from.slice(0,30),msg:o.msg.slice(0,160),design:idx(o.design,templates.length),theme:idx(o.theme,3),orientation:o.orientation==='landscape'?'landscape':'portrait',...(o.photo===''||isGalleryPhoto(o.photo)?{photo:o.photo}:{}),...(isCardColor(o.color)?{color:o.color}:{}),...(o.photoCrop&&typeof o.photoCrop==='object'&&!Array.isArray(o.photoCrop)?{photoCrop:normalizePhotoCrop(o.photoCrop)}:{})};
  }catch{return null}
}
