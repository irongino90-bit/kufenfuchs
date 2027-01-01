 // Runde 76: weicher Schatten in Ecken und unter Dingen, aus der Tiefe des Bildes gerechnet (halbe Auflösung)
 aoAn(an){if(this.aoK)an=false;if(!!this.ao===an)return;this.ao=an;const w=this.w,h=this.h,s=this.sm;for(const k of ['D','E'])if(this[k]){this[k].dispose();this[k]=null}this.w=0;if(w)this.groesse(w,h,s)}
 aoBau(){const mk=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
  this.aoM=mk(`varying vec2 v;uniform sampler2D z;uniform vec4 pr;uniform vec2 px;
float li(vec2 u){float d=texture2D(z,u).r;return pr.x*pr.y/(pr.y-d*(pr.y-pr.x));}
vec3 po(vec2 u){float d=li(u);return vec3((u*2.-1.)*pr.zw*d,-d);}
void main(){vec3 P=po(v);if(-P.z>90.){gl_FragColor=vec4(1.,-P.z,0.,1.);return;}
vec3 a=po(v+vec2(px.x,0.))-P,b=P-po(v-vec2(px.x,0.)),c=po(v+vec2(0.,px.y))-P,d=P-po(v-vec2(0.,px.y));vec3 X=abs(a.z)<abs(b.z)?a:b,Y=abs(c.z)<abs(d.z)?c:d,N=normalize(cross(X,Y));
float R=min(.55,.14*-P.z)+.012*-P.z,w=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))*6.2832,s=0.;vec2 q=min(vec2(R/(-P.z))/pr.zw*.5,vec2(.07,.11));
for(int i=0;i<9;i++){float f=(float(i)+.5)/9.,g=w+float(i)*2.4;vec3 D=po(v+vec2(cos(g),sin(g))*q*sqrt(f))-P;float l=dot(D,D);s+=max(0.,dot(D,N)-.012*-P.z-.02)/(l+.03)*(1.-smoothstep(R*R*.6,R*R*2.,l));}
float o=clamp(1.-s*.3*mix(.3,1.,smoothstep(1.2,5.,-P.z)),0.,1.);gl_FragColor=vec4(mix(o,1.,smoothstep(45.,90.,-P.z)),-P.z,0.,1.);}`,{z:{value:null},pr:{value:new T.Vector4()},px:{value:new T.Vector2()}});
  this.aoB=mk(`varying vec2 v;uniform sampler2D a;uniform vec2 d;void main(){vec2 c=texture2D(a,v).rg;float s=c.r*.3,w=.3;for(int i=0;i<4;i++){float k=i<2?float(i)-2.:float(i)-1.;vec2 t=texture2D(a,v+d*k*1.3).rg;float g=(abs(k)<1.5?.2:.12)*max(0.,1.-abs(t.g-c.g)/(.06*c.g+.08));s+=t.r*g;w+=g;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`,{a:{value:null},d:{value:new T.Vector2()}})}
 aoBild(cam){if(!this.aoM)this.aoBau();const g=this.rn.getContext(),e=!this.aoP;if(e)for(let i=0;i<9&&g.getError();i++);
  const u=this.aoM.uniforms,t=Math.tan(cam.fov*Math.PI/360)/(cam.zoom||1);u.z.value=this.A.depthTexture;u.pr.value.set(cam.near,cam.far,t*cam.aspect,t);u.px.value.set(1/this.D.width,1/this.D.height);this.gang(this.aoM,this.D);
  const b=this.aoB.uniforms;b.a.value=this.D.texture;b.d.value.set(1/this.D.width,0);this.gang(this.aoB,this.E);b.a.value=this.E.texture;b.d.value.set(0,1/this.D.height);this.gang(this.aoB,this.D)}
