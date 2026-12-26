import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import HomeSlideshow,{nextReadyPhoto} from './HomeSlideshow';

describe('homepage slideshow',()=>{
  it('includes the existing tree and both supplied photos in a stable photo frame',()=>{
    const html=renderToStaticMarkup(<HomeSlideshow/>);
    expect(html).toContain('/photos/scenery/fort-kochi-christmas-tree.jpg');
    expect(html).toContain('/photos/scenery/fort-kochi-christmas-tree-wide.avif');
    expect(html).toContain('/photos/scenery/fort-kochi-church-christmas.png');
    expect(html).not.toContain('<button');
    expect(html).toContain('data-active-photo="1"');
  });
  it('cycles in order and returns to the first photo',()=>{
    expect(nextReadyPhoto(0,[true,true,true])).toBe(1);
    expect(nextReadyPhoto(1,[true,true,true])).toBe(2);
    expect(nextReadyPhoto(2,[true,true,true])).toBe(0);
  });
  it('keeps an unloaded or failed photo out of the rotation',()=>{
    expect(nextReadyPhoto(0,[true,false,true])).toBe(2);
    expect(nextReadyPhoto(0,[true,false,false])).toBe(0);
  });
});
