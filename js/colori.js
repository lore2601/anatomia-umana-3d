const hsl=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12;return l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)].map(v=>Math.round(v*255))};
const hex=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));
const caso=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return((h>>>0)%1000)/1000};
const REG=[
 ['ossa',/canine|molar|premolar|incisor/,'#fbf8ef'],['ossa',/cartilage/i,'#a9c6cc'],['ossa',/./,'#e8d9ba'],
 ['articolazioni',/disc |disc$|menisc|labrum|symphysis|cartilage/i,'#9dbfc6'],['articolazioni',/Nucleus/,'#c9dfe0'],['articolazioni',/fat pad/,'#e8cf7a'],['articolazioni',/capsule/,'#cbbfae'],['articolazioni',/./,'#ddd0b4'],
 ['fasce',/bursa/i,'#7fb0c4'],['fasce',/sheath/i,'#9cbccb'],['fasce',/./,'#dcc6b8'],
 ['cuore',/leaflet/,'#f0dccb'],['cuore',/papillary/,'#c4655c'],['cuore',/atrium/,'#b0454a'],['cuore',/./,'#8a2f33'],
 ['linfatico',/thymus/,'#d8a39a'],['linfatico',/Spleen/,'#6d2a3c'],['linfatico',/tonsil/,'#d98d85'],['linfatico',/./,'#5f9850'],
 ['encefalo',/entricle|Aqueduct|Central canal/,'#6fa9cf'],['encefalo',/White matter|callosum|ornix|ommissure|tract|fasciculus/,'#efe6d8'],['encefalo',/semilunar|lobule|Culmen|Declive|Flocc|vermis|onsil of|flocculus|cerebellum|quadrang/,'#c98f6f'],
 ['encefalo',/rontal|Precentral|Orbital|Straight|Olfactory|frontopolar|Paracentral/,'#d8a08f'],['encefalo',/ariet|Postcentral|ngular|upramarginal|Precuneus|Subparietal|Jensen/,'#d9aa9c'],['encefalo',/ccipit|Cuneus|ingual|alcarine|unate/,'#d9aa9c'],['encefalo',/empor|nsula|Lat_Fis/,'#d9aa9c'],['encefalo',/ingul/,'#d9aa9c'],
 ['encefalo',/halamus|Caudate|Putamen|pallidus|Lentiform|ippocampus|mygdaloid|abenula|amillary|geniculate|Septal/,'#b5697d'],['encefalo',/ucleus|uclei|horn|olliculus/,'#c0607a'],['encefalo',/./,'#dcb7a4'],
 ['nervi',/ympathetic/,'#c98a2b'],['nervi',/./,'#e6bb2e'],
 ['sensi',/Cornea|chamber|Vitreous|segment/,'#bfe0ea'],['sensi',/Iris/,'#4f7a63'],['sensi',/Lens|Zonular/,'#dfe9ea'],['sensi',/Retina/,'#cf6a3f'],['sensi',/Choroid/,'#7c2f2f'],['sensi',/Sclera/,'#f4f1ea'],['sensi',/Cochlea|Vestibule/,'#d9c49b'],['sensi',/./,'#d7a79c'],
 ['respiratorio',/lobe/,'#dc9c9a'],['respiratorio',/ronch|Trachea|Epigl/,'#bcd0d0'],['respiratorio',/./,'#d98f87'],
 ['digerente',/liver|Liver/,'#7a3127'],['digerente',/Gallbladder|duct$|Bile/i,'#6f9440'],['digerente',/Pancreas/,'#dcb574'],['digerente',/gland/,'#d9ab7d'],['digerente',/Oesoph|Stomach|phary/,'#cf8474'],['digerente',/colon|Rectum|taenia|appendix|Ileocec/,'#c98b6b'],['digerente',/Jejunum|Ileum|Duod/,'#e0a48f'],['digerente',/./,'#cf7f79'],
 ['urinario',/Kidney/,'#8f3a2f'],['urinario',/./,'#dfc27a'],['endocrino',/./,'#cc8b2f'],['genitale-m',/./,'#cf948a'],['genitale-f',/Mammary/,'#e6b8a0'],['genitale-f',/./,'#c9707a'],['sierose',/dura|Falx|Tent/,'#c7b4ad'],['sierose',/omentum|Meso|Mesen/,'#e3c784'],['sierose',/./,'#c6d3d8'],
 ['cute',/Hair|Eyebrow/,'#4b352a'],['cute',/Lip/,'#bd6f65'],['cute',/./,'#cf9d83']];
export function colore(p){const j=caso(p.k)-.5;
 if(p.liv==='arterie')return p.alb===3?hex('#4a63a8'):hex('#c4182c');if(p.liv==='vene')return p.alb===4?hex('#cf3140'):p.alb===5?hex('#6a55a0'):hex('#35539c');
 if(p.liv==='muscoli'){if(/aponeurosis|Linea alba|ligament|tract|endon|retinaculum|Trochlea|tarsus|arch/i.test(p.k))return hex('#e4d8ca');return hsl((358+j*12)%360,.46+j*.1,.37+(caso(p.k+'x')-.5)*.1)}
 if(p.liv==='cervello'){const k=p.k;if(/entricle|aqueduct|canal/i.test(k))return hex('#6fa9cf');if(/White matter|callosum|ornix|tract|peduncle|commissure|radiation/i.test(k))return hex('#eadfcd');if(/nigra/.test(k))return hex('#4a3a3c');if(/cerebell/i.test(k))return hex('#c9a28f');if(/gyr|cortex|pole|lobul|operc|planum|cuneus|insula|region/i.test(k))return hex('#d9b2a6').map(v=>Math.round(v+j*8));return hex('#b98a80').map(v=>Math.round(v+j*26))}
 for(const[l,r,c]of REG)if(l===p.liv&&r.test(p.k)){const h=hex(c);const d=p.liv==='ossa'?j*10:j*22;return h.map(v=>Math.max(0,Math.min(255,Math.round(v+d))))}
 return[200,180,170]}
