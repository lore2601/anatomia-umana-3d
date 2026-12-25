// Motore comune dei casi «E se…?»: cursori, stati pronti, titolo, segni in ordine, numeri, pausa e avvisi.
// Un caso è un oggetto con i suoi dati e le sue animazioni; qui sta tutto quello che si ripete.
import {S} from './dati.js?v=be969559';import {Particelle} from './scena.js?v=be969559';
export const $=s=>document.querySelector(s),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},n1=x=>x.toFixed(1).replace('.',','),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const tra=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(x-a)/(c-a)}return P.at(-1)[1]};
export const scrivi=(s,v)=>{const n=$(s);if(n&&n.textContent!==String(v))n.textContent=v};
export const barra=(id,t,neu)=>`<div class="rg"><span>${t}</span><b id="${id}t"></b><i><em id="${id}"${neu?' class="neu"':''}></em></i></div>`;
export const riempi=(id,q,t)=>{$('#'+id).style.width=cl(q)*100+'%';scrivi('#'+id+'t',t)};
// particelle che scorrono lungo percorsi [x,y,z,raggio]
export class Corrente{
 constructor(sc,vie,n,dim,col){this.vie=vie.map(v=>{let l=0;return v.map((p,i)=>{if(i){const a=v[i-1];l+=Math.hypot(p[0]-a[0],p[1]-a[1],p[2]-a[2])}return[p[0],p[1],p[2],p[3]||.002,l]})}).filter(v=>v.length>2);this.P=new Particelle(sc,n);this.dim=dim;this.col=col;
  this.g=Array.from({length:n},(_,i)=>{const v=this.vie[i%this.vie.length];return{v,L:v.at(-1)[4],l:Math.random()*v.at(-1)[4],o:[0,0,0].map(()=>Math.random()-.5),c:(i*.618034)%1}})}
 punto(g,l){const q=g.v;let a=0,b=q.length-1;while(b-a>1){const m=(a+b)>>1;q[m][4]<=l?a=m:b=m}const A=q[a],B=q[b],t=cl((l-A[4])/(B[4]-A[4]||1));return[0,1,2,3].map(k=>A[k]+(B[k]-A[k])*t)}
 // o: passo(g) metri da percorrere, vede(g,p) dimensione relativa, muovi(p,g) sposta il punto, stringi(g) frazione del raggio, colore(g)
 passo(o){this.g.forEach((g,i)=>{const d=o.passo?o.passo(g):0;g.l+=d;if(g.l>g.L)g.l-=g.L;if(g.l<0)g.l=0;const p=this.punto(g,g.l),r=p[3]*1.1*(o.stringi?o.stringi(g):1);let b=[p[0]+g.o[0]*r,p[1]+g.o[1]*r,p[2]+g.o[2]*r];if(o.muovi)b=o.muovi(b,g);this.P.pos.set(b,i*3);this.P.col.set(o.colore?o.colore(g):this.col,i*3);this.P.siz[i]=this.dim*(o.vede?o.vede(g,b):1)});this.P.disegna()}
 via(){this.P.via()}}
