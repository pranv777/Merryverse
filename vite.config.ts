import {defineConfig, type Plugin} from 'vite';
import react from '@vitejs/plugin-react';
import {existsSync,readdirSync} from 'node:fs';
import {resolve,relative} from 'node:path';

// Public assets stay plain files: discover them in dev and emit a gallery at build time.
function photoGallery():Plugin{
  let publicDir='';
  const scan=()=>['photos/scenery'].flatMap(folder=>{
    const dir=resolve(publicDir,folder);
    if(!existsSync(dir))return [];
    return readdirSync(dir,{withFileTypes:true}).filter(file=>file.isFile()&&/\.(jpe?g|png|webp|avif|gif)$/i.test(file.name))
      .sort((a,b)=>a.name.localeCompare(b.name)).map(file=>({
        src:`/${folder}/${encodeURIComponent(file.name)}`,
        name:file.name.replace(/\.[^.]+$/,'').replace(/[-_]/g,' '),
      }));
  });
  const scanMusic=()=>{
    const dir=resolve(publicDir,'audio');
    if(!existsSync(dir))return [];
    return readdirSync(dir,{withFileTypes:true})
      .filter(file=>file.isFile()&&/\.(mp3|wav|ogg|m4a)$/i.test(file.name))
      .sort((a,b)=>a.name.localeCompare(b.name))
      .map(file=>({src:`/audio/${encodeURIComponent(file.name)}`,name:file.name.replace(/\.[^.]+$/,'').replace(/[-_]/g,' ')}));
  };
  return {
    name:'photo-gallery',
    configResolved(config){publicDir=config.publicDir},
    configureServer(server){
      server.middlewares.use((req,res,next)=>{
        const path=req.url?.split('?')[0];
        if(path!=='/photo-gallery.json'&&path!=='/music.json')return next();
        res.setHeader('Content-Type','application/json');
        res.setHeader('Cache-Control','no-store');
        res.end(JSON.stringify(path==='/music.json'?scanMusic():scan()));
      });
      const refresh=(file:string)=>{
        const path=relative(publicDir,file).replace(/\\/g,'/');
        if(/^photos\/scenery\/[^/]+\.(jpe?g|png|webp|avif|gif)$/i.test(path)||/^audio\/[^/]+\.(mp3|wav|ogg|m4a)$/i.test(path))server.ws.send({type:'full-reload'});
      };
      server.watcher.on('add',refresh).on('unlink',refresh).on('change',refresh);
    },
    generateBundle(){
      this.emitFile({type:'asset',fileName:'photo-gallery.json',source:JSON.stringify(scan())});
      this.emitFile({type:'asset',fileName:'music.json',source:JSON.stringify(scanMusic())});
    },
  };
}
export default defineConfig({plugins:[react(),photoGallery()],build:{rollupOptions:{input:{home:resolve('index.html'),create:resolve('create/index.html')}}}});
