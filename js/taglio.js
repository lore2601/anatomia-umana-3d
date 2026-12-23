// Motore delle sezioni: interseca le superfici reali con un piano e assegna a ogni tessuto la sua densità (unità Hounsfield)
import {S} from './dati.js';
export let N=512;let NL=256;export const risoluzione=n=>{N=n;NL=n<512?128:256};const NX=512;
// t: tipo di tessuto; h: densità senza contrasto; c: con contrasto; z: ordine di disegno
function tessuto(p){const k=p.k,l=p.liv,T=(t,h,c,z)=>({t,h,c:c??h,z});
 if(k==='Skin')return T('cute',-100,-100,0);if(/^(External ear|Lip)$/.test(k))return T('cute',-20,-20,1);if(l==='cute'||l==='fasce'||l==='sierose')return null;
 if(l==='muscoli')return/fasciae latae/.test(k)?T('m',55,65,3):/bursa|fascia|septum|sheath|retinac/i.test(k)?null:/tendon|aponeur|Linea|tract/i.test(k)?T('m',80,80,3):T('m',55,65,3);
 if(l==='articolazioni')return/capsule|membrane|fascia|bursa/i.test(k)?null:T('m',/disc|menisc/i.test(k)?85:75,null,4);
 if(l==='respiratorio')return/lobe of (left|right) lung/.test(k)?T('polmone',-860,-845,5):/bronch|Trachea|pharynx/.test(k)?T('aria',-1000,-1000,11):/Mucosa/.test(k)?T('seni',-900,-900,6):T('m',60,75,11);
 if(l==='digerente'){if(/segment of liver|aenia/.test(k))return null;if(k==='Liver')return T('fegato',60,110,6);if(/colon|Rectum|Ileocecal|appendix/.test(k))return T('colon',35,75,8);if(/Jejunum|Ileum|Duodenum/.test(k))return T('tenue',35,90,8);if(k==='Stomach')return T('stomaco',35,80,8);if(k==='Oesophagus')return T('esofago',35,60,8);if(/pharynx/.test(k))return T('aria',-1000,-1000,8);if(/Gallbladder|duct/i.test(k))return T('m',8,8,9);if(k==='Pancreas')return T('m',42,105,7);if(/gland/.test(k))return T('m',20,75,7);return T('m',50,65,7)}
 if(l==='urinario')return k==='Kidney'?T('rene',32,190,7):/bladder/.test(k)?T('vescica',5,8,8):/pelvis|Ureter|Urethra/.test(k)?T('m',8,12,9):T('m',30,60,8);
 if(l==='linfatico')return/pleen/.test(k)?T('m',50,125,7):T('m',40,75,9);if(l==='endocrino')return/hyroid gland/.test(k)?T('m',105,180,9):T('m',35,95,9);
 if(l==='genitale-m'||l==='genitale-f')return/Mammary/.test(k)?T('m',30,45,2):T('m',45,k==='Uterus'?120:75,8);
 if(l==='cuore')return/^(Left|Right) (ventricle|atrium)$/.test(k)?T('cuore',48,110,8):T('m',50,110,10);if(l==='arterie'||l==='vene')return T('vaso',42,p.alb===3?190:p.alb===4?320:p.alb===5?180:l==='arterie'?330:170,12);
 if(l==='encefalo'||l==='cervello')return/entricle|queduct|canal/.test(k)?T('m',5,5,9):/White matter|callosum|ornix|tract|eduncle|ommissure|radiation|fascic/.test(k)?T('m',27,29,6):/spinal cord|Cauda|horn/.test(k)?T('m',38,40,7):T('m',38,42,7);
 if(l==='nervi')return T('m',35,45,10);
 if(l==='sensi')return/Vitreous|chamber/.test(k)?T('m',6,6,9):k==='Lens'?T('m',110,110,10):/segment|Zonular|Suspensory|Tympanic/.test(k)?null:/Sclera|Cornea|Iris/.test(k)?T('m',55,60,8):/Auditory|Naso/.test(k)?T('aria',-900,-900,14):/Cochlea|Vestibule/.test(k)?T('m',30,30,14):T('m',35,60,8);
 if(p.k==='Femur')return T('osso',900,null,13.5);if(l==='ossa')return/cartilage/i.test(k)?T('m',/ostal/.test(k)?120:85,null,11):/canine|molar|incisor/.test(k)?T('dente',2100,2100,15):T('osso',/petrous|temporal bone/i.test(k)?1200:900,null,13);
 return T('m',40,60,6)}
