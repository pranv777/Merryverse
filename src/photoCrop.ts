export interface PhotoCrop{zoom:number;x:number;y:number}
export interface PhotoOverflow{x:number;y:number}
export const defaultPhotoCrop:PhotoCrop={zoom:1,x:50,y:50};

export function normalizePhotoCrop(input:unknown):PhotoCrop{
  const value=input&&typeof input==='object'?input as Partial<PhotoCrop>:{};
  const number=(v:unknown,fallback:number,min:number,max:number)=>
    typeof v==='number'&&Number.isFinite(v)?Math.round(Math.min(max,Math.max(min,v))*100)/100:fallback;
  return {zoom:number(value.zoom,1,1,3),x:number(value.x,50,0,100),y:number(value.y,50,0,100)};
}

// The same cover fit used by object-fit, including the additional user-selected zoom.
export function photoOverflow(width:number,height:number,imageWidth:number,imageHeight:number,zoom:number):PhotoOverflow{
  if(![width,height,imageWidth,imageHeight].every(n=>Number.isFinite(n)&&n>0))return {x:0,y:0};
  const scale=Math.max(width/imageWidth,height/imageHeight)*normalizePhotoCrop({zoom}).zoom;
  return {x:Math.max(0,imageWidth*scale-width),y:Math.max(0,imageHeight*scale-height)};
}

export function panPhotoCrop(start:PhotoCrop,dx:number,dy:number,overflow:PhotoOverflow):PhotoCrop{
  return normalizePhotoCrop({...start,
    x:start.x-(overflow.x>0?dx/overflow.x*100:0),
    y:start.y-(overflow.y>0?dy/overflow.y*100:0),
  });
}
