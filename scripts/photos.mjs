// Downloads real Fort Kochi photos from Wikimedia Commons with their credits.
import {writeFile,readFile,mkdir} from 'node:fs/promises';
const files={nets:'Kochi chinese fishing-net-20080215-01a.jpg',dusk:'India - Fishing nets - 0819.jpg',boats:'Fort Kochi fishing boats.jpg',beach:'Fort Kochi Beachside.jpg',square:'Vasco da Gama Square, Fort Kochi, Ernakulam, Kerala, India,2026-09-07.jpg'};
const headers={'User-Agent':'ChristmasInFortKochi/1.0 (photo setup script)'};
await mkdir('public/photos',{recursive:true});
let credits={};try{credits=JSON.parse(await readFile('public/photos/credits.json','utf8'))}catch{}
for(const[key,name]of Object.entries(files)){
  if(credits[key])continue;
  try{
    const q=new URLSearchParams({action:'query',format:'json',titles:'File:'+name,prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'1920'});
    const data=await(await fetch('https://commons.wikimedia.org/w/api.php?'+q,{headers})).json();
    const info=Object.values(data.query.pages)[0].imageinfo?.[0];
    if(!info)throw Error('not found');
    const m=info.extmetadata,license=m.LicenseShortName?.value??'';
    if(!/^(CC0|CC BY(-SA)? |Public domain)/i.test(license))throw Error('licence not allowed: '+license);
    const res=await fetch(info.thumburl,{headers});if(!res.ok)throw Error(res.status);
    await writeFile(`public/photos/${key}.jpg`,Buffer.from(await res.arrayBuffer()));
    credits[key]={author:(m.Artist?.value??'Unknown').replace(/<[^>]+>/g,'').trim(),license,page:info.descriptionurl};
    console.log('saved',key);
  }catch(e){console.warn('could not get',name,'-',e.message)}
}
await writeFile('public/photos/credits.json',JSON.stringify(credits,null,2));