let TS=null;export const tes=p=>(TS??=S.p.map(tessuto))[p.id];
// rumore riproducibile
const RU=(()=>{const a=new Float32Array(65536);let s=12345;const r=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;for(let i=0;i<a.length;i++)a[i]=(r()+r()+r()+r()-2)*1.7;return a})();
const xs=Array.from({length:NX},()=>[]);
// assi: 0 sagittale (u=-z,v=y), 1 assiale (u=x,v=z), 2 coronale (u=x,v=y)
export const ASSI=[[2,-1,1],[0,1,2],[0,1,1]];
// Riempie una struttura. Le superfici aperte lasciano righe sbilanciate: lì decide la scansione nell'altra direzione.
let APERTO=false;const HB=new Uint8Array(NX*NX),VB=new Uint8Array(NX*NX),ys=Array.from({length:NX},()=>[]);
function scansiona(L,buf,passo,base,N){const c=L.length/2;if(!c)return;const o=[];for(let i=0;i<c;i++)o.push([L[i*2],L[i*2+1]]);L.length=0;if(c<2)return;o.sort((a,b)=>a[0]-b[0]);let tot=0;for(const q of o)tot+=q[1];const ok=tot===0?2:1;if(tot)APERTO=true;let w=0;
 for(let i=0;i<c-1;i++){w+=o[i][1];if(!w)continue;let a=Math.max(0,Math.ceil(o[i][0]-.5)),b=Math.min(N-1,Math.ceil(o[i+1][0]-.5)-1);if(o[i+1][0]-o[i][0]>.35&&b<a)b=a;for(let x=a;x<=b&&x<N;x++)buf[base+x*passo]=ok}}
