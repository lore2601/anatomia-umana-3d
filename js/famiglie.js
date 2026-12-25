// Famiglie della barra in basso e della pagina iniziale.
// Per aggiungere una voce basta il suo id qui; per una famiglia nuova, un altro oggetto. Le voci dimenticate finiscono da sole nella famiglia con `resto`.
export const FAMIGLIE=[
{id:'funziona',t:'Come funziona',sub:'Come lavora il corpo, passo per passo',resto:'processi',gruppi:[['Cuore e respiro',['ciclo-cardiaco','respirazione','sforzo']],['Movimento e sensi',['impulso-nervoso','contrazione','vista','udito']],['Digestione, reni e difese',['digestione','glicemia','filtrazione-renale','linfa']],['Riproduzione',['ciclo-ovarico','spermatozoi']]]},
{id:'ese',t:'E se…?',sub:'Che cosa succede quando qualcosa si guasta',gruppi:[['Cuore e arterie',['e-se','pressione-alta','fibrillazione','valvola-aortica']],['Polmoni',['asma','polmonite','embolia']],['Cervello e nervi',['ictus','lesioni']],['Stomaco, reni e zucchero',['reflusso','calcoli','diabete']]]},
{id:'esplora',t:'Esplora',sub:'Altri modi di guardare dentro il corpo',resto:'laboratori',gruppi:[['',['cervello','tac','radiografia','ago']]]}].map(f=>({...f,voci:f.gruppi.flatMap(g=>g[1])}));
const NOMI={'e-se':'Un’arteria del cuore si restringe',lesioni:'Un nervo si interrompe'};
export function famiglie(LAB,PROCESSI){const L=new Map(LAB.map(l=>[l.id,{id:l.id,t:NOMI[l.id]||l.t,lab:true}])),P=new Map(PROCESSI.map(p=>[p.id,{id:p.id,t:NOMI[p.id]||p.t,sub:p.sub}])),usate=new Set(FAMIGLIE.flatMap(f=>f.voci));
 return FAMIGLIE.map(f=>({...f,voci:[...f.voci,...(f.resto==='processi'?P:f.resto==='laboratori'?L:new Map()).keys()].filter((id,i,a)=>a.indexOf(id)===i&&(f.voci.includes(id)||!usate.has(id))).map(id=>L.get(id)||P.get(id)).filter(Boolean)}))}
export const dato=v=>v.lab?`data-lab="${v.id}"`:`data-p="${v.id}"`;
// menu: si apre sopra la pagina, senza spostarla, e si chiude appena si sceglie
export function barra(F){const nav=document.querySelector('nav'),fam=document.querySelector('#fam'),proc=document.querySelector('#proc');let ap=null;const bot=id=>fam.querySelector(`[data-fam=${id}]`);
 fam.innerHTML=F.map(f=>`<button data-fam="${f.id}" aria-expanded="false" aria-controls="g-${f.id}" title="${f.sub}"><span>${f.t}</span><small></small><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 13l6-6 6 6"/></svg></button>`).join('');
 const voce=v=>`<button ${dato(v)} aria-pressed="false"${v.sub?` title="${v.sub.replace(/"/g,'&quot;')}"`:''}>${v.t}</button>`;
 proc.innerHTML=F.map(f=>{const V=new Map(f.voci.map(v=>[v.id,v])),G=f.gruppi.map(([t,ids])=>[t,ids.filter(i=>V.has(i)).map(i=>{const v=V.get(i);V.delete(i);return v})]);if(V.size)G.push([G.length>1?'Altro':'',[...V.values()]]);return`<div class="gruppo${G.length>1?'':' solo'}" id="g-${f.id}" role="group" aria-label="${f.t}" hidden>${G.filter(g=>g[1].length).map(([t,v],i)=>`<div role="group"${t?` aria-labelledby="g-${f.id}-${i}"`:''}>${t?`<h3 id="g-${f.id}-${i}">${t}</h3>`:''}${v.map(voce).join('')}</div>`).join('')}</div>`}).join('');
 const posto=()=>{const n=nav.getBoundingClientRect();proc.style.left='0px';proc.style.left=Math.max(8,Math.min(bot(ap).getBoundingClientRect().left-n.left,n.width-proc.offsetWidth-8))+'px'},apri=id=>{ap=id;proc.hidden=!id;for(const f of F){document.querySelector('#g-'+f.id).hidden=f.id!==id;bot(f.id).setAttribute('aria-expanded',f.id===id)}if(!id)return;
  // allineato al pulsante, ma sempre dentro lo schermo
  posto();proc.scrollTop=0;proc.querySelector('.gruppo:not([hidden]) [aria-pressed=true]')?.scrollIntoView({block:'nearest'})};
 fam.onclick=e=>{const b=e.target.closest('button');if(!b)return;apri(ap===b.dataset.fam?null:b.dataset.fam);if(ap&&e.detail===0&&e.isTrusted)proc.querySelector('.gruppo:not([hidden]) button')?.focus()};
 proc.addEventListener('click',e=>{if(e.target.closest('button')){const b=bot(ap);apri(null);b?.focus({preventScroll:true})}});
 document.addEventListener('pointerdown',e=>{if(ap&&!proc.contains(e.target)&&!fam.contains(e.target))apri(null)},true);
 nav.addEventListener('focusout',e=>{if(ap&&e.relatedTarget&&!proc.contains(e.relatedTarget)&&!fam.contains(e.relatedTarget))apri(null)});addEventListener('resize',()=>{if(ap)posto()});
 nav.addEventListener('keydown',e=>{if(!ap)return;if(e.key==='Escape'){const b=bot(ap);apri(null);b.focus();e.stopPropagation();return}
  const B=[...proc.querySelectorAll('.gruppo:not([hidden]) button')],i=B.indexOf(document.activeElement),k={ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();B[i<0?(k>0?0:B.length-1):(i+k+B.length)%B.length].focus()}});
 const segna=()=>{for(const f of F){const v=document.querySelector(`#g-${f.id} [aria-pressed=true]`),b=bot(f.id);b.classList.toggle('qui',!!v);b.querySelector('small').textContent=v?v.textContent:''}};
 new MutationObserver(segna).observe(proc,{subtree:true,attributes:true,attributeFilter:['aria-pressed']})}
