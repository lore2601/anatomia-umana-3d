// Gerarchia anatomica scritta a mano: «origine: rami». Per le vene «sbocco: affluenti». @ = Left/Right secondo il lato.
const ART=`Ascending aorta: Aortic arch|Left coronary artery|Right coronary artery
Left coronary artery: Anterior interventricular artery|Circumflex artery of heart
Anterior interventricular artery: Septal branches of anterior interventricular artery
Aortic arch: Brachiocephalic trunk|Left common carotid artery|Left subclavian artery|Thoracic aorta
Brachiocephalic trunk: Right common carotid artery|Right subclavian artery
@ common carotid artery: External carotid artery|Internal carotid artery
External carotid artery: Facial artery|Lingual artery|Superior thyroid artery|Occipital artery|Posterior auricular artery|Ascending pharyngeal artery|Maxillary artery|Superficial temporal artery
Facial artery: Submental artery|Inferior labial artery|Superior labial artery|Angular artery
Superficial temporal artery: Transverse facial artery
Maxillary artery: Middle meningeal artery|Inferior alveolar artery|Anterior deep temporal artery|Posterior deep temporal artery|Buccal artery|Posterior superior alveolar artery|Infra-orbital artery|Descending palatine artery|Artery of pterygoid canal|Sphenopalatine artery|Posterior lateral nasal branches of sphenopalatine artery.|Posterior septal branches of sphenopalatine artery
Descending palatine artery: Greater palatine artery
Internal carotid artery: Ophthalmic artery|Posterior communicating artery|Anterior cerebral artery|Middle cerebral artery (M1-segment)
Ophthalmic artery: Central retinal artery|Lacrimal artery|Long posterior ciliary arteries|Short posterior ciliary arteries|Supra-orbital artery|Supratrochlear artery|Anterior ethmoidal artery|Posterior ethmoidal artery
Anterior ethmoidal artery: Anterior septal branches of anterior ethmoidal artery
Posterior ethmoidal artery: Septal branches of posterior ethmoidal artery
Anterior cerebral artery: Anterior communicating artery|Pericallosal artery|Callosomarginal artery|Orbitofrontal branches of anterior cerebral artery
Callosomarginal artery: Frontal branches of callosomarginal artery
Middle cerebral artery (M1-segment): Proximal lateral striate branches|Distal lateral striate branches|Insular branches of middle cerebral artery (M2)|Insular branches of middle cerebral artery (M2-segment)
Insular branches of middle cerebral artery (M2): Middle cerebral artery (M3 segment)|Middle cerebral artery (M3-segment)
Middle cerebral artery (M3-segment): Lateral frontobasal artery|Prefrontal artery|Artery of precentral sulcus|Artery of central sulcus|Parietal branches of middle cerebral artery|Posterior parietal artery|Temporal branches of middle cerebral artery
@ subclavian artery: Vertebral artery|Internal thoracic artery|Thyrocervical trunk|Costocervical trunk|Axillary artery
Vertebral artery: Basilar artery|Posterior inferior cerebellar artery|Anterior spinal artery
Basilar artery: Anterior inferior cerebellar artery|Superior cerebellar artery|Posterior cerebral artery|Lateral pontine branches of basilar artery|Medial pontine branches of basilar artery
Posterior cerebral artery: Lateral occipital artery|Medial occipital artery
Medial occipital artery: Parieto-occipital artery
Internal thoracic artery: Musculophrenic artery|Superior epigastric artery
Thyrocervical trunk: Inferior thyroid artery|Suprascapular artery|Transverse cervical artery
Costocervical trunk: Deep cervical artery|Supreme intercostal artery
Axillary artery: Thoraco-acromial artery|Lateral thoracic artery|Subscapular artery|Anterior circumflex humeral artery|Posterior circumflex humeral artery|Brachial artery
Thoraco-acromial artery: Pectoral branches of thoraco-acromial artery
Subscapular artery: Circumflex scapular artery|Thoracodorsal artery
Brachial artery: Deep brachial artery|Superior ulnar collateral artery|Inferior ulnar collateral artery|Radial artery|Ulnar artery
Deep brachial artery: Radial collateral artery|Middle collateral artery
Ulnar artery: (Ulnar recurrent artery)|Common interosseous artery|Superficial palmar arch
Common interosseous artery: Anterior interosseous artery|Posterior interosseous artery
Posterior interosseous artery: Recurrent interosseous artery
Radial artery: Radial recurrent artery|Deep palmar arch|Dorsal metacarpal arteries
Dorsal metacarpal arteries: Dorsal digital arteries of hand
Deep palmar arch: Palmar metacarpal arteries
Superficial palmar arch: Common palmar digital arteries
Common palmar digital arteries: Proper palmar digital arteries
Thoracic aorta: Posterior intercostal arteries|Subcostal artery|Superior phrenic arteries|Abdominal aorta
Abdominal aorta: Inferior phrenic artery|Coeliac trunk|Superior mesenteric artery|Left renal artery|Right renal artery|Left testicular artery|Right testicular artery|Lumbar arteries|Inferior mesenteric artery|Median sacral artery|Common iliac artery|Middle suprarenal artery
Inferior phrenic artery: Superior suprarenal artery|Superior suprarenal arteries
@ renal artery: Intrarenal arteries of left kidney|Intrarenal arteries of right kidney|Inferior suprarenal artery
Coeliac trunk: Left gastric artery|Common hepatic artery|Splenic artery
Splenic artery: Left gastro-omental artery
Common hepatic artery: Proper hepatic artery|Gastroduodenal artery|Right gastric artery
Gastroduodenal artery: Right gastro-omental artery|Posterior superior pancreaticoduodenal artery|Anterior superior pancreaticoduodenal artery
Superior mesenteric artery: Inferior pancreaticoduodenal artery|Middle colic artery|Right colic artery|Ileocolic artery|Jejunal arteries|Ileal arteries
Inferior pancreaticoduodenal artery: Anterior inferior pancreaticoduodenal artery|Posterior inferior pancreaticoduodenal artery
Ileocolic artery: Appendicular artery
Middle colic artery: Marginal artery
Inferior mesenteric artery: Left colic artery|Sigmoid arteries|Superior anorectal artery
Common iliac artery: External iliac artery|Internal iliac artery
Internal iliac artery: Anterior division of internal iliac artery|Posterior division of internal iliac artery
Posterior division of internal iliac artery: Iliolumbar artery|Lateral sacral arteries|Superior gluteal artery
Anterior division of internal iliac artery: Obturator artery|Inferior gluteal artery|Internal pudendal artery|Umbilical artery|Superior vesical artery|Inferior vesical artery|Middle anorectal artery
Internal pudendal artery: Dorsal artery of penis|Deep artery of penis
External iliac artery: Inferior epigastric artery|Deep circumflex iliac artery|Femoral artery
Femoral artery: Superficial epigastric artery|Superficial circumflex iliac artery|Superficial external pudendal artery|Deep external pudendal artery|Deep femoral artery|Popliteal artery|Descending genicular artery
Deep femoral artery: Lateral circumflex femoral artery|Medial circumflex femoral artery|Perforating femoral arteries
Popliteal artery: Superior lateral genicular artery|Superior medial genicular artery|Middle genicular artery|Inferior lateral genicular artery|Inferior medial genicular artery|Anterior tibial artery|Posterior tibial artery
Anterior tibial artery: Dorsalis pedis artery
Posterior tibial artery: Fibular artery|Calcaneal branches of posterior tibial artery|Medial plantar artery|Lateral plantar artery
Fibular artery: Calcaneal branches of fibular artery
Dorsalis pedis artery: Lateral tarsal artery|Arcuate artery|Deep plantar artery
Arcuate artery: Dorsal metatarsal arteries
Dorsal metatarsal arteries: Dorsal digital arteries of foot
Lateral plantar artery: Plantar arch
Plantar arch: Plantar metatarsal arteries
Plantar metatarsal arteries: Common plantar digital arteries|Perforating branches of plantar metatarsal arteries
Common plantar digital arteries: Proper plantar digital arteries
Transverse cervical artery: (Deep branch of transverse cervical artery)|(Superficial branch of transverse cervical artery)
Middle meningeal artery: Accessory branch of middle meningeal artery
@ renal artery: Anterior branch of renal artery|Posterior branch of renal artery
Middle cerebral artery (M3-segment): Anterior temporal branch|Branch to angular gyrus|Postcentral arterial branch|Posterior temporal branch|Temporo-occipital branch
Left colic artery: Ascending branch of left colic artery|Descending branch of left colic artery
Ileocolic artery: Colic branch of ileocolic artery|Ileal branch of ileocolic artery
Lateral circumflex femoral artery: Descending branch of lateral circumflex femoral artery
Ulnar artery: Dorsal carpal branch of ulnar artery
Radial artery: Palmar carpal branch of radial artery|Dorsal carpal anastomosis
Supreme intercostal artery: First posterior intercostal artery|Second posterior intercostal artery
Superficial temporal artery: Frontal branch of superficial temporal artery
Iliolumbar artery: Iliacus branch of iliolumbar artery|Lumbar branch of iliolumbar artery|Spinal branch of iliolumbar artery
Inferior alveolar artery: Mental branch of inferior alveolar artery|Mylohyoid branch of inferior alveolar artery
Popliteal artery: Patellar anastomosis
Right coronary artery: Right inferolateral branch of right coronary artery
Medial plantar artery: Superficial branch of medial plantar artery`;
const PA=`Pulmonary trunk: Left pulmonary artery|Right pulmonary artery
Left pulmonary artery: ~artery of left lung
Right pulmonary artery: Superior lobar artery of right lung|Middle lobar artery of right lung|Inferior lobar artery of right lung
Superior lobar artery of right lung: Apical segmental artery of right lung|Anterior segmental artery of right lung|Posterior segmental artery of right lung
Middle lobar artery of right lung: Lateral segmental artery of right lung|Medial segmental artery of right lung
Inferior lobar artery of right lung: ~artery of right lung`;
const VEN=`Superior vena cava: Left brachiocephalic vein|Right brachiocephalic vein|Azygos vein
@ brachiocephalic vein: Internal jugular vein|Left subclavian vein|Right subclavian vein|Vertebral vein|Internal thoracic veins|Inferior thyroid vein|Inferior thyroid veins|Left superior intercostal vein
@ subclavian vein: External jugular vein|Axillary vein
Internal thoracic veins: Musculophrenic veins|Superior epigastric veins
Internal jugular vein: Sigmoid sinus|Common facial vein|Lingual vein|Superior thyroid vein|Middle thyroid vein|Inferior petrosal sinus
Common facial vein: Facial vein
Facial vein: Angular vein|Inferior labial veins|Superior labial vein|Submental vein
Sigmoid sinus: Transverse sinus|Superior petrosal sinus
Transverse sinus: Superior sagittal sinus|Straight sinus|Occipital sinus
Straight sinus: Inferior sagittal sinus|Great cerebral vein
Inferior petrosal sinus: Cavernous sinus|Basilar venous plexus
Cavernous sinus: Anterior intercavernous sinus|Posterior intercavernous sinus|Superior ophthalmic vein|Inferior ophthalmic vein|Sphenoparietal sinus
External jugular vein: Retromandibular vein|Posterior auricular vein|Anterior jugular vein|Occipital vein
Retromandibular vein: Maxillary veins|Superficial temporal veins|Superficial temporal vein
Axillary vein: Brachial veins|Basilic vein|Cephalic vein|Subscapular vein|Lateral thoracic vein|Anterior circumflex humeral vein|Posterior circumflex humeral vein|Circumflex scapular vein|Thoraco-epigastric vein
Brachial veins: Radial veins|Ulnar veins
Ulnar veins: Superficial venous palmar arch
Radial veins: Deep venous palmar arch
Superficial venous palmar arch: Palmar digital veins
Deep venous palmar arch: Palmar metacarpal veins
Basilic vein: Median cubital vein|Median antebrachial vein|Dorsal venous network of hand
Dorsal venous network of hand: Dorsal metacarpal veins|Dorsal digital veins of hand
Azygos vein: Hemi-azygos vein|Accessory hemi-azygos vein|Right superior intercostal vein|Posterior intercostal veins|Right ascending lumbar vein|Right subcostal vein
Hemi-azygos vein: Left ascending lumbar vein|Left subcostal vein
Inferior vena cava (thoracic part): Inferior vena cava (abdominal part)
Inferior vena cava (abdominal part): Hepatic veins|Left renal vein|Right renal vein|Right testicular vein|Right suprarenal vein|Lumbar veins|Common iliac vein|Inferior phrenic veins
@ renal vein: Intrarenal veins of left kidney|Intrarenal veins of right kidney|Left testicular vein|Left suprarenal vein
Common iliac vein: External iliac vein|Internal iliac vein|Iliolumbar vein|Median sacral vein
Internal iliac vein: Superior gluteal veins|Inferior gluteal veins|Internal pudendal vein|Obturator vein|Obturator veins|Lateral sacral veins
Internal pudendal vein: Deep dorsal vein of penis
External iliac vein: Femoral vein|Inferior epigastric vein|Deep circumflex iliac vein
Femoral vein: Deep femoral vein|Great saphenous vein|Popliteal vein
Deep femoral vein: Lateral circumflex femoral veins|Medial circumflex femoral veins|Perforating veins
Great saphenous vein: External pudendal veins|Superficial epigastric vein|Superficial circumflex iliac vein|Dorsal venous arch of foot
Popliteal vein: Small saphenous vein|Genicular veins|Anterior tibial veins|Posterior tibial veins
Posterior tibial veins: Fibular veins|Medial plantar veins|Lateral plantar veins
Lateral plantar veins: Plantar venous arch
Plantar venous arch: Plantar metatarsal veins
Plantar metatarsal veins: Plantar digital veins
Dorsal venous arch of foot: Dorsal metatarsal veins
Dorsal metatarsal veins: Dorsal digital veins of foot|Intercapitular veins of foot`;
const PO=`Hepatic portal vein: Superior mesenteric vein|Splenic vein|Left gastric vein|Right gastric vein
Splenic vein: Inferior mesenteric vein|Left gastro-omental vein
Superior mesenteric vein: Middle colic vein|Right colic vein|Right gastro-omental vein|Ileocolic vein
Inferior mesenteric vein: Left colic vein|Sigmoid veins|Superior rectal vein`;
const NER=`White matter of spinal cord: Cauda equina|Roots of brachial plexus|Intercostal nerves|Phrenic nerve
Roots of brachial plexus: Superior trunk of brachial plexus|Middle trunk of brachial plexus|Inferior trunk of brachial plexus|Long thoracic nerve|Dorsal scapular nerve
Superior trunk of brachial plexus: Anterior division of superior trunk of brachial plexus|Posterior division of superior trunk of brachial plexus|Suprascapular nerve|Subclavian nerve
Middle trunk of brachial plexus: Anterior division of middle trunk of brachial plexus|Posterior division of middle trunk of brachial plexus
Inferior trunk of brachial plexus: Anterior division of inferior trunk of brachial plexus|Posterior division of inferior trunk of brachial plexus
Posterior division of superior trunk of brachial plexus: Posterior cord of brachial plexus
Anterior division of superior trunk of brachial plexus: Musculocutaneous nerve|Median nerve|Lateral pectoral nerve
Anterior division of inferior trunk of brachial plexus: Ulnar nerve|Medial antebrachial cutaneous nerve|Medial brachial cutaneous nerve|Medial pectoral nerve
Posterior cord of brachial plexus: Radial nerve|Axillary nerve|Thoracodorsal nerve|Superior subscapular nerve|Inferior subscapular nerve
Musculocutaneous nerve: Lateral antebrachial cutaneous nerve
Median nerve: Anterior interosseous nerve of forearm|Palmar branch of median nerve|Muscular branches of median nerve|Common palmar digital branches of median nerve
Common palmar digital branches of median nerve: Proper palmar digital branches of median nerve
Ulnar nerve: Dorsal branch of ulnar nerve|Palmar branch of ulnar nerve|Muscular branches of ulnar nerve|Deep branch of ulnar nerve|Superficial branch of ulnar nerve
Dorsal branch of ulnar nerve: Dorsal digital branches of ulnar nerve
Superficial branch of ulnar nerve: Common palmar digital branches of ulnar nerve
Common palmar digital branches of ulnar nerve: Proper palmar digital branches of ulnar nerve
Medial antebrachial cutaneous nerve: Anterior branch of medial antebrachial cutaneous nerve|Posterior branch of medial antebrachial cutaneous nerve
Radial nerve: Posterior antebrachial cutaneous nerve|Inferior lateral brachial cutaneous nerve|Muscular branches of radial nerve|Deep branch of radial nerve|Superficial branch of radial nerve
Deep branch of radial nerve: Posterior interosseous nerve of forearm
Superficial branch of radial nerve: Dorsal digital branches of radial nerve
Axillary nerve: Muscular branches of axillary nerve|Superior lateral brachial cutaneous nerve
Cauda equina: Femoral nerve|Obturator nerve|Sciatic nerve|Superior gluteal nerve|Inferior gluteal nerve|Pudendal nerve|Posterior femoral cutaneous nerve|Lateral femoral cutaneous nerve|Genitofemoral nerve|Iliohypogastric nerve|Ilio-inguinal nerve|Nerve to quadratus femoris muscle|Nerve to piriformis muscle|Nerve to obturator internus muscle
Genitofemoral nerve: Femoral branch of genitofemoral nerve|Genital branch of genitofemoral nerve
Femoral nerve: Anterior cutaneous branches of femoral nerve|Saphenous nerve|Muscular branches of femoral nerve
Saphenous nerve: Infrapatellar branch of saphenous nerve|Medial crural cutaneous branches of saphenous nerve
Obturator nerve: Anterior branch of obturator nerve|Posterior branch of obturator nerve
Sciatic nerve: Tibial nerve|Common fibular nerve
Tibial nerve: Medial sural cutaneous nerve|Medial plantar nerve|Lateral plantar nerve
Medial sural cutaneous nerve: Sural nerve
Medial plantar nerve: Common plantar digital branches of medial plantar nerve
Common plantar digital branches of medial plantar nerve: Proper plantar digital branches of medial plantar nerve
Lateral plantar nerve: Common plantar digital branches of lateral plantar nerve
Common plantar digital branches of lateral plantar nerve: Proper plantar digital branches of lateral plantar nerve
Common fibular nerve: Deep fibular nerve|Superficial fibular nerve|Sural communicating branch of common fibular nerve
Deep fibular nerve: Muscular branches of deep fibular nerve|Dorsal digital branches of deep fibular nerve
Superficial fibular nerve: Medial dorsal cutaneous nerve of foot|Intermediate dorsal cutaneous nerve of foot
Intermediate dorsal cutaneous nerve of foot: Dorsal digital branches of superficial fibular nerve`;
const leggi=t=>{const m={},j=[];for(const r of t.split('\n')){const i=r.indexOf(': ');const g=r.slice(0,i);for(const f of r.slice(i+2).split('|'))if(f[0]==='~')j.push([f.slice(1),g]);else m[f]??=g}return{m,j}};
export const G={art:leggi(ART),pa:leggi(PA),ven:leggi(VEN),po:leggi(PO),ner:leggi(NER),pv:{m:{},j:[]}};
export function madre(albero,k,lato){const g=G[albero];if(!g)return null;let v=g.m[k]||g.j.find(([s,p])=>k.endsWith(s)&&k!==p)?.[1];if(!v)return null;if(v[0]==='@'){const l=/\bleft\b/i.test(k)?1:/\bright\b/i.test(k)?2:lato;v=(l===2?'Right':'Left')+v.slice(1)}return v}