// blocchi di 64 triangoli con estremi per asse: si saltano quelli che il piano non tocca
const BL=new WeakMap();function blocchi(m){let b=BL.get(m.a);if(b)return b;const n=Math.ceil(m.i.length/192);b=[0,1,2].map(()=>({lo:new Uint16Array(n).fill(65535),hi:new Uint16Array(n)}));for(let j=0;j<m.i.length;j++){const c=j/192|0,v=m.i[j]*4;for(let k=0;k<3;k++){const x=m.a[v+k];if(x<b[k].lo[c])b[k].lo[c]=x;if(x>b[k].hi[c])b[k].hi[c]=x}}BL.set(m.a,b);return b}
// visceri cavi e ossa a guscio: si riempie anche il lume (area massima in mm²)
const TETTO=p=>{const t=tes(p).t;return t==='tenue'?700:t==='colon'?4500:t==='stomaco'||t==='vescica'?20000:t==='aria'?900:t==='esofago'?500:/^(Uterus|Vagina)$/.test(p.k)?900:t==='polmone'?60000:p.sesso===2&&t==='osso'?9000:0};
function buchi(p,id,N,ra,rb,ca,cb,max){const w=cb-ca+3,h=rb-ra+3,M=new Uint8Array(w*h),me=p.id+1;for(let r=ra;r<=rb;r++)for(let c=ca;c<=cb;c++)if(id[r*N+c]===me)M[(r-ra+1)*w+c-ca+1]=1;const st=[];const giro=i0=>{const L=[i0];M[i0]=2;st.push(i0);while(st.length){const i=st.pop(),x=i%w;const v=[];if(x)v.push(i-1);if(x<w-1)v.push(i+1);if(i>=w)v.push(i-w);if(i<w*(h-1))v.push(i+w);for(const j of v)if(!M[j]){M[j]=2;st.push(j);L.push(j)}}return L};giro(0);let n=0;for(let i=0;i<w*h;i++)if(!M[i]){const L=giro(i);if(L.length<=max)for(const j of L){id[((j/w|0)+ra-1)*N+j%w+ca-1]=me;n++}}return n}
function riempi(p,m,id,N,asse,lim,u0,v1,sc,lista=[p]){
 const[ua,us,va]=ASSI[asse],s=S.qs/65535,q0=S.q0,pos=m.a,I=m.i;let r0=N,r1=-1,c0=N,c1=-1;const SG=[];
 const lato=(ax,ay,bx,by,w,X)=>{if(ay===by)return;if(ay>by){let t=ax;ax=bx;bx=t;t=ay;ay=by;by=t;w=-w}const y0=Math.max(0,Math.ceil(ay)),y1=Math.min(N-1,Math.ceil(by)-1);if(y1<y0)return;const k=(bx-ax)/(by-ay);for(let r=y0;r<=y1;r++)X[r].push(ax+(r-ay)*k,w);if(X===xs){if(y0<r0)r0=y0;if(y1>r1)r1=y1}else{if(y0<c0)c0=y0;if(y1>c1)c1=y1}};
 const{lo,hi}=blocchi(m)[asse];for(const pp of lista)for(let j=pp.i0,e=pp.i0+pp.ni;j<e;j+=3){{let q=j/192|0;if(lo[q]>lim||hi[q]<lim){j=(q+1)*192-3;continue}}const a=I[j]*4,b=I[j+1]*4,c=I[j+2]*4,da=pos[a+asse]-lim,db=pos[b+asse]-lim,dc=pos[c+asse]-lim;const A=da>0,B=db>0,C=dc>0;if(A===B&&B===C)continue;
  let o,x,y,d0,d1,d2;if(B===C){o=a;x=b;y=c;d0=da;d1=db;d2=dc}else if(A===C){o=b;x=c;y=a;d0=db;d1=dc;d2=da}else{o=c;x=a;y=b;d0=dc;d1=da;d2=db}
  const f=d0/(d0-d1),g=d0/(d0-d2),ax=((q0[ua]+s*(pos[o+ua]+(pos[x+ua]-pos[o+ua])*f))*us-u0)*sc,ay=(v1-(q0[va]+s*(pos[o+va]+(pos[x+va]-pos[o+va])*f)))*sc,bx=((q0[ua]+s*(pos[o+ua]+(pos[y+ua]-pos[o+ua])*g))*us-u0)*sc,by=(v1-(q0[va]+s*(pos[o+va]+(pos[y+va]-pos[o+va])*g)))*sc,w=d0>0?1:-1;
  SG.push(ax,ay,bx,by,w);lato(ax,ay-.5,bx,by-.5,w,xs);lato(ay,ax-.5,by,bx-.5,w,ys)}
 if(r1<r0||c1<c0){for(let r=r0;r<=r1;r++)xs[r].length=0;for(let c=c0;c<=c1;c++)ys[c].length=0;return 0}
 APERTO=false;for(let r=r0;r<=r1;r++)scansiona(xs[r],HB,1,r*N,N);for(let c=c0;c<=c1;c++)scansiona(ys[c],VB,N,c,N);
 const GM=new Map();let n=0;const ra=Math.max(0,r0-1),rb=Math.min(N-1,r1+1),ca=Math.max(0,c0-1),cb=Math.min(N-1,c1+1);for(let r=ra;r<=rb;r++){const R=r*N;for(let c=ca;c<=cb;c++){const i=R+c,h=HB[i],v=VB[i];if(!h&&!v)continue;let si;if(h===1&&v===1||APERTO&&!(h===2&&v===2)){const k=(r>>1)*N+(c>>1);if(!GM.has(k)){let g=0;const X=(c>>1)*2+1,Y=(r>>1)*2+1;for(let j=0;j<SG.length;j+=5){const a=SG[j]-X,b=SG[j+1]-Y,e=SG[j+2]-X,f=SG[j+3]-Y;g+=SG[j+4]*Math.atan2(a*f-b*e,a*e+b*f)}GM.set(k,Math.abs(g)>Math.PI)}si=GM.get(k)}else si=h===2||v===2&&h!==1||h&&v;if(si){id[i]=p.id+1;n++}HB[i]=VB[i]=0}}
 const cap=TETTO(p);if(cap)n+=buchi(p,id,N,ra,rb,ca,cb,cap*(sc/1000)**2);return n}
