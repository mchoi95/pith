import * as THREE from 'three'; import { INK, N3, HASH } from './glsl.js';
const V = THREE.Vector3;
// The morning on the other side of the night. A direction in, a colour out.
export const MORNING = /* glsl */`
float cloudBank(vec2 u,float s){float d=9.;for(int i=0;i<3;i++){float k=float(i);float N=7.+k*3.+s;vec2 g=vec2(u.x*N+k*.4,u.y-.02-.10*k);float x=fract(g.x)-.5;float id=mod(floor(g.x),N);float h=.07+.13*h11(id*3.1+k*7.+s*5.);d=min(d,length(vec2(x*.62,g.y))-h);d=min(d,length(vec2((x-.26)*.62,g.y+.03))-h*.7);d=min(d,length(vec2((x+.24)*.62,g.y+.02))-h*.62);}return d;}
vec3 morning(vec3 q,float t){float y=q.y;vec3 c=mix(vec3(1.,.80,.42),vec3(1.,.56,.48),smoothstep(-.25,.22,y));c=mix(c,vec3(.96,.66,.78),smoothstep(.12,.5,y));c=mix(c,vec3(.56,.80,.93),smoothstep(.34,.85,y));
 vec3 sd=normalize(vec3(.25,.10,.96));float sa=acos(clamp(dot(q,sd),-1.,1.));vec3 su=normalize(cross(vec3(0.,1.,0.),sd)),sv=cross(sd,su);float an=atan(dot(q,sv),dot(q,su))/6.2831;
 float ray=stripes(an*22.+t*.01,.46);c=mix(c,c*1.02+vec3(.16,.12,.04),ray*smoothstep(1.5,.2,sa)*.75);c=mix(c,vec3(1.,.95,.62),smoothstep(.235,.23,sa));c=mix(c,vec3(1.,.80,.30),smoothstep(.20,.195,sa));c=mix(c,vec3(1.,.93,.55),smoothstep(.015,.0,abs(fract(sa*24.)-.5)-.12)*step(sa,.19)*.6);
 float az=atan(q.x,q.z)/6.2831,A=az*6.28318;for(int i=0;i<3;i++){float k=float(i);float s=t*.003*(1.+k)+k*.37;vec2 u=vec2(az+t*.0006*(1.+k),y*1.7-.28*k-.02+.05*sin(A*2.+k));float d=cloudBank(u,k*2.);float e=fwidth(d)+.002;vec3 cc=mix(vec3(1.,.97,.90),vec3(1.,.80,.72),smoothstep(.0,-.16,d)*.9);cc=mix(cc,vec3(.86,.45,.50),stripes(y*46.+k,smoothstep(.02,-.12,d)*.34)*.55);c=mix(c,mix(vec3(.45,.16,.30),cc,smoothstep(0.,-.012,d)),smoothstep(e,-e,d)*.96);}
 // the orchard, far below
 for(int i=0;i<3;i++){float k=float(i);float hx=az*(40.-k*9.);float id=mod(floor(hx),40.-k*9.);float f=fract(hx)-.5;float hill=-.34-.13*k+.05*sin(A*(2.+k)+k*2.)+.02*sin(A*(5.+k)+k);float tr=hill+.030*(1.+k*.5)*sqrt(max(0.,1.-f*f*4.))*(.6+.7*h11(id*1.7+k*5.));float e=fwidth(y)+.001;vec3 g=mix(vec3(.55,.66,.42),vec3(.16,.42,.34),k*.5);g=mix(g,g*.55,stripes(y*70.+f*2.,.36)*.6);g=mix(g,vec3(1.,.62,.2),smoothstep(.09,.06,length(vec2(f*.6,(y-tr+.018)*9.))-.02*0.)*step(.5,h11(id*9.+k)));c=mix(c,g,smoothstep(e,-e,y-tr));}
 return c;}`;
