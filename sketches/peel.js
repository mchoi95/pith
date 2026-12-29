import * as THREE from 'three';
const V=THREE.Vector3,Q4=THREE.Quaternion;
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});document.body.appendChild(renderer.domElement);
const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(35,1,.1,100);
const NOISE=`
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.5+ns(p*2.1)*.25+ns(p*4.3)*.125+ns(p*9.)*.0625;}
vec3 skin(vec3 p){float h=fb(p*2.2+3.);vec3 sea=vec3(.95,.42,.12),land=vec3(.98,.78,.3);float c=smoothstep(.485,.49,h);
 float l=abs(fract(h*28.)-.5);vec3 k=mix(sea,land,c);k*=mix(1.,.78,(1.-c)*smoothstep(.12,.04,l));k*=mix(1.,.8,c*smoothstep(.1,.03,abs(fract(h*18.)-.5)));
 k=mix(k,vec3(.25,.07,.12),smoothstep(.006,.002,abs(h-.4875)));return k;}`;
// mask
const mrt=new THREE.WebGLCubeRenderTarget(512,{generateMipmaps:false,minFilter:THREE.LinearFilter});
const cubeCam=new THREE.CubeCamera(.01,10,mrt);const mScene=new THREE.Scene();
const segG=new THREE.BufferGeometry();const segP=new Float32Array(3*6*40);segG.setAttribute('position',new THREE.BufferAttribute(segP,3));
mScene.add(new THREE.Mesh(segG,new THREE.MeshBasicMaterial({color:0xffffff,side:2,depthTest:false})));mScene.children[0].frustumCulled=false;
function clearMask(){renderer.autoClear=true;segG.setDrawRange(0,0);renderer.setClearColor(0,1);cubeCam.update(renderer,mScene);renderer.autoClear=false}
const planet=new THREE.Mesh(new THREE.SphereGeometry(1.002,64,48),new THREE.ShaderMaterial({uniforms:{mask:{value:mrt.texture},Qi:{value:new THREE.Matrix3()},t:{value:0}},
vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
fragmentShader:`uniform samplerCube mask;uniform mat3 Qi;uniform float t;varying vec3 w;${NOISE}
float M(vec3 p){vec3 q=Qi*p;q.x=-q.x;return textureCube(mask,q).r;}
void main(){vec3 o=cameraPosition,d=normalize(w-o);float b=dot(o,d);float dsc=b*b-dot(o,o)+1.;if(dsc<0.)discard;float t0=-b-sqrt(dsc);vec3 p=o+d*t0;vec3 L=normalize(vec3(-.5,.7,.6));
 vec3 col;const float th=.07;float rin=1.-th;
 if(M(p)<.5){vec3 n=p;float df=dot(n,L)*.5+.5;col=skin(Qi*p);float ha=.5+.5*sin(dot(Qi*p,vec3(0,1,0))*190.);col*=mix(.55,1.,smoothstep(.25,.75,df+(ha-.5)*.25));col+=pow(max(dot(reflect(d,n),L),0.),30.)*.25;}
 else{float t1=t0;float dsi=b*b-dot(o,o)+rin*rin;float te=dsi>0.?-b-sqrt(dsi):t0+.5;bool hit=false;for(int i=1;i<=10;i++){float tt=mix(t0,te,float(i)/10.);vec3 q=o+d*tt;if(M(normalize(q))<.5){hit=true;p=q;break;}}
  if(hit){float dep=(length(p)-rin)/th;col=mix(vec3(1.,.93,.78),vec3(1.,.75,.35),smoothstep(.75,1.,dep))*(.75+.25*dep);}
  else if(dsi>0.){p=(o+d*te)/rin;vec3 n=p;vec3 l=Qi*p;float a=atan(l.z,l.x);float sg=abs(fract(a*10./6.2832)-.5)*2.;float ve=fb(vec3(a*6.,l.y*3.,1.)*2.);
   col=mix(vec3(1.,.33,.05),vec3(1.,.66,.12),ve*1.2);col=mix(col,vec3(1.,.86,.6),smoothstep(.93,1.,sg));float fr=pow(1.-max(dot(n,-d),0.),2.);col+=fr*vec3(1.,.45,.1)*.6;col*=.75+.35*max(dot(n,L),0.);
   float sh=M(normalize(p*rin+L*.06));col*=mix(.55,1.,sh);vec3 nn=normalize(n+.25*(vec3(ns(l*40.),ns(l*40.+9.),ns(l*40.+5.))-.5));col+=pow(max(dot(reflect(d,nn),L),0.),50.)*.9;}
  else discard;}
 gl_FragColor=vec4(pow(col,vec3(.9)),1.);}`}));scene.add(planet);