// contorno continuo di una superficie sul piano, un pixel di spessore
function contorno(p,m,id,N,asse,lim,u0,v1,sc){const[ua,us,va]=ASSI[asse],s=S.qs/65535,q0=S.q0,pos=m.a,I=m.i,{lo,hi}=blocchi(m)[asse];for(let j=p.i0,e=p.i0+p.ni;j<e;j+=3){{const q=j/192|0;if(lo[q]>lim||hi[q]<lim){j=(q+1)*192-3;continue}}const a=I[j]*4,b=I[j+1]*4,c=I[j+2]*4,da=pos[a+asse]-lim,db=pos[b+asse]-lim,dc=pos[c+asse]-lim;if(da>0===db>0&&db>0===dc>0)continue;let o,x,y,d0,d1,d2;if(db>0===dc>0){o=a;x=b;y=c;d0=da;d1=db;d2=dc}else if(da>0===dc>0){o=b;x=c;y=a;d0=db;d1=dc;d2=da}else{o=c;x=a;y=b;d0=dc;d1=da;d2=db}
  const f=d0/(d0-d1),g=d0/(d0-d2);const ax=((q0[ua]+s*(pos[o+ua]+(pos[x+ua]-pos[o+ua])*f))*us-u0)*sc,ay=(v1-(q0[va]+s*(pos[o+va]+(pos[x+va]-pos[o+va])*f)))*sc,bx=((q0[ua]+s*(pos[o+ua]+(pos[y+ua]-pos[o+ua])*g))*us-u0)*sc,by=(v1-(q0[va]+s*(pos[o+va]+(pos[y+va]-pos[o+va])*g)))*sc;
  const n=Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay))*1.5)+1;for(let i=0;i<=n;i++){const X=Math.floor(ax+(bx-ax)*i/n),Y=Math.floor(ay+(by-ay)*i/n);if(X>=0&&Y>=0&&X<N&&Y<N)id[Y*N+X]=p.id+1}}}
// la cute del modello è un guscio sottile: ciò che non comunica con l'esterno è corpo
const basso=new Uint16Array(65536),fuori=new Uint8Array(65536),pila=new Int32Array(NX*NX*2);
function interno(p,m,id,asse,lim,u0,v1,f){const F=asse===1?.95:1.86,U0=-F/2,V1=asse===1?F/2:1.80;basso.fill(0);contorno(p,m,basso,NL,asse,lim,U0,V1,NL/F);fuori.fill(0);let t=0;const pu=i=>{if(!fuori[i]&&!basso[i]){fuori[i]=1;pila[t++]=i}};for(let i=0;i<NL;i++){pu(i);pu((NL-1)*NL+i);pu(i*NL);pu(i*NL+NL-1)}while(t){const i=pila[--t],x=i%NL;if(x)pu(i-1);if(x<NL-1)pu(i+1);if(i>=NL)pu(i-NL);if(i<NL*(NL-1))pu(i+NL)}
 const est=new Uint8Array(N*N);t=0;const lontano=(X,Y)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const a=X+i,b=Y+j;if(a<0||b<0||a>=NL||b>=NL)continue;if(!fuori[b*NL+a])return false}return true};
 for(let y=0;y<N;y+=2)for(let x=0;x<N;x+=2){const i=y*N+x;if(id[i]||est[i])continue;const X=((u0+(x+.5)/N*f)-U0)/F*NL|0,Y=(V1-(v1-(y+.5)/N*f))/F*NL|0;if(X<0||Y<0||X>=NL||Y>=NL||lontano(X,Y)){est[i]=1;pila[t++]=i}}
 const pv=i=>{if(!est[i]&&!id[i]){est[i]=1;pila[t++]=i}};while(t){const i=pila[--t],x=i%N;if(x)pv(i-1);if(x<N-1)pv(i+1);if(i>=N)pv(i-N);if(i<N*(N-1))pv(i+N)}
 for(let i=0;i<N*N;i++)if(!est[i]&&!id[i])id[i]=65535}
