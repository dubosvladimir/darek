// 3D obálka se saténovou stuhou. Celá scéna je funkcí času t (v sekundách) od ťuknutí.
self.Darek3D=async function(platno,{rozmery,jmeno,voucher}){
const T3=THREE,PI=Math.PI,{sin,cos,min,max,abs,sqrt,pow}=Math;
const ob=x=>max(0,min(1,x)),mix=(a,b,k)=>a+(b-a)*k,hl=x=>{x=ob(x);return x*x*(3-2*x)},faze=(t,a,b)=>hl((t-a)/(b-a)),V=(x,y,z)=>new T3.Vector3(x,y,z);
const R=new T3.WebGLRenderer({canvas:platno,alpha:true,antialias:true});
R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFShadowMap;R.toneMapping=T3.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const S=new T3.Scene(),K=new T3.PerspectiveCamera(28,1,.1,200),G=new T3.Group();S.add(G);

// odrazy: tmavý pokoj s několika měkkými světly
{const e=new T3.Scene(),p=(c,i,x,y,z,a,b)=>{const m=new T3.Mesh(new T3.PlaneGeometry(a,b),new T3.MeshBasicMaterial({color:new T3.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
e.add(new T3.Mesh(new T3.SphereGeometry(30),new T3.MeshBasicMaterial({color:0x2a2622,side:1})));
p(0xfff1dc,7,-7,9,8,7,4);p(0xffd9a6,4,10,3,7,2,9);p(0xffffff,3,0,-10,9,12,2);p(0xffe9cc,5,1,12,3,14,1.5);p(0xbfe0d0,1.6,-12,-2,4,3,8);
const g=new T3.PMREMGenerator(R);S.environment=g.fromScene(e,.03).texture}
const L=new T3.DirectionalLight(0xfff0dc,2.3);L.position.set(-3,5,12);L.castShadow=true;L.shadow.mapSize.set(2048,2048);L.shadow.radius=6;L.shadow.bias=-.006;
Object.assign(L.shadow.camera,{left:-6,right:6,top:7,bottom:-7,near:1,far:24});S.add(L,L.target);

// textury
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.anisotropy=8;return t};
const zrno=cv(256,256,(x,w,h)=>{const d=x.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=118+Math.random()*50;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);x.globalAlpha=.25;x.strokeStyle='#fff';for(let i=0;i<120;i++){const a=Math.random()*w,b=Math.random()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.random()*24-12,b+Math.random()*24-12);x.stroke()}});
zrno.wrapS=zrno.wrapT=1000;zrno.repeat.set(.5,.5);
const tkanina=cv(64,64,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<h;i++){x.fillStyle=`rgba(${i%4<2?'255,255,255':'0,0,0'},${.12+Math.random()*.16})`;x.fillRect(0,i,w,1)}});
tkanina.wrapS=tkanina.wrapT=1000;tkanina.repeat.set(1,26);
const papir=(c,o)=>new T3.MeshStandardMaterial({color:c,roughness:.72,bumpMap:zrno,bumpScale:1.6,envMapIntensity:.55,side:2,...o});
const satenM=new T3.MeshPhysicalMaterial({color:0xd9a441,roughness:.3,metalness:.5,sheen:.6,sheenRoughness:.4,sheenColor:new T3.Color(0xffe2a0),anisotropy:.75,anisotropyRotation:0,bumpMap:tkanina,bumpScale:.35,side:2,envMapIntensity:1.3});

