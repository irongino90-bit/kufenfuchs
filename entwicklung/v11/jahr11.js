
// ===== Variante 11, Runde 41 (Nachtliste: «Jahreszeiten»). Grundwert Sommer = Bild wie bisher. An allen echten Orten ausser Laax und Flims (Runde 44). Nur Bild und Niederschlag, die Fahrt bleibt gleich: Strassen und Park sind geräumt =====
const JAHR={ORTE:/^(oaarau|oerli|obeton|aare|osurf[123]|obipp|oesta)$/,gilt(){return(OFFEN.an||WE==='aare')&&this.ORTE.test(WE)},
 kal(m=new Date().getMonth()){return[3,3,1,1,1,0,0,0,2,2,2,3][m]},
 // 0 Sommer, 1 Frühling, 2 Herbst, 3 Winter
 j(){if(!this.gilt())return 0;const a=CFG.jahr||0;return a===4?this.kal():a}};
window.JAHR=JAHR;
{const r0=WETTER.regen;WETTER.regen=function(){return JAHR.j()===3?false:r0.call(this)};
 // Der gefallene Schnee bremst auf dem Skateboard nicht, die Wege sind geräumt
 const n0=WETTER.neuschnee;WETTER.neuschnee=function(){return SK?0:n0.call(this)}}
