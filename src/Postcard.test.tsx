import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import Postcard from './Postcard';
import {templates,type Orientation} from './templates';
import {blank} from './share';

describe('postcard photos and orientation',()=>{
  it('renders the saved photo crop consistently in every design',()=>{
    for(let design=0;design<templates.length;design++){
      const html=renderToStaticMarkup(<Postcard card={{...blank,design,photo:'/photos/scenery/fort-kochi-christmas-tree.jpg',photoCrop:{zoom:2,x:20,y:75}}}/>);
      expect(html).toContain('class="photo-viewport"');
      expect(html).toContain('object-position:20% 75%');
      expect(html).toContain('transform:scale(2)');
      expect(html).toContain('transform-origin:20% 75%');
      expect(html).not.toContain('Photo position');
    }
  });
  it('keeps edit controls outside the postcard artwork',()=>{
    const html=renderToStaticMarkup(<Postcard card={{...blank,photo:'/photos/scenery/fort-kochi-christmas-tree.jpg'}} onPhotoCropChange={()=>{}}/>);
    expect(html).toContain('aria-label="Photo position"');
    expect(html).not.toContain('type="range"');
    expect(html).not.toContain('Reset crop');
  });
  it.each<Orientation>(['landscape','portrait'])('starts every %s template with an empty photo window',orientation=>{
    for(let design=0;design<templates.length;design++){
      const html=renderToStaticMarkup(<Postcard card={{...blank,design,orientation}}/>);
      expect(html).toContain('Your favourite memory');
      expect(html).not.toContain('Your chosen Christmas card photo');
      expect(html).not.toContain('/photos/scenery/fort-kochi-waterfront-christmas.png');
      expect(html).toContain(`orientation-${orientation}`);
    }
  });
  it.each<Orientation>(['landscape','portrait'])('retains the chosen heritage photo in %s',orientation=>{
    const html=renderToStaticMarkup(<Postcard card={{...blank,design:0,orientation,photo:'/photos/scenery/fort-kochi-christmas-tree.jpg'}}/>);
    expect(html).toContain('src="/photos/scenery/fort-kochi-christmas-tree.jpg"');
    expect(html).toContain('Your chosen Christmas card photo');
  });
  it('repositions heritage decorations in landscape without stretching the whole frame',()=>{
    const html=renderToStaticMarkup(<Postcard card={{...blank,design:0}}/>);
    expect(html).toContain('viewBox="0 0 400 300"');
    expect(html).toContain('heritage-corner top-left');
    expect(html).not.toContain('class="card-frame-overlay"');
  });
});
