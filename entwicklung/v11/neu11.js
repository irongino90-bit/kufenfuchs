
// ===== Variante 11, Runde 57 (Nero 31.12., 11:08: «gibt es ein Update von der Version 11?»): «Was ist neu» im Startmenü und Hinweis auf eine neuere Fassung =====
// Eine offene Seite lädt auf dem Handy nie von selbst neu. Darum fragt sie nach fassung.json (nur der Name der Fassung): beim Öffnen, beim Zurückkommen und alle fünf Minuten.
// Neu geladen wird nie während der Fahrt: Knopf in Menü, Pause und am Schluss. War die Seite über zehn Minuten im Hintergrund und steht im Startmenü, lädt sie selber
const NEU={L:[[64,'Wie flüssig läuft es?','Das Spiel misst selber, je Ort. Die Zahl steht hier unten im Menü und in der Pause.'],
 [63,'Rangliste auf dem Handy','Wer hält den Rekord? Vergleicht alle Spieler auf diesem Gerät, im Hauptmenü.'],
 [62,'Auto auch am Homespot','Es steht auf der Strasse am Damm. In Flims wartet es unten am Runca-Trail. Dazu Webcams im Spot-Bericht.'],
 [61,'Dein Auto steht am Spot','Mit Bus oder Pickup hinfahren: Es steht dort, mit deiner Ladung. Daneben «Weiterfahren».'],
 [60,'Menü mit der Hand','Offene Hand vor der Kamera führt, Faust drückt. In den Einstellungen «Menü per Hand».'],
 [59,'Auto selber beladen','Auf der Karte eine Hinfahrt mit Bus oder Pickup wählen, dann «Auto beladen: selber».'],
 [58,'Segnes Trail bis Flims','Oben Steinplatten und enge Kehren, unten Sprünge, dann weiter im Runca-Trail.','osegnes',3],
 [57,'Neue Fassung auf einen Blick','Diese Liste, und ein gelber Knopf, sobald eine neuere Fassung bereitliegt.'],
 [56,'Pullis und T-Shirts mit Motiv','Sechs Entwürfe oder selber gestaltet, in «Mein Rider» unter Kleider.','rider'],
 [55,'Nagens Trail bis Flims','Mit dem Bike über die Alp und durchs Green Valley, dann weiter im Runca-Trail.','onagens',4],
 [54,'Luftseilbahn im Sommer','Am Ende des Never End Trails wieder hinauf auf den Crap Sogn Gion.','onever',4],
 [53,'Never End Trail Laax','6,4 Kilometer mit dem Bike vom Crap Sogn Gion hinunter.','onever',0],
 [52,'Mit dem Auto zu allen Spots','Am östlichen Rand von Aarau auf die Autobahn und das Ziel wählen.','oaarau',0],
 [51,'Von Erlinsbach nach Aarau fahren','Das Auto steht beim LABOR9-Shop.','oerli',0],
 [49,'Vom Pont Neuf zuschauen','Oben am Geländer stehen, unten zieht die Winde einen Surfer durch.','aare','bzusch'],
 [48,'Sets je Spot','Outfit und Brett für jeden Ort, beim Start von selbst angezogen.','rider'],
 [46,'Bahnhof Aarau','Perrons, Unterführungen und Züge.','oaarau',1],
 [44,'Jahreszeiten','Frühling, Herbst und Winter an den echten Orten, in den Einstellungen.'],
 [43,'Tagebuch','Deine echten Sessions neben denen im Spiel, in der Schweizer Karte beim Ort.','karte']],
 r:100,neu:0,t:0,weg:0,lauf:0,
 gesehen(v){try{if(v){localStorage.setItem('kf11_neu',String(v));return v}return+localStorage.getItem('kf11_neu')||0}catch(e){return this.r}},
 ruhig(){return mode!=='play'&&!(typeof REISE!=='undefined'&&REISE.an)&&!WIED.an&&['menu','pausem','end'].some(i=>document.getElementById(i).classList.contains('on'))},
 async frag(){if(this.lauf||window.MPFAD||!/^http/.test(location.href))return;this.lauf=1;this.t=Date.now();try{const r=await fetch('fassung.json?n='+this.t,{cache:'no-store'});if(r.ok){const q=await r.json();this.neu=q&&typeof q.s==='string'&&q.s!==STAND?q.s:0}}catch(e){}this.lauf=0;this.zeig()},
 // Adresse mit Zeit: so kommt sicher die Seite aus dem Netz, nicht eine gespeicherte
 laden(){try{if(S&&typeof sichern==='function')sichern()}catch(e){}const n=this.neu;this.weg=1;const m=()=>location.replace(location.pathname+'?n='+Date.now()+location.hash);try{sessionStorage.setItem('kf11_lud',n)}catch(e){}if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)Promise.race([navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{}),new Promise(r=>setTimeout(r,1500))]).then(m);else m()},
 schon(){try{return sessionStorage.getItem('kf11_lud')===this.neu}catch(e){return false}},
 zeig(){const b=document.getElementById('neub');if(!b)return;const an=!!this.neu&&!this.weg&&this.ruhig();b.style.display=an?'block':'none';const t=this.schon()?'Neue Fassung kommt gleich, nochmals laden':'Neue Fassung da: neu laden';if(b.textContent!==t)b.textContent=t},
 spiel(w,e){show('');if(w==='rider'){document.getElementById('riderb').click();const k=[...document.querySelectorAll('#riderm .reit button')].find(b=>b.textContent===(e||'Kleider'));if(k)k.click();return}if(w==='modus'){show('menu');MODUS.auf('menu');return}if(w==='karte'){show('menu');document.getElementById('spotb').click();return}if(WELT!==w){S=null;weltStart(w)}show('menu');const i=typeof e==='string'?EVENTS.findIndex(q=>q.id===e):e,b=document.getElementById('levels').children[Math.max(0,i)];if(b)b.click()},
 bau(){const E=(n,t,c)=>{const e=document.createElement(n);if(t)e.textContent=t;if(c)e.className=c;return e},st=E('style','');st.textContent='#neub{position:fixed;z-index:30;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);display:none;border:0;border-radius:99px;background:#ffd23e;color:#14202e;font:800 16px system-ui,sans-serif;padding:12px 22px;margin:0;min-height:46px;white-space:nowrap;box-shadow:0 3px 14px rgba(0,0,0,.4)}#neum .nl{display:grid;gap:9px;padding:12px max(16px,env(safe-area-inset-right)) 26px max(16px,env(safe-area-inset-left));text-align:left;width:100%;max-width:760px;margin:0 auto;box-sizing:border-box}#neum .ne{display:grid;grid-template-columns:1fr auto;gap:4px 12px;align-items:center;background:rgba(255,255,255,.07);border-radius:12px;padding:11px 14px}#neum .ne b{font-size:17px;color:#fff}#neum .ne i{font:700 12px system-ui,sans-serif;background:#e8a23a;color:#14202e;border-radius:99px;padding:2px 8px;margin-left:8px}#root #neum .ne p{margin:0;font-size:15px;line-height:1.4;color:#cfe0ee;text-align:left;max-width:none;grid-column:1}#neum .ne button{grid-column:2;grid-row:1/3;margin:0;min-height:46px;font-size:15px;font-weight:700;padding:8px 14px;border-radius:10px;background:#e8a23a;color:#14202e}#neum{overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch}#wneu i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#ffd23e;margin-left:8px}';document.head.append(st);
  const W=document.getElementById('root')||document.body,b=E('button','');b.id='neub';b.onclick=()=>this.laden();W.append(b);
  const ov=E('div','','ov mb');ov.id='neum';document.getElementById('menu').after(ov);{const s0=show;show=function(id){s0(id);ov.classList.toggle('on',id==='neum');NEU.zeig()}}
  const k=E('div','','kopf'),z=E('button','‹ Zurück','zur');z.onclick=()=>show('menu');k.append(z,E('b','Was ist neu'),E('span',''));const l=E('div','','nl');ov.append(k,l);
  const w=E('button','Was ist neu','sec');w.id='wneu';const p=()=>{const i=w.querySelector('i');if(this.gesehen()<this.r){if(!i)w.append(E('i',''))}else if(i)i.remove()};p();
  w.onclick=()=>{const g=this.gesehen();l.replaceChildren(...this.L.map(([r,t,d,o,e])=>{const n=E('div','','ne'),h=E('b',t);if(r>g)h.append(E('i','neu'));n.append(h,E('p',d));if(o){const q=E('button',o==='rider'||o==='karte'||o==='modus'?'Ansehen':'Fahren');q.setAttribute('aria-label',q.textContent+': '+t);q.onclick=()=>this.spiel(o,e);n.append(q)}return n}));this.gesehen(this.r);p();show('neum');ov.scrollTop=0};
  const s=document.getElementById('toset1');s.after(w);
  let fort=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){fort=Date.now();return}const lang=fort&&Date.now()-fort>6e5;if(Date.now()-this.t>2e4)this.frag().then(()=>{if(lang&&this.neu&&!this.schon()&&mode==='menu'&&document.getElementById('menu').classList.contains('on'))this.laden()})});
  addEventListener('pageshow',e=>{if(e.persisted)this.frag()});setInterval(()=>{if(!document.hidden&&Date.now()-this.t>3e5)this.frag();this.zeig()},1500);setTimeout(()=>this.frag(),4000)}};
window.NEU=NEU;if(typeof document!=='undefined'&&typeof addEventListener==='function'&&document.getElementById)addEventListener('load',()=>{if(document.getElementById('toset1')&&document.head)NEU.bau()});
