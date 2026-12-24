// Caricamento e decodifica dei dati anatomici
export const ALBERI=['','art','ven','pa','pv','po','ner','aria','uril','urir','gi'];
export let S,SCHEDE,SEX=1;let LIN,LIN2,CA;
// ---- corpo femminile: le parti senza modello proprio seguono una griglia di spostamenti (passo 1 cm) ricavata dalle ossa
export const vivo=p=>!p.sesso||p.sesso===SEX;export const corpo=s=>{SEX=s};
const apri=async b=>{const t=atob(b),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())};
let cP;export const campo=()=>cP??=(async()=>{const r=await fetch('dati/campo.json?v=53f1a7fa');if(!r.ok)throw Error('campo');const j=await r.json(),b=await apri(j.b64),n=j.n[0]*j.n[1]*j.n[2],q=Math.ceil(n/8);const D=[0,1,2,3,4,5].map(k=>{const a=new Float32Array(n);let p=0;for(let i=0;i<n;i++)if(b[i>>3]>>(i&7)&1){const z=b[q+k*2*n+i]|b[q+(k*2+1)*n+i]<<8;p=(p+((z>>>1)^-(z&1)))<<16>>16;a[i]=p*j.u}return a});CA={o:j.o,n:j.n,c:j.c,D}})().catch(e=>{cP=null;throw e});
function sposta(x,y,z,o,br){const{o:O,n:[nx,ny,nz],c,D}=CA;const a=Math.max(0,Math.min(nx-1.001,(x-O[0])/c)),b=Math.max(0,Math.min(ny-1.001,(y-O[1])/c)),d=Math.max(0,Math.min(nz-1.001,(z-O[2])/c)),i=a|0,j=b|0,k=d|0,f=a-i,g=b-j,h=d-k,q=(k*ny+j)*nx+i,A=nx,B=nx*ny;for(let e=0;e<3;e++){const V=D[br?e+3:e];o[e]=((V[q]*(1-f)+V[q+1]*f)*(1-g)+(V[q+A]*(1-f)+V[q+A+1]*f)*g)*(1-h)+((V[q+B]*(1-f)+V[q+B+1]*f)*(1-g)+(V[q+B+A]*(1-f)+V[q+B+A+1]*f)*g)*h}}
// punto scritto nelle coordinate dell'uomo -> stesso punto nel corpo mostrato
export const posa=(p,s=SEX,br=Math.abs(p[0])>.18&&p[1]>.6&&p[1]<1.4)=>{if(s!==2||!CA)return p;const o=[0,0,0];sposta(p[0],p[1],p[2],o,br);return[p[0]+o[0],p[1]+o[1],p[2]+o[2],...p.slice(3)]};
function normali(pos,idx,nv){const nor=new Float32Array(nv*3);for(let i=0;i<idx.length;i+=3){const a=idx[i]*4,c=idx[i+1]*4,d=idx[i+2]*4,ux=pos[c]-pos[a],uy=pos[c+1]-pos[a+1],uz=pos[c+2]-pos[a+2],wx=pos[d]-pos[a],wy=pos[d+1]-pos[a+1],wz=pos[d+2]-pos[a+2],x=uy*wz-uz*wy,y=uz*wx-ux*wz,z=ux*wy-uy*wx;for(const j of[a,c,d]){const m=j/4*3;nor[m]+=x;nor[m+1]+=y;nor[m+2]+=z}}
  const n8=new Int8Array(nv*4);for(let i=0;i<nv;i++){const x=nor[i*3],y=nor[i*3+1],z=nor[i*3+2],l=127/(Math.hypot(x,y,z)||1);n8[i*4]=x*l;n8[i*4+1]=y*l;n8[i*4+2]=z*l}return n8}
const misura=p=>{p.c=[0,1,2].map(k=>(p.bb[k]+p.bb[k+3])/2);p.r=Math.hypot(p.bb[3]-p.bb[0],p.bb[4]-p.bb[1],p.bb[5]-p.bb[2])/2};
// mette a un gruppo già caricato il corpo richiesto; il risultato resta in memoria
export function vesti(f,d,s){d.corpi??={1:{pos:d.pos,n8:d.n8}};let q=d.corpi[s];if(!q){const pos=d.pos.slice(),o=[0,0,0],K=65535/S.qs,U=S.qs/65535,[a,b,c]=S.q0,bb=new Map();for(let i=f.da;i<f.da+f.n;i++){const p=S.p[i];if(p.sesso)continue;const m=[9,9,9,-9,-9,-9];for(let v=p.v0*4;v<(p.v0+p.nv)*4;v+=4){const x=pos[v]*U+a,y=pos[v+1]*U+b,z=pos[v+2]*U+c;sposta(x,y,z,o,p.br);const w=[x+o[0],y+o[1],z+o[2]];for(let k=0;k<3;k++){if(w[k]<m[k])m[k]=w[k];if(w[k]>m[k+3])m[k+3]=w[k];pos[v+k]=Math.max(0,Math.min(65535,Math.round((w[k]-S.q0[k])*K)))}}bb.set(i,m)}q=d.corpi[s]={pos,n8:normali(pos,d.idx,pos.length/4),bb}}
 d.pos=q.pos;d.n8=q.n8;for(let i=f.da;i<f.da+f.n;i++){const p=S.p[i];p.bb=q.bb?.get(i)||p.bb0;misura(p)}}