// Il cuore è una sola superficie chiusa divisa in quattro camere: si riempie insieme; ciò che resta dentro è cavità
const PORTE=/^(Ascending aorta|Aortic arch|Pulmonary trunk|Bifurcation of pulmonary trunk|Superior vena cava|Inferior vena cava)$|ulmonary vein|^(Left|Right) pulmonary artery$/;
function cuore(C,mesh,id,cav,asse,lim,u0,v1,sc,f){const m=mesh[C[0].g||C[0].gf],[ua,us,va]=ASSI[asse],W=new Uint16Array(N*N),K=new Uint8Array(N*N);riempi(C[0],m,W,N,asse,lim,u0,v1,sc,C);{const t=new Uint16Array(N*N);for(const p of C)contorno(p,m,t,N,asse,lim,u0,v1,sc);for(let i=0;i<N*N;i++)if(t[i])K[i]=1}
 const val=(lim-.013)*S.qs/65535+S.q0[asse],valv=[[/^(Left coronary|Right coronary|Non-coronary) leaflet$/,.0125],[/semilunar leaflet of pulmonary valve$/,.0145]].map(([re,l])=>{const b=[9,9,9,-9,-9,-9];for(const p of S.p)if(re.test(p.k))for(let k=0;k<3;k++){b[k]=Math.min(b[k],p.bb[k]);b[k+3]=Math.max(b[k+3],p.bb[k+3])}return[[0,1,2].map(k=>(b[k]+b[k+3])/2),l]});
 // cavità: riquadro fisso attorno al cuore, orifizi chiusi con un margine di 15 mm
 let a0=9,a1=-9,b0=9,b1=-9;for(const p of C){a0=Math.min(a0,us>0?p.bb[ua]:-p.bb[ua+3]);a1=Math.max(a1,us>0?p.bb[ua+3]:-p.bb[ua]);b0=Math.min(b0,p.bb[va]);b1=Math.max(b1,p.bb[va+3])}const F=Math.max(a1-a0,b1-b0)+.07,U0=(a0+a1-F)/2,V1=(b0+b1+F)/2,Q=NL*NL,R=Math.round(.015/F*NL),B=new Uint16Array(Q),O=new Uint16Array(Q);for(const p of C)contorno(p,m,O,NL,asse,lim,U0,V1,NL/F);for(const p of S.p)if(PORTE.test(p.k)&&mesh[p.g||p.gf])contorno(p,mesh[p.g||p.gf],B,NL,asse,lim,U0,V1,NL/F);
 const D=new Float32Array(Q).fill(1e4),E=new Uint8Array(Q);let h=0,t=0;const vic=(i,g)=>{const x=i%NL;if(x)g(i-1);if(x<NL-1)g(i+1);if(i>=NL)g(i-NL);if(i<Q-NL)g(i+NL)};
 const chamfer=(D,bar)=>{const d=1,g=1.414;for(let k=0;k<(bar?2:1);k++){for(let y=1;y<NL-1;y++)for(let x=1;x<NL-1;x++){const i=y*NL+x;if(bar&&bar(i))continue;D[i]=Math.min(D[i],D[i-1]+d,D[i-NL]+d,D[i-NL-1]+g,D[i-NL+1]+g)}for(let y=NL-2;y>0;y--)for(let x=NL-2;x>0;x--){const i=y*NL+x;if(bar&&bar(i))continue;D[i]=Math.min(D[i],D[i+1]+d,D[i+NL]+d,D[i+NL+1]+g,D[i+NL-1]+g)}}};
 for(let i=0;i<Q;i++)if(O[i])D[i]=0;chamfer(D);
 h=t=0;const pu=i=>{if(!E[i]&&D[i]>=R){E[i]=1;pila[t++]=i}};for(let i=0;i<NL;i++){pu(i);pu(Q-1-i);pu(i*NL);pu(i*NL+NL-1)}while(h<t)vic(pila[h++],pu);
 {const G=new Float32Array(Q).fill(1e4);for(let i=0;i<Q;i++)if(E[i])G[i]=0;chamfer(G,i=>O[i]);for(let i=0;i<Q;i++)if(!O[i]&&G[i]<=R)E[i]=1}
 // frammenti minuscoli con l'etichetta di un'altra camera
 {const V=new Uint8Array(Q);for(let i=0;i<Q;i++)if(O[i]&&!V[i]){h=0;t=0;pila[t++]=i;V[i]=1;const k=O[i];while(h<t){const c=pila[h++];for(const e of[-1,1,-NL,NL,-NL-1,-NL+1,NL-1,NL+1]){const j=c+e;if(O[j]===k&&!V[j]){V[j]=1;pila[t++]=j}}}if(t<70*NL/256)for(let q=0;q<t;q++)V[pila[q]]=2}let gr=false;for(let i=0;i<Q;i++)if(V[i]===1)gr=true;if(gr)for(let i=0;i<Q;i++)if(V[i]===2)O[i]=0}
 h=t=0;for(let i=0;i<Q;i++)if(O[i])pila[t++]=i;while(h<t){const i=pila[h++];vic(i,j=>{if(!O[j]&&!E[j]){O[j]=O[i];pila[t++]=j}})}
 const area=new Map();for(let y=0;y<N;y++){const Y=(V1-(v1-(y+.5)/N*f))/F*NL|0;if(Y<1||Y>=NL-1)continue;for(let x=0;x<N;x++){const X=((u0+(x+.5)/N*f)-U0)/F*NL|0;if(X<1||X>=NL-1)continue;const i=y*N+x,j=Y*NL+X,w=W[i]||K[i];let rad=0;if(!w&&E[j]){const uu=us*(u0+(x+.5)/N*f),vv=v1-(y+.5)/N*f;for(const[c,l]of valv)if((uu-c[ua])**2+(vv-c[va])**2+(val-c[asse])**2<l*l)rad=c===valv[0][0]?1:2;if(!rad)continue;const k=C.find(p=>p.k===(rad===1?'Left ventricle':'Right ventricle'))||C[0];id[i]=k.id+1;cav[i]=rad;continue}const o=O[j]||O[j-1]||O[j+1]||O[j-NL]||O[j+NL];if(!o)continue;id[i]=o;area.set(o-1,(area.get(o-1)||0)+1);if(!w)cav[i]=/^Left/.test(S.p[o-1].k)?1:2}}return area}