// ribbon
const MAXN=2600,AC=4;const rg=new THREE.BufferGeometry();const rp=new Float32Array(MAXN*(AC+1)*3),rn=new Float32Array(MAXN*(AC+1)*3),rs=new Float32Array(MAXN*(AC+1)*3);
rg.setAttribute('position',new THREE.BufferAttribute(rp,3));rg.setAttribute('normal',new THREE.BufferAttribute(rn,3));rg.setAttribute('sk',new THREE.BufferAttribute(rs,3));
{const idx=[];for(let i=0;i<MAXN-1;i++)for(let j=0;j<AC;j++){const a=i*(AC+1)+j,b=a+1,c=a+AC+1,d=c+1;idx.push(a,c,b,b,c,d)}rg.setIndex(idx)}
const ribMat=new THREE.ShaderMaterial({side:2,uniforms:{},vertexShader:`attribute vec3 sk;varying vec3 s,n,w;void main(){s=sk;n=normal;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 s,n,w;${NOISE}void main(){vec3 d=normalize(w-cameraPosition);vec3 N=normalize(n);bool out_=dot(N,d)<0.;vec3 L=normalize(vec3(-.5,.7,.6));vec3 nn=out_?N:-N;float df=dot(nn,L)*.5+.5;vec3 c=out_?skin(normalize(s)):vec3(1.,.93,.8)*(.92+.08*ns(s*60.));c*=mix(.5,1.05,df);if(!out_)c+=vec3(1.,.5,.15)*.12*(1.-df);gl_FragColor=vec4(pow(c,vec3(.9)),1.);}`});
const rib=new THREE.Mesh(rg,ribMat);rib.frustumCulled=false;scene.add(rib);
const DS=.02,W=.17;
let nodes=[],Q=new Q4(),knife=new V(0,.25,1).normalize(),head=new V(1,0,0),down=false,ptr=new THREE.Vector2(),cutting=false,phase='peel',flyT=0,done=[],cov=0;
// cpu mask (fibonacci samples)
const NS=9000,fs=[];for(let i=0;i<NS;i++){const y=1-2*(i+.5)/NS,r=Math.sqrt(1-y*y),a=i*2.399963;fs.push([r*Math.cos(a),y,r*Math.sin(a),-1])}
const grid=new Map(),gk=(x,y,z)=>((x+1)*8|0)*400+((y+1)*8|0)*20+((z+1)*8|0);fs.forEach((f,i)=>{const k=gk(f[0],f[1],f[2]);(grid.get(k)||grid.set(k,[]).get(k)).push(i)});
function near(p,r,fn){for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){const g=grid.get(gk(p.x+x*.125,p.y+y*.125,p.z+z*.125));if(g)for(const i of g){const f=fs[i];const d=(f[0]-p.x)**2+(f[1]-p.y)**2+(f[2]-p.z)**2;if(d<r*r)fn(f,i,d)}}}
let ac,peelG,peelF,osc,oscG;function audio(){if(ac)return;ac=new AudioContext();const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()<.02?Math.random()*2-1:0)+(Math.random()-.5)*.08;const s=ac.createBufferSource();s.buffer=b;s.loop=true;peelF=ac.createBiquadFilter();peelF.type='bandpass';peelF.Q.value=1.2;peelG=ac.createGain();peelG.gain.value=0;s.connect(peelF).connect(peelG).connect(ac.destination);s.start()}
const sc=[0,2,4,7,9];function pluck(n,v=.15){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=196*2**((sc[((n%5)+5)%5]+12*Math.floor(n/5))/12);g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+1.2);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+1.3)}
const tmp=new V(),tmp2=new V();
function addSeg(a,b){const P=(n,s,o)=>{tmp.copy(n.p).addScaledVector(n.b,s).normalize();segP[o]=tmp.x;segP[o+1]=tmp.y;segP[o+2]=tmp.z};P(a,-a.L,0);P(a,a.R,3);P(b,-b.L,6);P(b,-b.L,9);P(a,a.R,12);P(b,b.R,15);segG.attributes.position.needsUpdate=true;segG.setDrawRange(0,6);cubeCam.update(renderer,mScene)}
function step(dt){planet.material.uniforms.t.value+=dt;
 if(phase==='peel'){const kw=knife.clone().applyQuaternion(Q);let sp=0;
  if(down){const o=cam.position,d=new V(ptr.x,ptr.y,.5).unproject(cam).sub(o).normalize();const b=o.dot(d),ds=b*b-o.dot(o)+1;let hit;if(ds>0)hit=o.clone().addScaledVector(d,-b-Math.sqrt(ds));else hit=o.clone().addScaledVector(d,-b).normalize();
   const lt=hit.applyQuaternion(Q.clone().invert());const ang=lt.angleTo(knife);if(ang>.04){const dir=lt.clone().addScaledVector(knife,-lt.dot(knife)).normalize();
     const mt=6*dt*Math.min(1,ang*3);let da=Math.atan2(tmp.crossVectors(head,dir).dot(knife),head.dot(dir));da=Math.max(-mt,Math.min(mt,da));head.applyAxisAngle(knife,da).normalize();sp=Math.min(2.2,ang*3.2);
     let left=sp*dt;while(left>0){const s=Math.min(left,DS);left-=s;const ax=new V().crossVectors(knife,head).normalize();knife.applyAxisAngle(ax,s).normalize();head.applyAxisAngle(ax,s).addScaledVector(knife,-head.dot(knife)).normalize();const last=nodes[nodes.length-1];if(!last||last.p.angleTo(knife)>=DS*.98){if(!push())break}}}}
  if(peelG){peelG.gain.value+=((sp>0?.25+sp*.25:0)-peelG.gain.value)*.3;peelF.frequency.value=900+sp*1500}
  const kw2=knife.clone().applyQuaternion(Q);const a=kw2.angleTo(new V(0,0,1));if(a>.02&&nodes.length){const ax=kw2.clone().cross(new V(0,0,1)).normalize();Q.premultiply(new Q4().setFromAxisAngle(ax,Math.min(a,a*3.2*dt)))}
 }else{flyT+=dt;if(flyT>9){phase='peel';done.push(1);nodes=[];pick()}}
 ribbon(dt);planet.quaternion.copy(Q);const m=new THREE.Matrix4().makeRotationFromQuaternion(Q.clone().invert());planet.material.uniforms.Qi.value.setFromMatrix4(m);
}
function pick(){let best=null,bd=-1;for(let k=0;k<400;k++){const f=fs[Math.random()*NS|0];if(f[3]>=0)continue;let c=0;near(new V(f[0],f[1],f[2]),.2,(g)=>{if(g[3]<0)c++});if(c>bd){bd=c;best=f}}if(best){knife.set(best[0],best[1],best[2]);head.set(-best[2],0,best[0]).normalize()}else phase='end'}
let sid=0;
function push(){const b=new V().crossVectors(knife,head).normalize();const n={p:knife.clone(),t:head.clone(),b,L:W,R:W,kg:0,s:sid++};
 // dead end: front already peeled by older trail
 let hitF=0,tot=0;near(knife.clone().addScaledVector(head,.03).normalize(),.05,(f)=>{tot++;if(f[3]>=0&&f[3]<sid-20)hitF++});if(tot&&hitF>tot*.6&&nodes.length>8){finish();return false}
 // widths
 for(const sg of[-1,1]){let w=W;for(let q=.03;q<W*1.7;q+=.02){tmp2.copy(knife).addScaledVector(b,sg*q).normalize();let o=0,c=0;near(tmp2,.03,(f)=>{c++;if(f[3]>=0&&f[3]<sid-22)o++});if(c&&o>c*.5){w=q;break}else if(q+.02>=W*1.7)w=W}sg<0?n.L=w:n.R=w}
 const pr=nodes[nodes.length-1];if(pr){n.L=pr.L+(n.L-pr.L)*.35;n.R=pr.R+(n.R-pr.R)*.35;const ax=new V().crossVectors(pr.p,n.p).normalize();const tt=pr.t.clone().applyAxisAngle(ax,pr.p.angleTo(n.p));n.kg=Math.atan2(tmp.crossVectors(tt,n.t).dot(n.p),tt.dot(n.t))}
 near(knife,.32,(f)=>{if(f[3]>=0)return;const x=f[0]-knife.x,y=f[1]-knife.y,z=f[2]-knife.z;const u=x*n.t.x+y*n.t.y+z*n.t.z,v=x*b.x+y*b.y+z*b.z;if(Math.abs(u)<.03&&v>-n.L&&v<n.R){f[3]=sid;cov++}});
 nodes.push(n);n.age=0;if(pr)addSeg(pr,n);if(nodes.length%9===0)pluck(Math.round(n.p.y*5)+3);return true}