export async function indice(){[S,SCHEDE]=await Promise.all([fetch('dati/strutture.json?v=53f1a7fa').then(r=>r.json()),fetch('dati/schede.json?v=53f1a7fa').then(r=>r.json())]);
  S.p=S.parti.map((r,i)=>({id:i,k:S.chiavi[r[0]],lato:r[1],liv:S.livelli[r[2]],prof:r[3]%10,sesso:(r[3]/10|0)%10,br:r[3]>=100,alb:r[4],nv:r[5],ni:r[6],bb:r.slice(7,13).map(v=>v/1e4)}));
  const ge=new Map();for(const p of S.p){p.bb0=p.bb;misura(p);p.c0=p.c;if(p.sesso===2){const g=ge.get(p.k+p.lato);if(g){p.c0=g.c0;p.gem=g.id;g.gem=p.id}}else ge.set(p.k+p.lato,p);p.s=SCHEDE[p.k]||{it:p.k,d:''}}
  let i=0;for(const f of S.file){f.da=i;i+=f.n}return S}
export async function linee(){LIN??=await fetch('dati/linee.json?v=53f1a7fa').then(r=>r.json());if(SEX===1)return LIN;await campo();return LIN2??=Object.fromEntries(Object.entries(LIN).map(([k,a])=>[k,a.map(n=>{const q=posa([n[0]/1e4,n[1]/1e4,n[2]/1e4],2,S.p[n[5]]?.br);return[q[0]*1e4,q[1]*1e4,q[2]*1e4,...n.slice(3)]})]))}
export async function gruppo(f,progresso){
  const r=await fetch('dati/'+f.f+'.json?v=53f1a7fa');let testo;
  if(r.body){const rd=r.body.getReader(),dec=new TextDecoder();let n=0;const a=[];for(;;){const{done,value}=await rd.read();if(done)break;n+=value.length;a.push(dec.decode(value,{stream:true}));progresso?.(n)}testo=a.join('')}else testo=await r.text();
  const o=JSON.parse(testo),bin=atob(o.b64),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);
  const b=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const{nv,ni}=o,pos=new Uint16Array(nv*4),flu=new Uint16Array(nv),id=new Uint16Array(nv),idx=new Uint32Array(ni);
  for(let k=0;k<4;k++){const lo=k*2*nv,hi=lo+nv;let p=0;for(let i=0;i<nv;i++){const z=b[lo+i]|b[hi+i]<<8;p=(p+((z>>>1)^-(z&1)))&65535;if(k<3)pos[i*4+k]=p;else flu[i]=p}}
  let q=8*nv,ii=0,v0=0;
  for(let s=f.da;s<f.da+f.n;s++){const p=S.p[s];let hi=0;p.g=f.f;p.i0=ii;
    for(let e=ii+p.ni;ii<e;ii++){let v=0,sh=0,c;do{c=b[q++];v|=(c&127)<<sh;sh+=7}while(c&128);if(v===0){idx[ii]=v0+hi;hi++}else idx[ii]=v0+hi-v}
    id.fill(s,v0,v0+p.nv);p.v0=v0;v0+=p.nv}
  const n8=normali(pos,idx,nv);
  // asse principale di ogni struttura (direzione delle fibre)
  for(let s=f.da;s<f.da+f.n;s++){const p=S.p[s];let m=[0,0,0],C=[0,0,0,0,0,0];const st=Math.max(1,p.nv>>8);let n=0;for(let i=p.v0;i<p.v0+p.nv;i+=st){for(let k=0;k<3;k++)m[k]+=pos[i*4+k];n++}m=m.map(v=>v/n);
    for(let i=p.v0;i<p.v0+p.nv;i+=st){const x=pos[i*4]-m[0],y=pos[i*4+1]-m[1],z=pos[i*4+2]-m[2];C[0]+=x*x;C[1]+=x*y;C[2]+=x*z;C[3]+=y*y;C[4]+=y*z;C[5]+=z*z}
    let v=[.3,1,.2];for(let t=0;t<12;t++){const w=[C[0]*v[0]+C[1]*v[1]+C[2]*v[2],C[1]*v[0]+C[3]*v[1]+C[4]*v[2],C[2]*v[0]+C[4]*v[1]+C[5]*v[2]],l=Math.hypot(...w)||1;v=w.map(a=>a/l)}p.asse=v}
  return{pos,flu,id,idx,n8}}
