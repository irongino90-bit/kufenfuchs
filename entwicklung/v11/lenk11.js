
// ===== Variante 11, Runde 65 (Nero 31.12., 19:05: «bei den ersten feinen Einlenkungen fast ein bisschen verzögert, und dann fast zu heftig, man korrigiert sich hin und her»): Lenkgefühl neu =====
// Gemessen (steuer11.js): 2 bis 3 Grad Kippen drehten je Grad nur ein Drittel so stark wie 8 Grad, und bis zum vollen Bogen verging bis über eine Sekunde. Beides zusammen lässt einen übersteuern
// Darum: 1. Filter, der nur in Ruhe glättet und bei Bewegung durchlässt (One-Euro-Filter, Casiez u. a. 2012, eigene Umsetzung), 2. kleiner Vorhalt aus dem Tempo der Bewegung gegen die restliche Trägheit, 3. weiche statt harte Ruhezone, 4. fast gerade Kurve ab der Mitte
const LENK={x:null,d:0,t:-1,an(){return CFG.lenkg!==0},
 filt(x,dt){if(this.x===null||!(dt>0)||dt>.2){this.x=x;this.d=0;return x}const al=f=>{const r=6.2832*f*dt;return r/(r+1)},v=klem((x-(this.r===undefined?x:this.r))/dt,-400,400);this.r=x;this.d+=(v-this.d)*al(3.2);const g=(CFG.lag||12)/12*(.55+.65*(CFG.gef||.7));this.x+=(x-this.x)*al((1.9+.22*Math.abs(this.d))*g);return this.x+klem(this.d*.075,-3.2,3.2)},
 // Ausgang so, dass zusammen mit dem Exponenten 1,3 des Motors die gewünschte Kurve entsteht
 kurve(a){const b=Math.min(1.3,Math.abs(a)),z=b<.036?b*b/.072:b-.018;return Math.sign(a)*Math.pow(Math.min(1,z*(SK?.7+.32*Math.min(1,z):.78+.24*Math.min(1,z))),1/1.3)},
 lies(dt){const h=CFG.hand===1;return this.kurve(this.filt(h?(typeof HAND!=='undefined'?HAND.deg||0:0):steerDeg(),dt)/(h?24:CFG.fine))},
 neu(){this.x=null;this.r=undefined;this.d=0},
 // Wie schnell der Bogen kommt: nur beim Aufkanten, das Loslassen war schon schnell
 auf(){return this.an()&&CFG.hand!==2?1.55:1},wechsel(){return this.an()&&CFG.hand!==2?1.7:1}};
window.LENK=LENK;
