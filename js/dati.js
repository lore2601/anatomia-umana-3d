// Caricamento e decodifica dei dati anatomici
export const ALBERI=['','art','ven','pa','pv','po','ner','aria','uril','urir','gi'];
export let S,SCHEDE,LINEE;
export async function indice(){[S,SCHEDE]=await Promise.all([fetch('dati/strutture.json').then(r=>r.json()),fetch('dati/schede.json').then(r=>r.json())]);
  S.p=S.parti.map((r,i)=>({id:i,k:S.chiavi[r[0]],lato:r[1],liv:S.livelli[r[2]],prof:r[3]%10,sesso:r[3]/10|0,alb:r[4],nv:r[5],ni:r[6],bb:r.slice(7,13).map(v=>v/1e4)}));
  for(const p of S.p){p.c=[0,1,2].map(k=>(p.bb[k]+p.bb[k+3])/2);p.r=Math.hypot(p.bb[3]-p.bb[0],p.bb[4]-p.bb[1],p.bb[5]-p.bb[2])/2;p.s=SCHEDE[p.k]||{it:p.k,d:''}}
  let i=0;for(const f of S.file){f.da=i;i+=f.n}return S}
export async function linee(){return LINEE??=await fetch('dati/linee.json').then(r=>r.json())}
export async function gruppo(f,progresso){
  const r=await fetch('dati/'+f.f+'.json');let testo;
  if(r.body){const rd=r.body.getReader(),dec=new TextDecoder();let n=0;const a=[];for(;;){const{done,value}=await rd.read();if(done)break;n+=value.length;a.push(dec.decode(value,{stream:true}));progresso?.(n)}testo=a.join('')}else testo=await r.text();
  const o=JSON.parse(testo),bin=atob(o.b64),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);
  const b=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const{nv,ni}=o,pos=new Uint16Array(nv*4),flu=new Uint16Array(nv),id=new Uint16Array(nv),idx=new Uint32Array(ni);
  for(let k=0;k<4;k++){const lo=k*2*nv,hi=lo+nv;let p=0;for(let i=0;i<nv;i++){const z=b[lo+i]|b[hi+i]<<8;p=(p+((z>>>1)^-(z&1)))&65535;if(k<3)pos[i*4+k]=p;else flu[i]=p}}
  let q=8*nv,ii=0,v0=0;const nor=new Float32Array(nv*3);
  for(let s=f.da;s<f.da+f.n;s++){const p=S.p[s];let hi=0;p.g=f.f;p.i0=ii;
    for(let e=ii+p.ni;ii<e;ii++){let v=0,sh=0,c;do{c=b[q++];v|=(c&127)<<sh;sh+=7}while(c&128);if(v===0){idx[ii]=v0+hi;hi++}else idx[ii]=v0+hi-v}
    id.fill(s,v0,v0+p.nv);p.v0=v0;v0+=p.nv}
  for(let i=0;i<ni;i+=3){const a=idx[i]*4,c=idx[i+1]*4,d=idx[i+2]*4,ux=pos[c]-pos[a],uy=pos[c+1]-pos[a+1],uz=pos[c+2]-pos[a+2],wx=pos[d]-pos[a],wy=pos[d+1]-pos[a+1],wz=pos[d+2]-pos[a+2],x=uy*wz-uz*wy,y=uz*wx-ux*wz,z=ux*wy-uy*wx;for(const j of[a,c,d]){const m=j/4*3;nor[m]+=x;nor[m+1]+=y;nor[m+2]+=z}}
  const n8=new Int8Array(nv*4);for(let i=0;i<nv;i++){const x=nor[i*3],y=nor[i*3+1],z=nor[i*3+2],l=127/(Math.hypot(x,y,z)||1);n8[i*4]=x*l;n8[i*4+1]=y*l;n8[i*4+2]=z*l}
  // asse principale di ogni struttura (direzione delle fibre)
  for(let s=f.da;s<f.da+f.n;s++){const p=S.p[s];let m=[0,0,0],C=[0,0,0,0,0,0];const st=Math.max(1,p.nv>>8);let n=0;for(let i=p.v0;i<p.v0+p.nv;i+=st){for(let k=0;k<3;k++)m[k]+=pos[i*4+k];n++}m=m.map(v=>v/n);
    for(let i=p.v0;i<p.v0+p.nv;i+=st){const x=pos[i*4]-m[0],y=pos[i*4+1]-m[1],z=pos[i*4+2]-m[2];C[0]+=x*x;C[1]+=x*y;C[2]+=x*z;C[3]+=y*y;C[4]+=y*z;C[5]+=z*z}
    let v=[.3,1,.2];for(let t=0;t<12;t++){const w=[C[0]*v[0]+C[1]*v[1]+C[2]*v[2],C[1]*v[0]+C[3]*v[1]+C[4]*v[2],C[2]*v[0]+C[4]*v[1]+C[5]*v[2]],l=Math.hypot(...w)||1;v=w.map(a=>a/l)}p.asse=v}
  return{pos,flu,id,idx,n8}}
