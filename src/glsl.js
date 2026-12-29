// Shared shader pieces. Everything drawn in PITH goes through these, so it all looks printed by one hand.
export const HASH = /* glsl */`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float fb3(vec3 p){return vn(p)*.55+vn(p*2.1+7.)*.28+vn(p*4.3+3.)*.17;}
// distances to nearest and second nearest scattered point, and the id of the nearest
vec3 worley(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 o=h33(i+g);vec3 r=g+o*.86+.07-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h31(i+g+91.7);}else if(d<b)b=d;}
 return vec3(sqrt(a),sqrt(b),id);}
`;
// ink helpers: a line of constant width on paper, whatever the zoom
export const INK = /* glsl */`
float ln(float v,float w){float a=fwidth(v)+1e-5;return 1.-smoothstep(w-a*.5,w+a*.9,abs(v));}
float edge(float v,float at){float a=fwidth(v)+1e-5;return smoothstep(at-a,at+a,v);}
float tri(float x){return abs(fract(x)-.5)*2.;}
float stripes(float v,float duty){float t=tri(v);float a=fwidth(v)*2.+1e-5;return (1.-smoothstep(duty-a,duty+a,t))*smoothstep(.0,.07,duty);}
`;
// look-up noise for real-time shaders (one cheap texture read each)
export const N3 = /* glsl */`
uniform highp sampler3D uN;
vec4 nz(vec3 p){return texture(uN,p);}
`;
// the flesh inside each fruit. l: position on the bare fruit (turns with it), n: same in view space, d: view ray
export const PULP = /* glsl */`
uniform vec3 uP0,uP1,uP2;uniform vec3 uEyeDir;uniform float uBlink;
const float TAU=6.2831853;
vec3 inward(vec3 l,vec3 dl,float k){return normalize(l+dl*k);}        // look a little way below the wet surface
#if PULP==0  // citrus: segments packed with juice sacs
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.10);float a=atan(q.z,q.x)/TAU*10.;float s=fract(a)-.5;float seg=floor(a);float r=length(q.xz);
 float mem=smoothstep(.055,.02,(.5-abs(s))*r*1.2);
 vec3 sc=vec3(s*r*2.2+seg*3.7,q.y*.72,r*.4+seg*.37);
 vec4 w=nz(sc*vec3(1.5,.8,1.)*.62);vec4 w2=nz(sc*vec3(2.6,1.2,2.)*.7+.37);
 float sac=smoothstep(.05,.55,w.b);float glow=.35+.65*w.a;
 vec3 c=mix(uP0,uP1,glow*.75+.35*w2.r);c*=mix(.62,1.06,sac);c+=uP1*pow(1.-w.g,5.)*.55;
 c=mix(c,uP2,mem);c=mix(c,uP2,smoothstep(.985,.999,abs(q.y)));
 bump=(vec3(w.g,w2.g,w.r)-.5)*.9*(1.-mem);gloss=1.-mem*.7;return c;}
#elif PULP==1 // jelly: deep, clear, with a dark kernel and floating seeds
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q1=inward(l,dl,.16),q2=inward(l,dl,.42);vec4 w=nz(q1*1.15);vec4 v=nz(q2*.6+.3);
 float depth=pow(ndv,1.6);vec3 c=mix(uP1,uP0,depth);c=mix(c,uP0*.45,depth*smoothstep(.62,.3,v.r)*.8);
 float seed=smoothstep(.21,.17,w.g);float sh=smoothstep(.34,.17,w.g);c=mix(c,uP0*.35,sh*.5);c=mix(c,uP2,seed*.95);
 c+=uP1*pow(1.-ndv,3.)*.9;vec4 s=nz(l*2.6);bump=(s.rgb-.5)*.18;gloss=1.15;return c;}
#elif PULP==2 // plum: firm, veined, amber
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.2);vec4 w=nz(q*vec3(.5,1.6,.5));vec4 v=nz(q*1.3+.2);
 float vein=smoothstep(.09,.0,abs(v.r-.5+.1*(w.r-.5)));vec3 c=mix(uP0,uP1,w.r*1.1);c=mix(c,uP2,vein*.55);c+=uP1*pow(1.-ndv,2.5)*.45;
 bump=(nz(l*3.4).rgb-.5)*.22;gloss=.9;return c;}
#elif PULP==3 // kiwi: pale rays and a ring of black seeds
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.09);float a=atan(q.z,q.x);float lat=abs(q.y);
 vec4 w=nz(vec3(a/TAU*9.,q.y*.45,.2));vec4 v=nz(vec3(a/TAU*22.,q.y*.3,.6));
 float ray=smoothstep(.35,.75,v.r);vec3 c=mix(uP0,uP1,ray*.55+.3*w.r);float core=smoothstep(.86,.95,lat+.04*w.r);c=mix(c,uP1*1.15,core);
 vec2 g=vec2(a/TAU*34.,q.y*11.);float row=floor(g.y);g.x+=h11(row)*7.;vec2 id=vec2(floor(g.x),row);vec2 f=fract(g)-.5;f+=.22*(vec2(h11(id.x*3.1+row),h11(id.x*7.7+row*2.))-.5);
 float on=step(.42,h11(id.x*1.7+row*9.1))*smoothstep(.84,.78,lat);float sd=length(f*vec2(1.5*sqrt(1.-q.y*q.y)+.1,.85));
 c=mix(c,uP1*1.2,on*smoothstep(.46,.3,sd)*.8);c=mix(c,uP2,on*smoothstep(.27,.21,sd));c+=vec3(1.)*on*smoothstep(.07,.03,length(f-vec2(-.06,.1)))*.6;
 c+=uP1*pow(1.-ndv,2.5)*.5;bump=(nz(l*3.).rgb-.5)*.3;gloss=1.;return c;}
#elif PULP==4 // raspberry sorbet: hundreds of beads
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec4 w=nz(l*1.02);vec4 e1=nz(l*1.02+vec3(.012,0,0)),e2=nz(l*1.02+vec3(0,.012,0)),e3=nz(l*1.02+vec3(0,0,.012));
 float dome=1.-w.g;bump=-vec3(e1.g-w.g,e2.g-w.g,e3.g-w.g)*-34.*.8;float gap=smoothstep(.02,.22,w.b);
 vec3 c=mix(uP0,uP1,dome*.7+.3*w.a);c*=mix(.38,1.,gap);c+=uP2*pow(dome,6.)*.5;c+=uP1*pow(1.-ndv,2.)*.35;gloss=.9*gap+.1;return c;}
#elif PULP==5 // somebody
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec4 v=nz(l*.9);float ang=acos(clamp(dot(l,uEyeDir),-1.,1.));vec3 t1=normalize(cross(uEyeDir,vec3(.31,.9,.17))),t2=cross(uEyeDir,t1);float a=atan(dot(l,t2),dot(l,t1));
 vec3 c=mix(vec3(.99,.96,.91),vec3(.97,.86,.8),v.r*.6);
 float br=nz(vec3(a*.7,ang*.35,.3)).r;float vs=nz(vec3(a*1.9+br*.5,ang*.22,.7)).r;c=mix(c,vec3(.86,.2,.2),smoothstep(.045,.0,abs(vs-.5))*smoothstep(.85,2.4,ang)*.75);
 float iris=.62;float pup=.27+.02*sin(uBlink*3.);float ir=smoothstep(iris+.012,iris-.012,ang);
 float fi=nz(vec3(a*3.2,ang*.6,.1)).r;float fi2=nz(vec3(a*8.,ang*.4,.5)).r;vec3 ic=mix(uP0,uP1,smoothstep(.25,.8,fi)*.8+.35*fi2);ic=mix(ic,uP2,smoothstep(pup+.17,pup+.02,ang+.06*fi));ic*=mix(1.,.35,smoothstep(iris-.1,iris,ang));
 c=mix(c,ic,ir);c=mix(c,vec3(.03,.02,.05),smoothstep(pup+.012,pup-.012,ang));
 bump=vec3(0.);gloss=1.3;return c;}
#elif PULP==6 // watermelon
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.07);vec4 w=nz(q*1.9);vec4 v=nz(q*.8+.4);vec3 c=mix(uP0,uP1,w.r*.6+.4*v.r);c+=uP1*.25*smoothstep(.6,.9,nz(q*5.).r);
 vec3 g=q*3.4;vec4 s=nz(q*.72+.13);float sd=s.g;float on=step(.45,s.a);c=mix(c,uP1*1.1,on*smoothstep(.24,.15,sd)*.7);c=mix(c,uP2,on*smoothstep(.135,.105,sd));
 bump=(nz(l*4.).rgb-.5)*.5;c+=uP1*pow(1.-ndv,2.5)*.3;gloss=.75;return c;}
#elif PULP==7 // the glow-worm: warm soil and living light
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.14);vec4 w=nz(q*1.1);vec4 v=nz(q*.7+.5);float th=smoothstep(.07,.0,abs(v.r-.5))+.6*smoothstep(.05,.0,abs(w.r-.52));
 vec3 c=mix(uP0,uP0*1.8,w.r);c=mix(c,uP1,clamp(th,0.,1.)*.9);c+=uP2*smoothstep(.16,.05,w.g)*(.7+.5*sin(uBlink*2.+w.a*30.));c+=uP1*pow(1.-ndv,2.)*.4;
 bump=(nz(l*3.).rgb-.5)*.4;gloss=.8;return c;}
#elif PULP==8 // a lamp
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec4 w=nz(l*.6+vec3(0,uBlink*.02,0));vec4 v=nz(l*1.4-vec3(0,uBlink*.03,0));float f=w.r*.6+v.r*.4;vec3 c=mix(uP0,uP1,smoothstep(.3,.7,f));c=mix(c,uP2,pow(ndv,1.4)*.85);bump=vec3(0.);gloss=.2;return c*1.12;}
#elif PULP==9 // peach: soft fibres bleeding red towards the stone
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.18);vec4 w=nz(q*vec3(.7,2.4,.7));vec4 v=nz(q*.7+.1);vec3 c=mix(uP0,uP1,w.r);c=mix(c,uP2,smoothstep(.5,.85,ndv*.65+v.r*.5)*.8);c+=uP1*pow(1.-ndv,2.5)*.4;bump=(nz(l*3.).rgb-.5)*.3;gloss=.85;return c;}
#elif PULP==10 // boiled sweet: swirled sugar glass
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.3);float a=atan(q.z,q.x);float s=sin(a*6.+q.y*7.);float t=sin(a*6.+q.y*7.+1.7);vec3 c=mix(uP0,uP1,smoothstep(-.25,.25,s));c=mix(c,uP2,smoothstep(.82,.95,t));vec4 w=nz(inward(l,dl,.12)*1.6);c+=vec3(1.)*smoothstep(.1,.07,w.g)*.35;c+=uP1*pow(1.-ndv,2.)*.6;bump=vec3(0.);gloss=1.4;return c;}
#endif
`;
