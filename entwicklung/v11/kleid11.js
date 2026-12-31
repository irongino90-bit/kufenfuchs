
// ===== Variante 11, Runde 45 (Nachtliste: «Outfit passend zum Sport»): Schnitt nach Sport und Jahreszeit, als Wahl in Mein Rider. Die Farben bleiben immer die selber gewählten =====
// Schnitt: 0 wie bisher, 1 langer Neopren, 2 Neopren mit Handschuhen und Schuhen (Runde 47), 3 T-Shirt, 4 Winterjacke mit Handschuhen
const KLEID={N:['wie bisher','langer Neopren','Neopren mit Handschuhen und Schuhen','T-Shirt','Winterjacke mit Handschuhen'],t:0,k:-1,a:0,
 j(){return JAHR.gilt()?JAHR.j():CFG.jahr===4?JAHR.kal():CFG.jahr||0},
 // k: 0 Schnee, 1 Strasse, 2 Wasser. fluss = stehende Welle, dort ist das Wasser immer kalt
 art(k,fluss,j,nass){if(!k)return 0;if(k===2)return j===3?2:j||fluss?1:0;return j===3?4:j===0&&!nass?3:0},
 // Im Spiel höchstens einmal je Sekunde neu entscheiden
 spiel(k){if(!RIDER.d||!RIDER.d.an)return 0;const n=performance.now();if(k!==this.k||n-this.t>1000){this.t=n;this.k=k;this.a=this.art(k,OFFEN.an&&!!OFFEN.W.surf,JAHR.gilt()?JAHR.j():0,WETTER.hier()&&WETTER.w.n>.3)}return this.a},
 vor(k,surf){return RIDER.d&&RIDER.d.an?this.art(k,surf,this.j(),0):0}};
window.KLEID=KLEID;