// obálka 6 × 4,08
const W=6,H=4.08,a=W/2,b=H/2;
const tvar=(pts,r)=>{const s=new T3.Shape();const n=pts.length;for(let i=0;i<n;i++){const p=new T3.Vector2(...pts[i]),q=new T3.Vector2(...pts[(i+n-1)%n]),z=new T3.Vector2(...pts[(i+1)%n]),rr=pts[i][2]??r;const u=q.sub(p),v=z.sub(p);const A=p.clone().add(u.setLength(min(rr,u.length()/2))),B=p.clone().add(v.setLength(min(rr,v.length()/2)));i?s.lineTo(A.x,A.y):s.moveTo(A.x,A.y);s.quadraticCurveTo(p.x,p.y,B.x,B.y)}s.closePath();return s};
const list=(sh,m,z,hl=.012)=>{const g=new T3.Mesh(new T3.ExtrudeGeometry(sh,{depth:hl,bevelEnabled:true,bevelSize:.008,bevelThickness:.006,bevelSegments:2,curveSegments:10}),m);g.position.z=z;g.castShadow=g.receiveShadow=true;return g};
const cerv=papir(0xa30f1a),zlat=papir(0xe4b869,{roughness:.5,metalness:.25}),vzor=cv(512,348,(x,w,h)=>{x.fillStyle='#ecc67d';x.fillRect(0,0,w,h);x.fillStyle='#c18f3c';for(let i=0;i<14;i++)for(let j=0;j<10;j++){x.save();x.translate(i*39+(j%2)*19,j*38+14);for(let k=0;k<3;k++){x.rotate(PI/3);x.fillRect(-6,-.8,12,1.6)}x.restore()}});vzor.colorSpace=T3.SRGBColorSpace;
const O=new T3.Group();G.add(O);
O.add(list(tvar([[-a,-b],[a,-b],[a,b],[-a,b]],.1),cerv,-.05));
const podsivka=new T3.Mesh(new T3.PlaneGeometry(W-.2,H-.16),new T3.MeshStandardMaterial({map:vzor,roughness:.6,envMapIntensity:.6}));podsivka.position.z=-.022;podsivka.receiveShadow=true;O.add(podsivka);
O.add(list(tvar([[-a,b-.04,.06],[-.1,-.16,.3],[-.1,-.5,.2],[-a,-b,.1]],.1),cerv,.045));
O.add(list(tvar([[a,b-.04,.06],[.1,-.16,.3],[.1,-.5,.2],[a,-b,.1]],.1),cerv,.047));
O.add(list(tvar([[-a+.03,-b,.1],[0,.12,.42],[a-.03,-b,.1]],.1),papir(0xab121d),.07));
const F=new T3.Group();O.add(F);
F.add(list(tvar([[-a,0,.08],[a,0,.08],[0,-2.62,.45]],.1),papir(0xb41520),0,.014));
{const p=new T3.Mesh(new T3.ShapeGeometry(tvar([[-a+.42,-.07,.06],[a-.42,-.07,.06],[0,-2.3,.36]],.1),10),zlat);p.position.z=-.012;p.rotation.y=PI;p.receiveShadow=true;F.add(p)}
const zed=new T3.Mesh(new T3.PlaneGeometry(40,40),new T3.ShadowMaterial({opacity:.42}));zed.position.z=-.3;zed.receiveShadow=true;S.add(zed);

// pás stuhy: f(s) -> {p:bod, w:směr šířky, n:normála, k:zúžení 0..1}; s v délkových jednotkách
const SIR=.56;
function pas(ns,nv){const g=new T3.PlaneGeometry(1,1,nv,ns),m=new T3.Mesh(g,satenM),P=g.attributes.position,U=g.attributes.uv,q=V();m.castShadow=m.receiveShadow=true;m.frustumCulled=false;G.add(m);
 m.kresli=(f,s0,s1,{zub=0,sir=SIR}={})=>{let i=0;for(let r=0;r<=ns;r++){const u=r/ns;for(let c=0;c<=nv;c++,i++){const v=c/nv*2-1,s=mix(s0,s1,u)-zub*(1-abs(v))*pow(u,14),o=f(s,u),k=o.k??1;
  q.copy(o.p).addScaledVector(o.w,v*sir/2*k);
  const zahyb=(1-k)*.105*cos(v*PI*2.6+.5)*1.3+(o.vlna??0)*v*v;q.addScaledVector(o.n,zahyb);
  P.setXYZ(i,q.x,max(q.z,-9)==q.z?q.y:q.y,q.z);U.setXY(i,(v+1)/2,s/1.6)}}
  P.needsUpdate=U.needsUpdate=true;g.computeVertexNormals()};return m}
const smyc=[pas(90,14),pas(90,14)],kon=[pas(80,12),pas(80,12)],ram=[pas(70,10),pas(70,10),pas(70,10),pas(70,10)];
const ZK=.44;

