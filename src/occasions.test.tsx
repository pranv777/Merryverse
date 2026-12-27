import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blank,encode,decode} from './share';
import {templates} from './templates';
import {newDraft,selectOccasion,selectDesign} from './draft';
import {occasions,wishes,occasionOf,postcardFilename} from './occasions';
import Postcard from './Postcard';
import StudioBackdrop from './StudioBackdrop';

describe('occasions',()=>{
  it.each(occasions)('preserves $label in a shared card',({value})=>{
    const card={...blank,occasion:value,design:12,photoCrop:{zoom:2,x:30,y:60}};
    expect(decode(encode(card))).toEqual(card);
  });
  it('opens old shared cards as Christmas and normalizes invalid occasions',()=>{
    const {occasion,...legacy}=blank;
    expect(occasionOf(decode(encode(legacy))?.occasion)).toBe('christmas');
    expect(decode(encode({...blank,occasion:'unknown' as any}))?.occasion).toBe('christmas');
  });
  it('updates a suggested wish while preserving personal content and photo settings',()=>{
    const draft=newDraft();draft.upload='data:image/png;base64,local';draft.card.photoCrop={zoom:2,x:30,y:60};
    const next=selectOccasion(draft,'new-year');
    expect(next.card.msg).toBe(wishes['new-year'][0]);
    expect(next.upload).toBe(draft.upload);expect(next.card.photoCrop).toEqual(draft.card.photoCrop);
    next.card.msg='Amma, thank you for always being there for me.';
    expect(selectOccasion(next,'both').card.msg).toBe(next.card.msg);
    expect(selectDesign(next,12).card.occasion).toBe('new-year');
  });
  it.each(['landscape','portrait'] as const)('renders the selected greeting in every %s design',orientation=>{
    for(let design=0;design<templates.length;design++)for(const occasion of ['new-year','both'] as const){
      const html=renderToStaticMarkup(<Postcard card={{...blank,msg:wishes[occasion][0],occasion,orientation,design}}/>);
      expect(html).toContain('Happy New Year');
      expect(html).not.toContain('class="card-frame-overlay"');
      if(occasion==='new-year')expect(html).not.toContain('Merry Christmas');
    }
  });
  it('uses appropriate filenames and postal dates',()=>{
    expect(postcardFilename('new-year')).toBe('merryverse-new-year.png');
    expect(postcardFilename('both')).toBe('merryverse-christmas-new-year.png');
    expect(renderToStaticMarkup(<StudioBackdrop occasion="new-year"/>)).toContain('01 JAN');
    expect(renderToStaticMarkup(<StudioBackdrop occasion="both"/>)).toContain('DEC → JAN');
  });
});