export function makeNight(lk, mask, noise) {
  const u = { uMask: { value: mask.rt.texture }, uLow: { value: mask.low }, uSkin: { value: lk.skin }, uN: { value: noise }, Qi: { value: new THREE.Matrix3() }, uInk: { value: lk.ink }, uTan: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uBare: { value: 0 }, uKnife: { value: new V(0, 0, 1) }, uKnifeR: { value: 0 }, uPoke: { value: new THREE.Vector4() }, uC: { value: new V() }, uS: { value: 1 }, uBlink: { value: 0 }, uGlow: { value: 0 }, uLit: { value: new THREE.Vector4(0, 0, 1, 0) }, uDawn: { value: 0 } };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: `varying vec2 v;void main(){v=uv*2.-1.;gl_Position=vec4(position.xy,1.,1.);}`, fragmentShader: `precision highp float;precision highp samplerCube;uniform samplerCube uMask,uLow,uSkin;uniform mat3 Qi;uniform vec3 uInk,uKnife;uniform vec2 uTan;uniform float uTime,uBare,uKnifeR,uDawn;uniform vec4 uPoke,uLit;varying vec2 v;${HASH}${INK}${N3}${MORNING}
float hole(vec3 q){vec3 m=q;float lo=texture(uLow,m).r;return max(max(texture(uMask,m).r,smoothstep(.45,.55,lo)*step(.02,lo)),uBare);}
void main(){vec3 rd=normalize(vec3(-v.x*uTan.x,v.y*uTan.y,1.)),ro=vec3(0.,0.,-.3);float b=dot(ro,rd),c0=dot(ro,ro)-1.;float t=-b+sqrt(b*b-c0);vec3 p=ro+rd*t;vec3 q=normalize(Qi*p);vec3 col;float h=hole(q);
 vec3 out_=morning(normalize(Qi*rd),uTime);
 vec3 e1=normalize(cross(q,vec3(.3,.8,.5))),e2=cross(q,e1);
 if(h<.5){vec3 sk=texture(uSkin,q).rgb;float tw=nz(q*6.+uTime*.05).r;col=sk*(.92+.25*tw);
  float gl=0.;float r0=nz(vec3(gl_FragCoord.xy*.13,.3)).a*6.2831;for(int i=0;i<16;i++){float f=float(i)/16.;float k=.02+.42*f*f;float a=r0+float(i)*2.39996;gl+=hole(normalize(q+(e1*cos(a)+e2*sin(a))*k))*(1.-f);}gl*=.16;
  float kn=length(q-uKnife);gl+=exp(-kn*kn*40.)*uKnifeR*.5;col+=vec3(1.,.72,.38)*gl*.85+vec3(1.,.9,.6)*gl*gl*.5;
  float lt=texture(uLow,q).g;col=mix(col,vec3(dot(col,vec3(.3)))*.7,lt*.6);
  vec3 r=q-uLit.xyz;col+=vec3(1.,.9,.6)*exp(-dot(r,r)*16.)*uLit.w*.55;vec3 rp=q-uPoke.xyz;col+=vec3(.3,.36,.7)*exp(-dot(rp,rp)*50.)*abs(uPoke.w)*3.;
 }else{ // a little thickness to the night where you look at it side on
  bool wall=false;for(int i=1;i<=5;i++){vec3 s=normalize(Qi*(p+rd*.05*float(i)/5.*1.6));if(hole(s)<.5){wall=true;break;}}
  col=out_;if(wall)col=mix(vec3(.24,.20,.48),vec3(1.,.70,.45),.35+.3*nz(q*4.).r);}
 float g=nz(vec3(gl_FragCoord.xy*.011,.5)).r;col*=.965+.07*g;gl_FragColor=vec4(col,1.);}` })); m.frustumCulled = false; m.renderOrder = -10; m.u = u; return m; }
// one of your own peels, drawn in stars
export function starChart(paths, size = 512) { // paths: [[x,y]..] unit square
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const x = cv.getContext('2d'); let a = 9, b = 9, c = -9, d = -9; for (const [p, q] of paths) { a = Math.min(a, p); b = Math.min(b, q); c = Math.max(c, p); d = Math.max(d, q); } const s = size * .84 / Math.max(c - a, d - b, .001), ox = size / 2 - (a + c) / 2 * s, oy = size / 2 - (b + d) / 2 * s; const P = i => [paths[i][0] * s + ox, paths[i][1] * s + oy];
  // red channel = tint amount, green = accent, following the printer's rules: red+green = accent colour, red = tint
  x.strokeStyle = 'rgba(255,0,0,.75)'; x.lineWidth = size * .006; x.setLineDash([size * .014, size * .014]); x.beginPath(); paths.forEach((_, i) => i ? x.lineTo(...P(i)) : x.moveTo(...P(i))); x.stroke(); x.setLineDash([]); let L = 0, last = null; const N = Math.max(5, Math.min(13, paths.length / 26 | 0)); const st = Math.max(1, Math.floor((paths.length - 1) / N)); for (let i = 0; i < paths.length; i += st) { const [u, v] = P(i), r = size * (i === 0 || i + st >= paths.length ? .034 : .016 + .010 * ((i * 7) % 3)); x.fillStyle = '#ff0'; x.beginPath(); for (let k = 0; k < 8; k++) { const an = k * Math.PI / 4, rr = k % 2 ? r * .32 : r; x.lineTo(u + Math.cos(an) * rr, v + Math.sin(an) * rr); } x.fill(); }
  const t = new THREE.CanvasTexture(cv); t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t; }