// Tronchi vicini sono tubi aperti che si toccano: riempiti insieme non lasciano gradini alle giunzioni
const TRONCHI=[/^(Ascending aorta|Aortic arch|Thoracic aorta|Abdominal aorta)$/,/^(Pulmonary trunk|Bifurcation of pulmonary trunk|Left pulmonary artery|Right pulmonary artery|(Superior|Middle) lobar artery of right lung)$/,/^Inferior vena cava/];
function fusi(C,m,id,asse,lim,u0,v1,sc){const W=new Uint16Array(N*N),O=new Uint16Array(N*N);riempi(C[0],m,W,N,asse,lim,u0,v1,sc,C);for(const p of C)contorno(p,m,O,N,asse,lim,u0,v1,sc);let a=0,b=0;for(let i=0;i<N*N;i++)if(O[i])pila[b++]=i;while(a<b){const i=pila[a++],x=i%N,v=j=>{if(W[j]&&!O[j]){O[j]=O[i];pila[b++]=j}};if(x)v(i-1);if(x<N-1)v(i+1);if(i>=N)v(i-N);if(i<N*(N-1))v(i+N)}const area=new Map();for(let i=0;i<N*N;i++)if(O[i]){id[i]=O[i];area.set(O[i]-1,(area.get(O[i]-1)||0)+1)}return area}
export function sezione(mesh,asse,val,q,sesso,opz={}){ // q={u,v,f}: centro e lato del riquadro in metri
 const id=new Uint16Array(N*N),[ua,us,va]=ASSI[asse],u0=q.u-q.f/2,v1=q.v+q.f/2,sc=N/q.f;const P=[];
 for(const p of S.p){const t=tes(p);if(!t||p.sesso&&p.sesso!==sesso)continue;if(p.liv===(opz.fine?'encefalo':'cervello')&&!/spinal|Cauda/.test(p.k))continue;if(p.bb[asse]>val||p.bb[asse+3]<val)continue;const a=us>0?p.bb[ua]:-p.bb[ua+3],b=us>0?p.bb[ua+3]:-p.bb[ua];if(b<u0||a>u0+q.f||p.bb[va+3]<v1-q.f||p.bb[va]>v1)continue;if(mesh[p.g||p.gf])P.push(p)}
 P.sort((a,b)=>tes(a).z-tes(b).z||b.r-a.r);const area=new Map();const s=S.qs/65535,q0=S.q0,lim=(val-q0[asse])/s+.013;
 const cav=new Uint8Array(N*N),CU=P.filter(p=>tes(p).t==='cuore');let fatto=false;const visti=new Set();for(const p of P){if(tes(p).t==='cuore'){if(!fatto){fatto=true;for(const[k,n]of cuore(CU,mesh,id,cav,asse,lim,u0,v1,sc,q.f))area.set(k,n)}continue}if(visti.has(p))continue;const tr=TRONCHI.find(t=>t.test(p.k));if(tr){const C=P.filter(q=>tr.test(q.k));C.forEach(q=>visti.add(q));for(const[k,n]of fusi(C,mesh[p.g||p.gf],id,asse,lim,u0,v1,sc))area.set(k,n);continue}if(tes(p).t==='polmone')contorno(p,mesh[p.g||p.gf],id,N,asse,lim,u0,v1,sc);const n=riempi(p,mesh[p.g||p.gf],id,N,asse,lim,u0,v1,sc);if(p.k==='Skin'){contorno(p,mesh[p.g||p.gf],id,N,asse,lim,u0,v1,sc);interno(p,mesh[p.g||p.gf],id,asse,lim,u0,v1,q.f)}
  if(n)area.set(p.id,n)}
 const pel=S.p.find(p=>p.k==='Skin'&&p.sesso===sesso)?.id??0;const den=new Uint8Array(N*N),po=new Uint8Array(65536);for(const p of P)if(tes(p).t==='polmone')po[p.id+1]=1;for(let i=N*3;i<N*N-N*3;i++){const v=id[i];if(v&&v<65535&&v!==pel+1)continue;for(const e of[1,N]){const a=po[id[i-e]]?id[i-e]:po[id[i-2*e]]?id[i-2*e]:0,b=po[id[i+e]]||po[id[i+2*e]];if(a&&b){id[i]=a;break}}}for(let i=0;i<N*N;i++)if(id[i]===65535){id[i]=pel+1;den[i]=1}
 for(let i=0;i<N*N;i++)if(cav[i]&&tes(S.p[id[i]-1]).t!=='cuore')cav[i]=0;return{id,den,cav,area,asse,val,q,mm:q.f/N*1000}}
