import type {MouseEvent} from 'react';

export type Page='home'|'create';
export const pageForLocation=(pathname:string,hash=''):Page=>
  pathname.replace(/\/+$/,'')==='/create'||hash==='#write'?'create':'home';

export type Navigate=(event:MouseEvent<HTMLAnchorElement>,path:string,design?:number)=>void;
export const isPlainNavigation=(event:MouseEvent<HTMLAnchorElement>)=>
  event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&!event.defaultPrevented;
