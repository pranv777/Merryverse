import {useEffect,useRef,useState} from 'react';

export default function useChristmasMusic(){
  const player=useRef<HTMLAudioElement|null>(null);
  const[on,setOn]=useState(false),[available,setAvailable]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
  useEffect(()=>{
    const controller=new AbortController();
    let audio:HTMLAudioElement|undefined;
    const playing=()=>setOn(true),paused=()=>setOn(false);
    const failed=()=>{setOn(false);setError('Christmas music could not play. Check the audio file in public/audio.')};
    fetch('/music.json',{signal:controller.signal})
      .then(r=>{if(!r.ok)throw new Error('Music list unavailable');return r.json()})
      .then(tracks=>{
        if(controller.signal.aborted||!Array.isArray(tracks))return;
        const track=tracks.find(t=>typeof t?.src==='string'&&/^\/audio\/[^/\\?#]+\.(mp3|wav|ogg|m4a)$/i.test(t.src));
        if(!track)return;
        audio=new Audio();audio.preload='none';audio.src=track.src;audio.loop=true;audio.volume=.25;
        audio.addEventListener('playing',playing);audio.addEventListener('pause',paused);audio.addEventListener('error',failed);
        player.current=audio;setAvailable(true);
      })
      .catch(e=>{if(e.name!=='AbortError')setError('Christmas music is unavailable.')});
    return()=>{
      controller.abort();
      if(audio){audio.removeEventListener('playing',playing);audio.removeEventListener('pause',paused);audio.removeEventListener('error',failed);audio.pause();audio.removeAttribute('src');audio.load()}
      player.current=null;
    };
  },[]);
  const toggle=async()=>{
    const audio=player.current;if(!audio||busy)return;
    setError('');
    if(!audio.paused){audio.pause();return}
    setBusy(true);
    try{await audio.play()}catch{setOn(false);setError('Could not play Christmas music. Check the file and try again.')}finally{setBusy(false)}
  };
  return {on,available,busy,error,toggle};
}