// densità: cavità, corticale, contenuto dei visceri, liquor
export function densita(z,opz){const{id,mm,asse,q}=z,H=new Float32Array(N*N),D=new Float32Array(N*N),con=opz.contrasto;const TT=S.p;const g=1,di=1.41;
 for(let i=0;i<N*N;i++)D[i]=1e4;for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x,c=id[i];if(!c){D[i]=0;continue}if(id[i-1]!==c||id[i+1]!==c||id[i-N]!==c||id[i+N]!==c)D[i]=.5}
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;D[i]=Math.min(D[i],D[i-1]+g,D[i-N]+g,D[i-N-1]+di,D[i-N+1]+di)}for(let y=N-2;y>0;y--)for(let x=N-2;x>0;x--){const i=y*N+x;D[i]=Math.min(D[i],D[i+1]+g,D[i+N]+g,D[i+N+1]+di,D[i+N-1]+di)}
 const cav=z.cav;
 // liquor: spazio attorno all'encefalo, dentro il cranio
 let E=null;{const b=[9,9,9,-9,-9,-9];let n=0;for(const p of TT)if((p.liv==='encefalo')&&p.c[1]>1.53&&!/spinal|Cauda/.test(p.k)){n++;for(let k=0;k<3;k++){b[k]=Math.min(b[k],p.bb[k]);b[k+3]=Math.max(b[k+3],p.bb[k+3])}}if(n)E=[0,1,2].map(k=>[(b[k]+b[k+3])/2,(b[k+3]-b[k])/2+.004])}
 const[ua,us,va]=ASSI[asse],pv=[0,0,0];pv[asse]=z.val;
 for(let y=0;y<N;y++){pv[va]=q.v+q.f/2-(y+.5)*q.f/N;for(let x=0;x<N;x++){const i=y*N+x,c=id[i];const ru=RU[(i*7+(z.val*1e4|0)*131)&65535];if(cav[i]){H[i]=con?(cav[i]===1?320:190):45;continue}if(!c){H[i]=-1000;continue}
  const p=TT[c-1],t=tes(p),d=D[i]*mm;let h=con?t.c:t.h;pv[ua]=us*(q.u-q.f/2+(x+.5)*q.f/N);
  switch(t.t){case'cute':const R=Math.max(1,Math.round(1.7/mm));if(!z.den[i]&&(!id[i-R]||!id[i+R]||!id[i-R*N]||!id[i+R*N]))h=25;else{h=-98;if(E&&pv[1]>1.5){let e=0;for(let k=0;k<3;k++)e+=((pv[k]-E[k][0])/E[k][1])**2;if(e<1)h=8}}break;
   case'osso':{const lungo=/^(Femur|Tibia|Humerus|Radius|Ulna|Fibula)$/.test(p.k);let co=/arietal|rontal|ccipital/.test(p.k)?1.6:1.2,dia=0;if(lungo){const e=Math.min(pv[1]-p.bb[1],p.bb[4]-pv[1])/(p.bb[4]-p.bb[1]);dia=Math.max(0,Math.min(1,(e-.12)/.12));co=1.2+dia*(/Femur|Tibia|Humerus/.test(p.k)?3.2:1.3)}
    h=d<co?h+350:d<co+.8?620:(230+ru*55)*(1-dia)-60*dia;break}
   case'polmone':h+=ru*38+(d<1?200:0);break;
   case'aria':h=d<1.3&&d*2<6?-150:-1000;break;case'seni':h=d<1.2?20:-980;break;
   case'colon':case'stomaco':case'tenue':{const wall=t.t==='tenue'?2:3;if(d<wall)break;const alto=(pv[2]-p.c[2])/((p.bb[5]-p.bb[2])/2||1);if(t.t==='tenue')h=22+ru*4;else if(t.t==='stomaco')h=alto>.28?-1000:18+ru*8;else h=alto>-.1?-980:25+ru*50;break}
   case'vescica':h=d<3?40:h;break;case'rene':h=con?(d<9?200:120):h;break;
   case'cuore':break;case'fegato':h+=ru*3;break}
  H[i]=h}}
 // volume parziale: sfocatura 1-2-1
 const T=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=1;x<N-1;x++){const i=y*N+x;T[i]=(H[i-1]+2*H[i]+H[i+1])/4}for(let y=1;y<N-1;y++)for(let x=0;x<N;x++){const i=y*N+x;H[i]=(T[i-N]+2*T[i]+T[i+N])/4+RU[(i*13+(z.val*1e4|0)*977)&65535]*4}
 z.cav=cav;z.H=H;return z}
export function pellicola(z,img,L,W,evid){const a=img.data,H=z.H,lo=L-W/2,k=255/W;for(let i=0,j=0;i<N*N;i++,j+=4){let v=(H[i]-lo)*k;v=v<0?0:v>255?255:v;a[j]=a[j+1]=a[j+2]=v;a[j+3]=z.id[i]?255:0}
 if(evid)for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;if(!evid.has(z.id[i]-1))continue;const j=i*4,bo=z.id[i-1]!==z.id[i]||z.id[i+1]!==z.id[i]||z.id[i-N]!==z.id[i]||z.id[i+N]!==z.id[i];if(bo){a[j]=255;a[j+1]=190;a[j+2]=40}else{a[j]=Math.min(255,a[j]*.8+52);a[j+1]=Math.min(255,a[j+1]*.8+34);a[j+2]*=.75}}return img}