const BASE={sel:null,fermo:false,sch:'',extra:'',vicino:null,avviso:null,passi:[],numeri:[],scelte:[],
 // valori iniziali, ma si tengono se cambia solo il corpo a caso aperto
 inizia(x){this.x=x;this.vic=false;if(!(this.sx&&this.sx!==x.sesso()))for(const c of this.cursori)this[c.c]=c.ini||0;this.sx=x.sesso();this.sel=null;this.fermo=x.fermo();this.uk='';this.tn=new Map();this.pu=[]},
 aperto(){this.x.sc.tick=dt=>this.tick(dt)},
 esci(){const sc=this.x?.sc;if(!sc)return;sc.tick=null;clearTimeout(this.av);for(const p of this.pu||[])p.via();this.pu=[];for(const id of this.tn?.keys()||[])sc.tinta(id,null);if(this.tn?.size){sc.tA.needsUpdate=true}this.tn=new Map();const u=sc.u;u.uCuore.value.set(0,0,0,0);u.uResp.value=0;u.uOnda.value.forEach(o=>o.set(0,.01,0,0));u.uTreno.value.forEach(o=>o.set(0,1));this.pulisci?.()},
 // colora una parte verso c quanto dice k (0 = colore naturale)
 tingi(id,c,k){k=Math.round(cl(k)*50)/50;if((this.tn.get(id)||0)===k)return;this.tn.set(id,k);const o=S.p[id].col;this.x.sc.tinta(id,k?[0,1,2].map(i=>Math.round(o[i]+(c[i]-o[i])*k)):null);this.x.sc.tA.needsUpdate=true;this.x.sc.sporca()},
 clic(id){this.sel=this.sel===id?null:id;this.disegna()},
 pronto(i){const c=this.pronti[i];this.cursori.forEach((q,j)=>this[q.c]=c[j+1]*(q.k||1));this.sel!=null?(this.sel=null,this.disegna()):this.agg()},
 pulsante(d){if(d.caso)this.pronto(+d.caso);else if(d.pausa){this.fermo=!this.fermo;$('#corpo [data-pausa]').textContent=this.fermo?this.vai:'Metti in pausa'}else if(d.vicino){this.vic=!this.vic;$('#corpo [data-vicino]').textContent=this.vicino[this.vic?1:0];this.guarda()}else if(d.scelta){const[o,v]=d.scelta.split(':');this.opzione(o,v)}else if(d.parte){this.sel=null;this.disegna()}},
 opzione(o,v){const c=this.cursori.find(c=>c.o===o);if(!c)return;this[c.c]=v*(c.k||1);this.agg()},
 agg(){const e=$('#sch');if(!e||!e.firstChild)return;const m=this.modello(),Q=this.quadro(m),T=scrivi,ch=this.cursori.map(c=>(+this[c.c]).toFixed(2)).join('/');
  if(ch!==this.uk){this.uk=ch;for(const c of this.cursori){const v=Math.round(this[c.c]/(c.k||1));if(c.voci){document.querySelectorAll(`#corpo [data-scelta^="${c.o}:"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.scelta===c.o+':'+v));continue}T('#'+c.b,c.et(this[c.c],m,this));const i=$(`#corpo [data-o=${c.o}]`);if(i){i.setAttribute('aria-valuetext',(c.voce||c.et)(this[c.c],m,this));if(+i.value!==v)i.value=v}}
   document.querySelectorAll('#corpo [data-caso]').forEach((b,i)=>b.setAttribute('aria-pressed',this.cursori.every((c,j)=>this.pronti[i][j+1]===Math.round(this[c.c]/(c.k||1)))));
   T('#est',Q[1]);T('#esp',Q[2]);$('#estato').dataset.q=Q[0];$('#e112').hidden=!this.allarme(Q[0],m);if(this.q0!==Q[0]){this.q0=Q[0];clearTimeout(this.av);this.av=setTimeout(()=>{$('#avv').textContent=Q[1]},500)}
   this.numeri.forEach((n,i)=>T('#n'+(i+1),n[0](m,this)));
   this.segni(m).forEach((o,i)=>{const l=$('#ep'+i);l.classList.toggle('on',!!o);T(`#ep${i} b`,typeof o==='string'?o:o?'sì':'no')});this.quando?.(m,Q)}
  this.onda?.(m,ch)},
 disegna(){const p=this.sel!=null?S.p[this.sel]:null;this.uk='';this.ue='';
  this.x.scrivi(`<h2>${this.titolo}</h2>${this.cursori.map(c=>c.voci?`<p class="esl">${c.nome}</p><div class="chs" role="group" aria-label="${c.nome}">${c.voci.map((v,i)=>`<button class="ch" data-scelta="${c.o}:${i}">${v}</button>`).join('')}</div>`:`<label class="diss esd">${c.nome} <b id="${c.b}"></b><input type="range" min="${c.min||0}" max="${c.max||100}" step="${c.step||1}" value="${Math.round(this[c.c]/(c.k||1))}" data-o="${c.o}"></label>`).join('')}
  ${this.cursori.some(c=>c.voci)?'<p class="esl">Situazioni pronte</p>':''}<div class="chs">${this.pronti.map((c,i)=>`<button class="ch" data-caso="${i}">${c[0]}</button>`).join('')}</div>${this.vicino?`<button class="link" data-vicino="1">${this.vicino[this.vic?1:0]}</button>`:''}
  ${p?`<div class="mini"><b>${esc(p.s.it)}</b><p>${esc(p.s.d)}</p><button class="link" data-apri-id="${p.id}">Apri la scheda completa</button> <button class="link" data-parte="0">Chiudi</button></div>`:''}
  <div id="sch"><div id="estato"><h3 id="est"></h3><p id="esp"></p></div><p class="avviso" id="e112" hidden>${this.avviso}</p>
  ${this.corpo()}
  <div class="num">${this.numeri.map((n,i)=>`<div><b>${n[1]?`<span id="n${i+1}"></span>${n[1]}`:`<span id="n${i+1}"></span>`}</b>${n[2]}</div>`).join('')}</div>
  <h3>${this.titoloPassi||'Che cosa succede, in ordine'}</h3><ol class="cascata">${this.passi.map((q,i)=>`<li id="ep${i}"><span>${q[0]}</span> <b>no</b></li>`).join('')}</ol><p class="dove">${this.notaPassi}</p></div>
  <button class="big sec" data-pausa="1">${this.fermo?this.vai:'Metti in pausa'}</button>
  ${this.x.univ()?'<h3>Approfondimento</h3>'+this.approf:''}
  <details><summary>Come è calcolato, e che cosa manca</summary>${this.calcolo}</details>
  <p class="avviso">Serve per studiare, non per valutare sintomi. Per dubbi sulla tua salute parla con un medico.</p><button class="link" data-x="inizio">Torna al corpo intero</button>`);this.agg()},
 segni(m){return this.passi.map(p=>p[1](m,this))}};
export const caso=d=>Object.assign(Object.create(BASE),d);
