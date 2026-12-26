import {describe,it,expect} from 'vitest';
import {cardPalette,templates,cardFrame,type Orientation} from './templates';

describe('card designs',()=>{
  it('offers distinct layouts independently of the selected colour',()=>{
    expect(new Set(templates.map(t=>t.layout)).size).toBe(templates.length);
  });
  it('uses square photo slots for all new designs',()=>{
    for(const t of templates.filter(t=>t.layout!=='classic')){
      const [w,h]=t.ratio.split('/').map(Number);
      expect(t.photo.width*w).toBeCloseTo(t.photo.height*h);
      expect(t.photo.top+t.photo.height).toBeLessThan(t.message.top);
    }
  });
  it('keeps editable backgrounds and readable text for light and dark colours',()=>{
    expect(cardPalette('#ffffff')).toMatchObject({background:'#ffffff',ink:'#52341f'});
    expect(cardPalette('#000000')).toMatchObject({background:'#000000',ink:'#fff0cd'});
  });
  it.each<Orientation>(['landscape','portrait'])('keeps %s photo and greeting boxes inside the card and apart',orientation=>{
    for(const t of templates){
      const frame=cardFrame(t,orientation);
      for(const box of [frame.photo,frame.message,frame.names]){
        expect(box.left).toBeGreaterThanOrEqual(0);expect(box.top).toBeGreaterThanOrEqual(0);
        expect(box.left+box.width).toBeLessThanOrEqual(100);expect(box.top+box.height).toBeLessThanOrEqual(100);
      }
      const a=frame.photo,b=frame.message;
      expect(a.left+a.width<=b.left||b.left+b.width<=a.left||a.top+a.height<=b.top||b.top+b.height<=a.top).toBe(true);
    }
  });
  it('uses square landscape photo windows with a wider card ratio',()=>{
    for(const t of templates){
      const frame=cardFrame(t,'landscape');
      const [w,h]=frame.ratio.split('/').map(Number);
      expect(w).toBeGreaterThan(h);
      expect(frame.photo.width*w).toBeCloseTo(frame.photo.height*h);
    }
  });
});
