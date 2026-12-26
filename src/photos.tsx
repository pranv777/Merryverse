import {useEffect,useState} from 'react';
export type Credits=Record<string,{author:string;license:string;page:string}>;
export function useCredits(){const[c,set]=useState<Credits>({});useEffect(()=>{fetch('/photos/credits.json').then(r=>r.json()).then(set).catch(()=>{})},[]);return c}
export const Photo=({k,src,className='',filter}:{k:string;src?:string;className?:string;filter?:string})=>
  <div className={`overflow-hidden bg-[#6b4a3a] ${className}`} style={{backgroundImage:`url("${src||`/photos/${k}.jpg`}")`,backgroundSize:'cover',backgroundPosition:'center',filter}}/>;
