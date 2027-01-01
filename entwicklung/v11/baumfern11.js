// Runde 76: ferne Kronen bekommen Blattwerk und einen ausgefransten Rand statt glatter Ballen
treeM.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 bP;').replace('#include <begin_vertex>','#include <begin_vertex>\nbP=position;\n#ifdef USE_INSTANCING\nbP+=fract(instanceMatrix[3].xzx*.37)*9.;\n#endif');
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 bP;float bh(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(vColor.g>vColor.r*1.02){float d=length(vViewPosition),f=1.-smoothstep(45.,130.,d),n=.5;if(f>.01){n=smoothstep(.27,.73,bn(bP*3.1)*.4+bn(bP*8.3)*.6);float nv=abs(dot(normal,normalize(vViewPosition)));if(n>nv*1.9+.12+(1.-f))discard;}
 diffuseColor.rgb*=mix(1.9,.6+2.7*n,f);}`)};treeM.customProgramCacheKey=()=>'fern76';
