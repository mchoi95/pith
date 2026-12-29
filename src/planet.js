import * as THREE from 'three';
import { INK, N3, PULP, HASH } from './glsl.js';
// One fruit. The rind has real thickness: each pixel looks through the cut, past the pith wall, onto the wet flesh.
const V = THREE.Vector3;
export function makePlanet(look, mask, noise, opt = {}) {
  const u = {
    uMask: { value: mask ? mask.rt.texture : null }, uLow: { value: mask ? mask.low : null }, uSkin: { value: look.skin }, uSkin2: { value: look.skin2 || look.skin }, Qi: { value: new THREE.Matrix3() }, uC: { value: new V() }, uS: { value: 1 }, uTh: { value: look.th || .06 },
    uInk: { value: look.ink }, uPith: { value: look.pith }, uZest: { value: look.zest }, uP0: { value: look.p0 }, uP1: { value: look.p1 }, uP2: { value: look.p2 }, uSky: { value: look.sky }, uEyeDir: { value: new V(0, 0, 1) }, uBlink: { value: 0 }, uLid: { value: 0 }, uTime: { value: 0 }, uN: { value: noise }, uKnife: { value: new V(0, 0, 1) }, uKnifeR: { value: 0 }, uPoke: { value: new THREE.Vector4(0, 0, 1, 0) }, uBare: { value: opt.bare ? 1 : 0 }, uLump: { value: new THREE.Vector4(0, 0, 1, 0) }, uNow: { value: 0 }, uHeal: { value: 0 }, uDark: { value: 0 }, uGlow: { value: 0 }, uMir: { value: new V(1, 1, 1) }, uBand: { value: [0, 0, 0, 0, 0, 0, 0] }, uGrain: { value: 0 }, uFade: { value: 1 }, uSun: { value: new V(0, 0, 1) }, uGloss: { value: look.gloss || 0 }
  };
  const def = { PULP: look.pulp }; if (look.pulp === 'skin') { def.PULP = 99; def.ONION = 1; } if (look.heal) def.HEAL = 1; if (look.lump) def.LUMP = 1; if (look.dark) def.DARK = 1; if (look.bands) def.BANDS = 1; if (look.phase) def.PHASE = 1; if (opt.inside) def.INSIDE = 1; if (opt.mini) def.MINI = 1;
  const m = new THREE.Mesh(opt.inside ? new THREE.SphereGeometry(8, 32, 24) : new THREE.SphereGeometry(1.03, 40, 28), new THREE.ShaderMaterial({ uniforms: u, defines: def, side: opt.inside ? THREE.BackSide : THREE.FrontSide,
    vertexShader: `varying vec3 w;uniform vec3 uC;uniform float uS;void main(){w=position*uS+uC;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: /* glsl */`
precision highp float;precision highp samplerCube;
uniform samplerCube uMask,uLow,uSkin,uSkin2;uniform mat3 Qi;uniform vec3 uC;uniform float uS,uTh,uTime,uKnifeR,uBare,uNow,uHeal,uDark,uGlow,uLid,uFade,uGloss;uniform vec3 uInk,uPith,uZest,uSky,uKnife;uniform vec3 uMir,uSun;uniform vec4 uPoke,uLump;varying vec3 w;
#ifdef BANDS
uniform float uBand[7];
vec3 bnd(vec3 p){int i=int(clamp(floor((p.y+1.)*3.5),0.,6.));float a=uBand[i],c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
#else
vec3 bnd(vec3 p){return p;}
#endif
${HASH}${INK}${N3}
#if PULP!=99
${PULP}
#else
uniform vec3 uP0,uP1,uP2;
#endif
float hole(vec3 q){ // 1 where the skin has gone. q in fruit space
 #ifdef MINI
 return uBare;
 #else
 q=bnd(q);vec4 m=texture(uMask,q);float lo=texture(uLow,q).r;float h=m.r;
 #ifdef HEAL
 float age=mod(uNow-m.g+1.,1.);float e=(nz(q*2.4).r-.5)*.045;h*=smoothstep(uHeal+.012,uHeal-.012,age+e);
 #endif
 return max(max(h,smoothstep(.45,.55,lo)*step(.02,lo)),uBare);
 #endif
}
vec3 skinAt(vec3 q){return texture(uSkin,q).rgb;}
void main(){
 vec3 ro=(cameraPosition-uC)/uS,rd=normalize(w-cameraPosition);ro*=uMir;rd*=uMir;
 vec3 L=normalize(vec3(-.52,.72,.62)*uMir);vec3 col;float alpha=1.;
 #ifdef INSIDE
 float t0=1.;vec3 p=rd;vec3 q=Qi*p;
 #else
 float b=dot(ro,rd),cc=dot(ro,ro)-1.;float disc=b*b-cc;if(disc<0.)discard;float t0=-b-sqrt(disc);vec3 p=ro+rd*t0;vec3 q=Qi*p;float rin=1.-uTh;
 float fw=length(fwidth(p));
 #ifdef LUMP
 {vec3 c=uLump.xyz;float d=length(q-c);float hh=uLump.w*exp(-d*d*42.);q=normalize(q-(c-q*dot(c,q))*hh*.5);}
 #endif
 #endif
 #ifndef INSIDE
 float h0=hole(q);
 if(h0<.5){ // printed skin
  vec3 n=p;
  #ifdef LUMP
  {vec3 c=uLump.xyz;vec3 qq=Qi*p;vec3 r=qq-c;float d2=dot(r,r);vec3 g=r*exp(-d2*42.)*uLump.w*14.;n=normalize(n+g*Qi);}
  #endif
  {vec3 r=q-uPoke.xyz;n=normalize(n-(r*exp(-dot(r,r)*60.)*uPoke.w*9.)*Qi);}
  float df=dot(n,L);vec3 bq=bnd(q);vec3 sk=skinAt(bq);
  #ifdef HEAL
  {vec4 wm=texture(uMask,q);float was=max(wm.r,wm.b);sk=mix(sk,mix(vec3(.72,.86,.32),vec3(.5,.72,.2),nz(q*3.).r),smoothstep(.4,.6,was)*.8);}
  #endif
  float lost=0.;
  #ifndef MINI
  lost=texture(uLow,bq).g;
  #endif
  // engraver's shading: lines that thicken into the dark, fixed to the light, not to the fruit
  vec3 hv=normalize(vec3(.42,.86,-.2));float hc=acos(clamp(dot(p,hv),-1.,1.));float dark=smoothstep(.42,-.55,df);
  float hn=nz(p*.9).r*.12;float ha=stripes(hc*(23.)+hn,dark*.74);float hb=stripes(dot(p,normalize(vec3(-.8,.3,.5)))*25.+hn,clamp(dark*1.5-.85,0.,1.)*.6);
  float g=dot(sk,vec3(.33));col=mix(sk,uInk,ha*.72);col=mix(col,uInk,hb*.6);col*=mix(1.06,.8,dark);
  float fr=1.-max(dot(n,-rd),0.);col=mix(col,uInk,smoothstep(.86,.97,fr)*.85);
  float hl=max(dot(reflect(rd,n),L),0.);col+=vec3(1.,.97,.9)*(smoothstep(.955,.975,hl)*.18*(1.-dark)+uGloss*(smoothstep(.985,.992,hl)*.7+pow(hl,8.)*.22));
  if(lost>.02){float gr=dot(col,vec3(.3,.5,.2));col=mix(col,mix(uSky,vec3(gr),.55)*.9,lost*.62);}
  // the zest bruises dark right along the cut
  #ifndef MINI
  {vec3 e1=normalize(cross(q,vec3(.3,.8,.5))),e2=cross(q,e1);float k=.012;float s=hole(normalize(q+e1*k))+hole(normalize(q-e1*k))+hole(normalize(q+e2*k))+hole(normalize(q-e2*k));col=mix(col,uInk,smoothstep(0.,2.,s)*.55);}
  #endif
  #ifdef PHASE
  {float li=smoothstep(-.07,.05,dot(q,uSun)+(nz(q*2.3).r-.5)*.10);vec3 dk=mix(uSky*.75,sk*vec3(.20,.22,.42),.55);dk=mix(dk,uInk,stripes(dot(p,normalize(vec3(.42,.86,-.2)))*30.,.3)*.5);col=mix(dk,col,li);}
  #endif
  #ifdef DARK
  {float gl=0.;vec3 e1=normalize(cross(q,vec3(.3,.8,.5))),e2=cross(q,e1);float ro0=nz(vec3(gl_FragCoord.xy*.13,.3)).a*6.2831;for(int i=0;i<14;i++){float k=.03+.5*sqrt(float(i)/14.)*float(i)/14.;float a=ro0+float(i)*2.39996;gl+=hole(normalize(q+(e1*cos(a)+e2*sin(a))*k))*(1.-float(i)/15.);}gl*=.2;
   float kn=length(q-uKnife);gl+=exp(-kn*kn*9.)*uKnifeR;col=mix(uSky*.55,sk*1.25,clamp(gl*.95,0.,1.))+uP1*gl*gl*.22;col=mix(col,uInk,smoothstep(.9,.98,fr)*.6);}
  #endif
 }else{
  float db=b*b-(dot(ro,ro)-rin*rin);bool core=db>0.;float te=core?-b-sqrt(db):-b;vec3 pp=p;bool wall=false;
  #ifndef MINI
  for(int i=1;i<=9;i++){float tt=mix(t0,te,float(i)/9.);vec3 s=ro+rd*tt;if(hole(normalize(Qi*s))<.5){float lo=mix(t0,te,float(i-1)/9.),hi=tt;for(int j=0;j<3;j++){float md=(lo+hi)*.5;if(hole(normalize(Qi*(ro+rd*md)))<.5)hi=md;else lo=md;}pp=ro+rd*hi;wall=true;break;}}
  if(!wall&&!core){float t2=-b+sqrt(disc);for(int i=1;i<=6;i++){vec3 s=ro+rd*mix(-b,t2,float(i)/6.);float hh=hole(normalize(Qi*s));if(hh<.5){pp=s;wall=true;break;}}}
  #endif
  if(wall){float dep=clamp((length(pp)-rin)/uTh,0.,1.);vec3 ql=Qi*pp;float f=nz(ql*2.6).r;col=mix(uPith*(.9+.14*f),uZest,smoothstep(.80,.9,dep));vec3 gn=normalize(pp);col*=mix(.62,1.06,clamp(dep*1.3,0.,1.))*(.88+.18*dot(gn,L));col=mix(col,mix(uPith,uP0,.6),(1.-dep)*(1.-dep)*.5);}
  else if(core){vec3 pc=(ro+rd*te)/rin;vec3 l=Qi*pc;vec3 dl=Qi*rd;float ndv=max(dot(pc,-rd),0.);
   #ifdef ONION
   vec3 sk=texture(uSkin2,l).rgb;float df=dot(pc,L);float dk=smoothstep(.42,-.55,df);float hc=acos(clamp(dot(pc,normalize(vec3(.42,.86,-.2))),-1.,1.));col=mix(sk,uInk,stripes(hc*23.,dk*.7)*.7);col*=mix(1.02,.8,dk);col=mix(col,uInk,smoothstep(.88,.98,1.-ndv)*.8);
   #else
   {vec3 r=l-uPoke.xyz;float dd=dot(r,r);dl-=r*exp(-dd*40.)*uPoke.w*2.;}
   float gl;vec3 bp;col=pulp(l,normalize(dl),ndv,gl,bp);vec3 n=normalize(pc+(bp-(r3(uPoke,l))*uPoke.w*7.)*Qi);
   float df=dot(n,L)*.5+.5;col*=mix(.66,1.12,df);vec3 rf=reflect(rd,normalize(pc+(bp*.22-(r3(uPoke,l))*uPoke.w*7.)*Qi));float s1=max(dot(rf,L),0.);float s2=max(dot(rf,normalize(vec3(.7,-.25,.65))),0.);
   // window-shaped highlight: reads as wet
   vec3 lt=normalize(cross(L,vec3(0,1,0))),lb=cross(L,lt);vec2 wn=vec2(dot(rf,lt),dot(rf,lb));float win=smoothstep(.17,.145,abs(wn.x))*smoothstep(.2,.175,abs(wn.y))*step(0.,dot(rf,L))*(1.-smoothstep(.016,.008,abs(wn.x))*.8);
   col+=vec3(1.,.98,.94)*(win*.75+pow(s1,60.)*.5)*gl+uP1*pow(s2,7.)*.35*gl;
   #if PULP==5
   {float yy=abs(dot(pc,normalize(vec3(.1,.97,.2)))+.12*(1.-uLid));float lid=1.12*(1.-uLid);if(yy>lid){col=mix(uPith,vec3(.95,.6,.55),.5)*mix(.7,1.05,df);col=mix(col,uInk,(1.-smoothstep(.02,.035,yy-lid))*.9);col=mix(col,uInk,stripes(yy*16.,.12)*.35);}}
   #endif
   #endif
   #ifndef MINI
   vec3 ls=normalize(pc*rin+L*uTh*1.15),l2=normalize(pc*rin+L*uTh*.6);float sh=.5*(1.-hole(Qi*ls))+.5*(1.-hole(Qi*l2));col*=mix(vec3(1.),mix(vec3(.38),uP0,.25),sh*.72);
   {vec3 e1=normalize(cross(pc,vec3(.3,.8,.5))),e2=cross(pc,e1);float k=.05;float s=hole(Qi*normalize(pc+e1*k))+hole(Qi*normalize(pc-e1*k))+hole(Qi*normalize(pc+e2*k))+hole(Qi*normalize(pc-e2*k));col*=mix(.8,1.,s*.25);}
   #endif
   col+=uP1*uGlow*(.25+.5*pow(1.-ndv,2.));
   float er=smoothstep(0.,.05*1.,db);alpha=er;col=mix(uP0*.7,col,.4+.6*er);}
  else discard;}
 #endif
 float g=nz(vec3(gl_FragCoord.xy*.011,.5)).r;col*=.965+.07*g;if(uFade<1.){float nn=nz(vec3(gl_FragCoord.xy*.043,.1)).r;if(nn>uFade)discard;}
 gl_FragColor=vec4(col,1.);
}`.replace('void main(){\n vec3 ro', 'vec3 r3(vec4 k,vec3 l){vec3 r=l-k.xyz;return r*exp(-dot(r,r)*40.);}\nvoid main(){\n vec3 ro') }));
  m.frustumCulled = false; m.u = u; return m;
}
