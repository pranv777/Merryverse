import {describe,it,expect} from 'vitest';
import {newDraft,selectDesign} from './draft';

describe('card draft',()=>{
  it('keeps the photo crop when changing template or navigating with the same draft',()=>{
    const draft=newDraft();draft.card.photoCrop={zoom:1.8,x:25,y:63};
    expect(selectDesign(draft,9).card.photoCrop).toEqual(draft.card.photoCrop);
  });
  it('keeps a personal photo, orientation and text when selecting a homepage example',()=>{
    const draft=newDraft();draft.upload='data:image/png;base64,test';
    draft.card={...draft.card,to:'Amma',from:'Me',msg:'Christmas wishes',orientation:'portrait',color:'#4d2948'};
    const next=selectDesign(draft,2);
    expect(next.upload).toBe(draft.upload);
    expect(next.card).toMatchObject({design:2,to:'Amma',from:'Me',msg:'Christmas wishes',orientation:'portrait'});
    expect(next.colors[1]).toBe('#4d2948');
    expect(selectDesign(next,1).card.color).toBe('#4d2948');
  });
  it('leaves new editor photo boxes empty even when examples contain photos',()=>{
    expect(selectDesign(newDraft(),0).card.photo).toBeUndefined();
  });
  it('keeps gallery photos when switching designs',()=>{
    const draft=newDraft();draft.card.photo='/photos/scenery/fort-kochi-christmas-tree.jpg';
    expect(selectDesign(draft,3).card.photo).toBe('/photos/scenery/fort-kochi-christmas-tree.jpg');
  });
  it('ignores an unavailable example design',()=>{
    const draft=newDraft();expect(selectDesign(draft,99)).toBe(draft);
  });
});