function smycka(m,z,ext){ // z = -1 levá, 1 pravá
 const e=max(ext,.02),vys=.62*pow(e/1.72,.75),d=V(z*cos(.3),sin(.3)*.75,.12).normalize(),al=.95,n0=V(0,sin(al),cos(al)),pn=d.clone().cross(n0).normalize(),n=pn.clone().cross(d).normalize();
 m.kresli((s)=>{const f=s*2*PI,o=(1-cos(f))/2,x=e*pow(o,.86),y=vys*sin(f)*pow(o,.42)*1.18;const p=d.clone().multiplyScalar(x).addScaledVector(n,y);p.z+=ZK+.16*o-.24*(1-hl(e/.75));p.y-=.075*x*x;
  if(p.z<.2)p.z=.2-(.2-p.z)*.15;
  const te=1e-3,o2=(1-cos(f+te))/2,dx=e*(pow(o2,.86)-pow(o,.86)),dy=vys*1.18*(sin(f+te)*pow(o2,.42)-sin(f)*pow(o,.42));const N=d.clone().multiplyScalar(-dy).addScaledVector(n,dx);N.lengthSq()>1e-14?N.normalize():N.copy(n);
  const w=pn.clone().addScaledVector(d,.2*sin(f)*z).normalize();return{p,w,n:N,k:mix(.36,1.06,pow(ob(o*1.25),.62))}},.012,.988)}

function konec(m,z,tah,del,pryc){ // volný konec, tah 0..1 = napnutí do strany, pryc = odlet
 const a0=z<0?-2.02:-1.0,a1=z<0?-2.62:-.5,kl=1-tah,ang=mix(a0,a1,tah);
 const D=V(cos(ang),sin(ang),0),Q=V(-sin(ang),cos(ang),0);
 m.kresli((s)=>{const u=s/max(del,.01),vl=kl*.17*sin(s*2.7+(z<0?.4:1.3))*ob(s*1.5),bok=kl*z*(-.26*s*s*.34+.12*sin(s*1.9));
  const p=D.clone().multiplyScalar(s+pryc*7).addScaledVector(Q,bok);p.z=mix(ZK-.02,.27,hl(s*.8))+vl*.8+.05+tah*.45*hl(s*.5)+pryc*1.2*(1-u*.5);p.y-=pryc*pryc*1.5;
  const tw=kl*(.55*sin(s*1.9+z)*ob(s))+tah*.5*sin(s*1.1+pryc*3),w=Q.clone().multiplyScalar(cos(tw));w.z=sin(tw);const n=w.clone().cross(D).normalize();if(n.z<0)n.negate();
  return{p,w,n,k:mix(mix(.38,1,ob(s*1.15)**.7),1,ob(pryc*3)),vlna:.05}},0,del,{zub:.24})}

const smer=[[-1,0],[1,0],[0,1],[0,-1]];
function rameno(i,x,pryc,povol){ // x 0..1 = odlepování od středu k hraně
 const[dx,dy]=smer[i],A=i<2?a+.03:b+.03,vod=i<2,z0=vod?.165:.142,D=V(-dx,-dy,0),E=V(dx*A,dy*A,0),w=V(dy,-dx,0),r=.3+.12*x,pp=mix(A+.02,-.02,x);
 ram[i].visible=pryc<1;
 ram[i].kresli(s=>{let q=0,z=z0,nx=0,nz=1;
  if(s<0){const f=min(-s,.09)/.09*PI/2;q=-.057*sin(f);z=z0-.057*(1-cos(f))-max(0,-s-.09);nx=-sin(f);nz=cos(f)}else if(s<=pp)q=s;
  else{const f=(s-pp)/r;if(f<PI){q=pp+r*sin(f);z=z0+r*(1-cos(f));nx=-sin(f);nz=cos(f)}else{const l=s-pp-r*PI;q=pp-l;z=z0+2*r+.1*sin(l*2.2);nx=0;nz=-1}}
  const p=E.clone().addScaledVector(D,q-pryc*7.5);p.z=z+pryc*1.4+pryc*.5*sin(s*2+i);p.y-=(vod?3.2:0)*pryc*pryc;
  const n=D.clone().multiplyScalar(nx);n.z=nz;return{p,w,n,k:mix(1,.62,pow(ob(1-(A-s)/.75),2)*(1-povol)),vlna:-.035}},-.3,A+.1)}

