import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import HomePage from './HomePage';

describe('homepage',()=>{
  it('links to the maker and shows completed examples without editor controls',()=>{
    const html=renderToStaticMarkup(<HomePage onNavigate={()=>{}}/>);
    expect(html).toContain('src="/photos/scenery/fort-kochi-christmas-tree.jpg"');
    expect(html).toContain('Create your Christmas postcard');
    expect(html).toContain('href="/create"');
    expect(html.match(/Your chosen Christmas card photo/g)).toHaveLength(3);
    expect(html).not.toContain('Upload your photo');
    expect(html).not.toContain('<textarea');
  });
});
