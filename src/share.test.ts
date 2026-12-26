import {describe,it,expect} from 'vitest';
import {encode,decode,blank} from './share';
import {legacyPhotoPaths} from './photoPaths';
describe('share links',()=>{
  it.each(Object.entries(legacyPhotoPaths))('keeps a shared card using the old photo path %s working',(oldPath,newPath)=>{
    expect(decode(encode({...blank,photo:oldPath}))?.photo).toBe(newPath);
  });
  it('preserves zoom and position in a scenery card link',()=>{
    const c={...blank,photo:'/photos/scenery/fort-kochi-christmas-tree.jpg',photoCrop:{zoom:2.35,x:18,y:72}};
    expect(decode(encode(c))).toEqual(c);
  });
  it('clamps untrusted crop settings in shared cards',()=>{
    expect(decode(encode({...blank,photoCrop:{zoom:20,x:-500,y:500}}))?.photoCrop).toEqual({zoom:3,x:0,y:100});
  });
  it('keeps older cards without crop settings compatible',()=>{
    expect(decode(encode(blank))).not.toHaveProperty('photoCrop');
  });
  it.each([5,6,7,8,9])('preserves new design %i with a chosen colour, orientation and photo',design=>{
    const c={...blank,design,color:'#4d2948',orientation:design%2?'portrait' as const:'landscape' as const,photo:'/photos/scenery/fort-kochi-christmas-tree.jpg'};
    expect(decode(encode(c))).toEqual(c);
  });
  it('starts new cards in landscape',()=>expect(blank.orientation).toBe('landscape'));
  it.each(['landscape','portrait'] as const)('preserves %s orientation with photo and colour',orientation=>{
    const c={...blank,orientation,design:0,photo:'/photos/scenery/fort-kochi-christmas-tree.jpg',color:'#172b48'};
    expect(decode(encode(c))).toEqual(c);
  });
  it('keeps legacy links without orientation in portrait',()=>{
    const {orientation,...legacy}=blank;
    const bytes=new TextEncoder().encode(JSON.stringify(legacy));
    expect(decode(btoa(String.fromCharCode(...bytes)))).toMatchObject({orientation:'portrait'});
  });
  it('round-trips Malayalam and emoji',()=>{const c={...blank,to:'അമ്മ',msg:'ക്രിസ്മസ് ആശംസകൾ ⭐',design:0,theme:2};expect(decode(encode(c))).toEqual(c)});
  it('rejects broken links',()=>expect(decode('%%%')).toBeNull());
  it('clamps unsafe values',()=>expect(decode(encode({...blank,design:99,msg:'a'.repeat(500)}))).toMatchObject({design:0,msg:'a'.repeat(160)}));
  it('preserves a scenery photo and photo template in shared cards',()=>{
    const c={...blank,design:3,photo:'/photos/Christmas%20evening.jpg'};
    expect(decode(encode(c))).toEqual(c);
  });
  it('keeps original cards without a photo compatible',()=>{
    const c={...blank,design:0};expect(decode(encode(c))).toEqual(c);
  });
  it('preserves a custom colour independently of design and scenery',()=>{
    const c={...blank,design:4,color:'#2A5B74',photo:'/photos/scenery/fort-kochi-christmas-tree.jpg'};
    expect(decode(encode(c))).toEqual(c);
  });
  it('preserves an explicitly empty photo window on the heritage card',()=>{
    const c={...blank,design:0,photo:''};expect(decode(encode(c))).toEqual(c);
  });
  it.each(['red','url(https://example.com/a)',';background:red','#12345'])('ignores invalid card colours: %s',color=>{
    expect(decode(encode({...blank,color}))).not.toHaveProperty('color');
  });
  it.each(['https://example.com/photo.jpg','data:image/png;base64,abc','/photos/../private.jpg','/photos/scenery/fort-kochi-christmas-tree.jpg?remote=1'])(
    'ignores non-gallery photo sources: %s',photo=>expect(decode(encode({...blank,photo}))).not.toHaveProperty('photo')
  );
});