function finish(){phase='fly';flyT=0;for(let i=0;i<8;i++)setTimeout(()=>pluck(i+2,.12),i*90)}
const Pp=[];
function ribbon(dt){const N=nodes.length;if(N<2){rg.setDrawRange(0,0);return}
 const hatch=phase==='fly'?Math.min(1,flyT/1.6):0,e=hatch*hatch*(3-2*hatch);
 let P,T,B,Nn;const k=nodes[N-1];
 P=k.p.clone().applyQuaternion(Q);T=k.t.clone().applyQuaternion(Q);Nn=k.p.clone().applyQuaternion(Q);
 const tt=performance.now()/1000;simT+=dt;
 for(let i=N-1;i>=0;i--){const n=nodes[i];n.age+=dt;const back=(N-1-i)*DS;
  const lift=Math.min(1,back/.5);let kn=-1+lift*(1+1.5+.6*Math.sin(back*1.3));kn*=1-e; const sw=e*(1.1*Math.sin(back*2.2-simT*4.)*Math.min(1,.3+back*.2));kn+=sw;
  if(!n.w)n.w=P.clone(),n.wn=Nn.clone(),n.wb=new V();
  const lag=1-Math.exp(-dt*(14/(1+back*.55)));n.w.lerp(P,back<.3?1:lag);n.wn.lerp(Nn,back<.3?1:lag).normalize();
  B=new V().crossVectors(Nn,T);n.wb.copy(B);
  const g=n.kg*(1-e*.0);T.applyAxisAngle(Nn,-g);T.applyAxisAngle(B,-kn*DS);Nn.applyAxisAngle(B,-kn*DS);P.addScaledVector(T,-DS);T.normalize();Nn.addScaledVector(T,-Nn.dot(T)).normalize();
 }
 let off=new V();if(e>0){const c=new V();for(const n of nodes)c.add(n.w);c.multiplyScalar(1/N);off.copy(c).multiplyScalar(-e).add(new V(0,Math.max(0,flyT-4)**2*.4,1.6*e));}
 for(let i=0;i<N;i++){const n=nodes[i],a=nodes[Math.max(0,i-1)].w,b=nodes[Math.min(N-1,i+1)].w;tmp.subVectors(b,a).normalize();const bb=new V().crossVectors(n.wn,tmp).normalize();const nn=new V().crossVectors(tmp,bb).normalize();
  const taper=Math.min(1,(i+1)/10,(N-i)/4+.4);for(let j=0;j<=AC;j++){const v=(-n.L+(n.L+n.R)*j/AC);const o=(i*(AC+1)+j)*3;const cup=v*v*.5*(1-e);rp[o]=n.w.x+bb.x*v*taper-nn.x*cup+off.x+nn.x*.004;rp[o+1]=n.w.y+bb.y*v*taper-nn.y*cup+off.y+nn.y*.004;rp[o+2]=n.w.z+bb.z*v*taper-nn.z*cup+off.z+nn.z*.004;rn[o]=nn.x;rn[o+1]=nn.y;rn[o+2]=nn.z;rs[o]=n.p.x+n.b.x*v;rs[o+1]=n.p.y+n.b.y*v;rs[o+2]=n.p.z+n.b.z*v}}
 for(const a of['position','normal','sk'])rg.attributes[a].needsUpdate=true;rg.setDrawRange(0,(N-1)*AC*6)}
