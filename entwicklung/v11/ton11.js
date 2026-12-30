
// ===== Variante 11, Runde 14: Ton in der Wiederholung und im Clip. Dieselben Geräusche wie beim Fahren, aus den aufgenommenen Zuständen neu erzeugt, ohne Belohnungstöne =====
if(typeof document!=='undefined'&&typeof addEventListener==='function')addEventListener('load',()=>{const so0=soundTick;soundTick=function(){const q=WIED.an&&WIED.ton;if(!q){WIED.ton=null;return so0()}
 const S0=S,m0=mode,b0=CFG.belt;try{S=q.s;mode=WIED.lauf&&!WIED.zieht?(q.m?'fall':'play'):'pause';CFG.belt=0;so0();if(typeof mxTon==='function')mxTon(mode==='play'&&MX()?S:null)}finally{S=S0;mode=m0;CFG.belt=b0}}});
// Tonspur für den Clip: hängt am Ausgang des Spiels, das Mikrofon ist nicht dabei
WIED.spur=function(){if(!CFG.snd||typeof AC==='undefined'||!AC||!SN||!AC.createMediaStreamDestination)return null;try{if(AC.state!=='running')AC.resume();const d=AC.createMediaStreamDestination(),g=AC.createGain(),k=AC.createDynamicsCompressor();g.gain.value=3.2;SN.out.connect(g);g.connect(k);k.connect(d);return{t:d.stream.getAudioTracks()[0],aus(){try{SN.out.disconnect(g)}catch(e){}}}}catch(e){return null}};
