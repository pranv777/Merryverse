import {describe,it,expect} from 'vitest';
import {pageForLocation} from './navigation';

describe('page navigation',()=>{
  it('opens the homepage independently of the editor',()=>expect(pageForLocation('/')).toBe('home'));
  it.each(['/create','/create/'])('opens the maker directly at %s',path=>expect(pageForLocation(path)).toBe('create'));
  it('keeps old editor bookmarks working',()=>expect(pageForLocation('/','#write')).toBe('create'));
  it('does not treat an examples anchor as an editor request',()=>expect(pageForLocation('/','#postcards')).toBe('home'));
});