let simT=0;
function size(){const w=innerWidth,h=innerHeight;renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(w,h);cam.aspect=w/h;cam.position.set(0,0,Math.max(6,4.4/Math.min(1,w/h)));cam.updateProjectionMatrix()}
addEventListener('resize',size);size();clearMask();
const mv=e=>{ptr.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)};addEventListener('pointerdown',e=>{audio();mv(e);down=true;if(!nodes.length&&phase==='peel'){const o=cam.position,d=new V(ptr.x,ptr.y,.5).unproject(cam).sub(o).normalize();const b=o.dot(d),ds=b*b-o.dot(o)+1;if(ds>0){const l=o.clone().addScaledVector(d,-b-Math.sqrt(ds)).applyQuaternion(Q.clone().invert());let un=0;near(l,.05,f=>{if(f[3]>=0)un++});if(!un){knife.copy(l);head.set(-l.z,0,l.x).normalize()}}}});addEventListener('pointermove',mv);addEventListener('pointerup',()=>down=false);
function draw(){renderer.setClearColor(0x1d3fae,1);renderer.clear();renderer.render(scene,cam)}
let last=0;const manual=location.hash==='#m';function loop(t){const dt=Math.min(.033,(t-last)/1000);last=t;step(dt);draw();requestAnimationFrame(loop)}if(!manual)requestAnimationFrame(loop);
window.S={step,draw,get st(){return{phase,n:nodes.length,cov:cov/NS,flyT}},aim(x,y){ptr.set(x,y);down=true},up(){down=false},get kw(){return knife.clone().applyQuaternion(Q)}};