// uzel: stuha pevně utažená kolem středu, s vypouklým hřbetem, zahnutými okraji a měkkými záhyby
const ug=new T3.PlaneGeometry(1,1,44,72),uzel=new T3.Mesh(ug,satenM);uzel.castShadow=uzel.receiveShadow=true;uzel.frustumCulled=false;G.add(uzel);
const zahyby=[[-.5,.17,.034,.5],[.08,.13,.042,-.75],[.55,.18,.03,.35]];
function uzlik(x,pryc){const vol=1+.4*x,ry=.262*vol,rz=.235*vol,ot=mix(PI*1.15,.5,ob(pryc*2.2)),c=V(-pryc*5.2,-pryc*3.4,ZK-.05+pryc*1.5),na=.16+pryc*2.5,Y=V(sin(na),cos(na),0),X=V(cos(na),-sin(na),0),P=ug.attributes.position,U=ug.attributes.uv,q=V(),n=V(),plo=ob(pryc*2);let i=0;
 for(let r=0;r<=72;r++){const u=r/72*2-1,f=u*ot,cf=cos(f),sf=sin(f);
  const hw=mix(.215+.035*cf-.03*sf+.012*sin(f*2+1),SIR/2,plo);
  for(let k=0;k<=44;k++,i++){const v=k/44*2-1;
   let h=.055*(1-v*v)-.15*pow(abs(v),7);for(const[v0,s,a,sk]of zahyby){const d=(v-v0-sk*sf*.32-.05*sin(f*3+v0*9))/s;h-=a*Math.exp(-d*d)*(.65+.35*cos(f*1.3+v0*3))}
   h*=1-plo;n.copy(Y).multiplyScalar(-sf);n.z=cf;
   q.copy(c).addScaledVector(Y,-ry*sf*(1+pryc*2)).addScaledVector(X,v*hw*(1-.1*pow(abs(v),6)));q.z+=rz*cf;q.addScaledVector(n,h);
   P.setXYZ(i,q.x,q.y,q.z);U.setXY(i,(v+1)/2,f*.2)}}
 P.needsUpdate=U.needsUpdate=true;ug.computeVertexNormals()}

// visačka
await Promise.all([document.fonts.load('80px "Great Vibes"',jmeno),new Promise(r=>setTimeout(r,60))]).catch(()=>{});
const st=cv(1024,384,(x,w,h)=>{x.fillStyle='#fff6e3';x.fillRect(0,0,w,h);x.strokeStyle='#c9973f';x.lineWidth=5;x.strokeRect(150,34,w-186,h-68);x.fillStyle=x.strokeStyle='#6d0710';x.textAlign='center';let f=176;do{f-=4;x.font=`${f}px "Great Vibes","Segoe Script",cursive`}while(x.measureText(jmeno).width>w-290);x.lineWidth=3.5;x.fillText(jmeno,w/2+58,h/2+f*.3);x.strokeText(jmeno,w/2+58,h/2+f*.3)});st.colorSpace=T3.SRGBColorSpace;
const Vi=new T3.Group();G.add(Vi);
{const tw=2.14,th=.8,sh=tvar([[0,-.2],[.2,-th/2],[tw,-th/2],[tw,th/2],[.2,th/2],[0,.2]],.05),di=new T3.Path();di.absarc(.17,0,.045,0,2*PI);sh.holes.push(di);
 const g=new T3.ExtrudeGeometry(sh,{depth:.02,bevelEnabled:false}),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/tw,p.getY(i)/th+.5);
 const m=new T3.Mesh(g,new T3.MeshStandardMaterial({map:st,roughness:.8,envMapIntensity:.55,bumpMap:zrno,bumpScale:.3}));m.castShadow=m.receiveShadow=true;m.position.set(.3,0,0);Vi.add(m);
 const t=new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3([V(-.12,.12,-.05),V(.1,.1,.06),V(.36,.03,.06),V(.47,0,.0),V(.36,-.03,-.03),V(.1,.03,0),V(-.12,.1,-.08)]),40,.014,6),new T3.MeshStandardMaterial({color:0xe9c777,roughness:.6}));t.castShadow=true;Vi.add(t)}

