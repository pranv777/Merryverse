import {describe,it,expect} from 'vitest';
import {normalizePhotoCrop,photoOverflow,panPhotoCrop,defaultPhotoCrop} from './photoCrop';

describe('photo cropping',()=>{
  it('starts with a centered cover fit',()=>expect(normalizePhotoCrop(undefined)).toEqual({zoom:1,x:50,y:50}));
  it('clamps invalid crop values to prevent gaps or excessive scaling',()=>{
    expect(normalizePhotoCrop({zoom:9,x:-90,y:200})).toEqual({zoom:3,x:0,y:100});
    expect(normalizePhotoCrop({zoom:0,x:NaN,y:'20'})).toEqual({zoom:1,x:50,y:50});
  });
  it('pans a wide photo within a square frame at its original cover fit',()=>{
    const overflow=photoOverflow(200,200,400,200,1);
    expect(overflow).toEqual({x:200,y:0});
    expect(panPhotoCrop(defaultPhotoCrop,50,80,overflow)).toEqual({zoom:1,x:25,y:50});
  });
  it('uses the zoomed overflow when moving in both directions',()=>{
    const overflow=photoOverflow(200,200,400,200,2);
    expect(overflow).toEqual({x:600,y:200});
    expect(panPhotoCrop({zoom:2,x:50,y:50},60,-20,overflow)).toEqual({zoom:2,x:40,y:60});
  });
  it('handles square and unloaded images without division by zero',()=>{
    expect(panPhotoCrop(defaultPhotoCrop,100,-100,photoOverflow(200,200,200,200,1))).toEqual(defaultPhotoCrop);
    expect(photoOverflow(200,200,0,0,1)).toEqual({x:0,y:0});
  });
  it('stops at the image boundaries when dragged beyond the frame',()=>{
    expect(panPhotoCrop({zoom:2,x:50,y:50},9999,-9999,{x:200,y:200})).toEqual({zoom:2,x:0,y:100});
  });
  it.each([[200,200,400,200],[340,240,200,900],[120,120,2000,100]])('keeps the frame covered for aspect ratios %j',(...sizes)=>{
    const [width,height,imageWidth,imageHeight]=sizes;
    for(const zoom of [1,1.5,3]){
      const overflow=photoOverflow(width,height,imageWidth,imageHeight,zoom);
      for(const value of [0,50,100]){
        const left=-overflow.x*value/100,top=-overflow.y*value/100;
        expect(left).toBeLessThanOrEqual(0);expect(top).toBeLessThanOrEqual(0);
        expect(left+width+overflow.x).toBeGreaterThanOrEqual(width-1e-8);
        expect(top+height+overflow.y).toBeGreaterThanOrEqual(height-1e-8);
      }
    }
  });
});