// voucher
const obr=new T3.Texture(voucher);obr.colorSpace=T3.SRGBColorSpace;obr.anisotropy=8;obr.needsUpdate=true;
const pom=voucher.naturalWidth/voucher.naturalHeight,vg=new T3.PlaneGeometry(1,1/pom,1,24),vp=vg.attributes.position,Vo=new T3.Mesh(vg,new T3.MeshBasicMaterial({map:obr,toneMapped:false,side:2}));Vo.castShadow=true;S.add(Vo);

let ppu=1,D=10,sy=0,m;
function velikost(){m=rozmery();R.setPixelRatio(min(2,devicePixelRatio||1));R.setSize(innerWidth,innerHeight,false);K.aspect=innerWidth/innerHeight;ppu=m.w/W;D=innerHeight/ppu/(2*Math.tan(14*PI/180));K.position.set(0,0,D);K.updateProjectionMatrix();sy=(innerHeight/2-m.stred)/ppu;G.position.y=sy;L.position.y=5+sy;L.target.position.y=sy}
function snimek(t,klid){
 // klid = běžící čas pro jemné pohupování před ťuknutím
 const roz=1-faze(t,2.6,3.5);G.rotation.set((-.1+.03*sin(klid*.9))*roz,(.07+.13*sin(klid*.7))*roz,.012*sin(klid*1.1)*roz);
 const mas=t<3.4;for(const x of[...smyc,...kon,uzel,...ram,Vi])x.visible=mas;
 if(mas){
  const x1=faze(t,.1,1.35),x2=faze(t,.35,1.6),pr=pow(ob((t-1.55)/.95),1.7),nap=t>0?faze(t,0,.3):0;
  smycka(smyc[0],-1,mix(1.72,0,x1));smycka(smyc[1],1,mix(1.68,0,x2));smyc[0].visible=x1<.985;smyc[1].visible=x2<.985;
  konec(kon[0],-1,max(x1,nap*.35),1.75+x1*2.3,pr);konec(kon[1],1,max(x2,nap*.2),1.6+x2*2.3,pr);
  uzlik(faze(t,1.2,1.7),pr);uzel.visible=pr<1;
  for(let i=0;i<4;i++){const z=i<2?1.75:2.05;rameno(i,faze(t,z,z+.75),pow(ob((t-z-.5)/.75),1.6),faze(t,1.45,1.75))}
  const v=max(0,t-.45);Vi.position.set(.2+v*.5,-.2-v*v*4.2,.62+v*.9);Vi.rotation.set(-.05-v*1.2,-.1,-.2+.035*sin(klid*1.7)-v*1.6)}
 const f=faze(t,3.15,4.2);F.position.set(0,b,mix(.098,-.03,f));F.rotation.x=-f*(PI+.05);
 const s0=5.35/1,sv=min(5.35,3.5*pom),dolu=pow(ob((t-5.35)/1),2);
 const y0=sy-.06,y1=sy+b+sv/pom/2+.05,n1=faze(t,4.15,5.4),n2=faze(t,5.4,6.6),zv=1.2,pz=ppu*D/(D-zv);
 Vo.visible=t>3.1;const sir=mix(sv,m.fw/pz,n2);Vo.scale.set(sir,sir,1);Vo.position.set(0,mix(mix(y0,y1,n1),(innerHeight/2-m.yc)/pz,n2),mix(.015,zv,n2)+(n1>=1?.02:0));
 const oh=.3*sin(PI*ob((t-4.4)/2.1));for(let i=0;i<vp.count;i++){const y=vp.getY(i)*pom;vp.setZ(i,n1>.75||1?oh*(y>0?y*y*1.6:0)*ob((n1-.2)*2):0)}vp.needsUpdate=true;Vo.rotation.x=0;
 O.position.set(0,-dolu*(innerHeight/ppu),-dolu*1.5);O.rotation.set(-dolu*.5,0,dolu*.12);O.visible=dolu<1;
 R.render(S,K)}
velikost();
return{velikost,snimek,konec:6.7}};
