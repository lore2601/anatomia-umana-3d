// Motore: geometria unita per gruppo, stato di ogni struttura in texture, selezione su GPU, resa 3D e tavola 2D
import * as T from 'three';import {OrbitControls} from 'three/addons/controls/OrbitControls.js';import {S,vesti,vivo,posa,SEX} from './dati.js?v=be96e8a1';import {colore} from './colori.js?v=be96e8a1';
const W=64;
const VERT=`
precision highp float;precision highp int;precision highp sampler2D;
in vec4 position;in vec3 normal;in float flu;in float sid;
uniform mat4 modelViewMatrix,projectionMatrix,modelMatrix;uniform vec3 cameraPosition;
uniform vec3 q0;uniform float qs;uniform sampler2D tA,tB,tC,tD,tE;uniform int uPass;uniform float uEsplo;flat out float vMu;
uniform vec4 uCuore;uniform vec3 cV,cA,cAp;uniform float uResp;uniform vec2 uGomito;uniform float uBr,uAlt;uniform vec3 gP[2],gD[2],gX[2];
uniform vec4 uOnda[11];uniform vec2 uTreno[11];uniform vec3 uDan[14],uDanId;uniform float uDanK;uniform vec4 uSten;uniform vec3 uStenA;out float vDan;
flat out int vId;out vec3 vN,vP,vO;flat out vec4 vA,vB;flat out vec3 vF;out float vG;flat out float vM,vFa;
vec3 ruota(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}
void main(){int id=int(sid+.5);ivec2 t=ivec2(id%${W},id/${W});vId=id;vA=texelFetch(tA,t,0);vB=texelFetch(tB,t,0);vec4 C=texelFetch(tC,t,0),D=texelFetch(tD,t,0),C2=texelFetch(tE,t,0);
 float a=vA.a;vMu=C2.x;bool via=uPass==5?abs(vMu)<.0001:a<.004||(float(id)==uDanId.y&&position.w<.5)||(uPass==0&&a<.996)||(uPass==1&&a>.996)||(uPass==2&&a<.996);
 if(via){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec3 p=q0+position.xyz*qs,n=dot(normal,normal)>1e-6?normalize(normal):vec3(0.);vO=p;vF=D.xyz;vM=C.w;vFa=C2.y;int g=int(D.w+.5);int al=int(vB.b*255.+.5);
 // onda lungo l'albero (sangue, aria, cibo, impulso)
 vG=0.;if(al>0&&flu>0.){vec4 o=uOnda[al];vec2 tr=uTreno[al];float d=flu*tr.y;float x=tr.x>0.?(fract((d-o.x)/tr.x+.5)-.5)*tr.x:d-o.x;float e=exp(-x*x/(o.y*o.y));p+=n*o.z*e;vG=o.w*e;}
 // punto ristretto: la parete si avvicina al centro del vaso
 if(uSten.w>0.&&float(id)==uDanId.y){vec3 r=p-uSten.xyz;float t=dot(r,uStenA);r-=uStenA*t;float w=.8*min(1.,uSten.w)*exp(-t*t/.0000068)*(1.-smoothstep(.0018,.003,length(r)));float s=length(r)*w*2.*t/.0000068;p-=r*w;n=normalize(n-uStenA*s);}
 // zona senza sangue: vicina ai rami a valle del punto ristretto; lì il muscolo si contrae meno
 vDan=0.;float cu=uCuore.x;if(uDanK>0.&&g==1){float m=1.;for(int i=0;i<14;i++)m=min(m,distance(p,uDan[i]));m=uDanK*(1.-smoothstep(.009,.024,m));cu*=1.-m;float k=float(id);if(k==uDanId.x)vDan=m;else if(k==uDanId.y||k==uDanId.z)vDan=m*.55;}
 // cuore: contrazione atriale e ventricolare
 if(uCuore.w>0.&&g==1){float v=smoothstep(-.012,.02,dot(cA-p,normalize(cA-cAp)));vec3 q=p;vec3 ax=normalize(cAp-cV);vec3 r=p-cV;float l=dot(r,ax);vec3 pr=r-ax*l;q=cV+pr*(1.-.17*cu)+ax*(l+ (l<.0? .003:-.004)*cu);vec3 q2=cA+(p-cA)*(1.-.13*uCuore.y)+ax*.0025*cu;p=mix(q2,q,v);}
 // respiro: gabbia toracica e diaframma
 if(uResp>0.){float b=uResp,arm=1.-smoothstep(.15,.2,abs(p.x)),y=p.y+uAlt;float w=smoothstep(1.06,1.2,y)*(1.-smoothstep(1.36,1.46,y))*arm;
  if(g!=4){p.z+=(p.z+.06)*.10*w*b;p.x+=p.x*.06*w*b;p.y+=(p.z+.06)*.09*w*b;}
  if(g==2||g==3||g==1){float k=smoothstep(.92,1.12,y)*(1.-smoothstep(1.2,1.4,y));p.y-=.024*k*b;}}
 // flessione dei gomiti
 for(int i=0;i<2;i++){float an=i==0?uGomito.x:uGomito.y;if(an>.001&&(i==0?p.x:-p.x)>.17+uBr*max(0.,1.17-p.y)&&p.y<gP[i].y+.32){vec3 r=p-gP[i];float l=dot(r,gD[i]);float w=smoothstep(-.03,.03,l);
   if(g==5)p+=n*.011*an*smoothstep(-.24,-.15,l)*(1.-smoothstep(-.1,-.03,l));if(g==6)p-=n*.003*an*smoothstep(-.24,-.12,l)*(1.-smoothstep(-.1,-.03,l));
   r=p-gP[i];p=gP[i]+ruota(r,gX[i],an*w);n=ruota(n,gX[i],an*w);}}
 p+=C.xyz*uEsplo;
 vN=n;vP=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const FRAG=`
precision highp float;precision highp int;
flat in float vMu;flat in int vId;in vec3 vN,vP,vO;flat in vec4 vA,vB;flat in vec3 vF;in float vG;flat in float vM,vFa;
uniform float uNear;uniform int uPass;uniform vec3 cameraPosition,uLuce;uniform vec4 uTaglio;uniform float uMezzo,uOrto,uScuro;uniform vec3 uCen;uniform float uGiro;uniform vec3 uDir,uSel,uOndaC[11];
out vec4 o;
float h(vec3 p){uvec3 q=uvec3(ivec3(floor(p+.5)));uint n=q.x*1597334673u^q.y*3812015801u^q.z*2798796415u;n^=n>>15;n*=2246822519u;n^=n>>13;return float(n&0xffffffu)/16777215.;}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 RM=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6);float nm(vec3 p){vec3 q=RM*p;return ns(q)*.55+ns(RM*q*2.13+7.)*.3+ns(RM*RM*q*4.31+3.)*.15;}
float rid(vec3 p){float a=1.-abs(ns(p)*2.-1.);return a*a;}
float vor(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 q=g+vec3(h(i+g),h(i+g+17.),h(i+g+31.))-f;float d=dot(q,q);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
// rilievo per tessuto, in metri
float ril(vec3 p,int k,float w){float f=1.-smoothstep(.00025,.0012,w),g=1.-smoothstep(.0008,.004,w);
 if(k==1){vec3 q=p-vF*dot(p,vF)*.97;return (ns(q*900.)*.00022*g+ns(q*2600.)*.00007*f);}
 if(k==0)return ns(p*700.)*.00010*g+ns(p*3200.)*.00004*f;
 if(k==2){vec3 q=p-normalize(vec3(.1,1.,.05))*dot(p,normalize(vec3(.1,1.,.05)))*.9;return ns(q*1500.)*.0001*g;}
 if(k==3)return ns(p*260.)*.00035*g+ns(p*1200.)*.00006*f;
 if(k==5)return ns(p*420.)*.00016*g+ns(p*1700.)*.00004*f;
 if(k==6)return ns(p*2300.)*.00004*f+ns(p*500.)*.00005*g;
 if(k==9)return ns(p*300.)*.0003*g;return 0.;}
uniform float uViso;in float vDan;uniform vec4 uSten;uniform vec3 uDanId;
vec3 viso(vec3 c,vec3 p){vec2 q=vec2(abs(p.x-.003),p.y);float t=nm(p*vec3(2600.,700.,900.));
 float e=max(0.,1.-(q.x/.0255)*(q.x/.0255)),d=q.y-1.532;float su=.0062*sqrt(e)*(.82+.18*smoothstep(0.,.006,q.x)),giu=.0078*e;float lb=smoothstep(.0012,-.0004,d>0.?d-su:-d-giu)*step(.001,e);c=mix(c,vec3(.46,.13,.12)*(.85+.3*t),lb*.72);c*=1.-.6*lb*smoothstep(.0011,.0002,abs(d));
 float b=(q.x-.0125)/.034;if(b>0.&&b<1.){float y=1.6205+.0085*sin(b*2.3)-.0015*b,g=.0032*(1.-b*.75)*smoothstep(0.,.12,b);c=mix(c,vec3(.035,.018,.012),smoothstep(g+.0008,g-.0012,abs(q.y-y))*(.55+.45*t));}
 if(uViso>.5){vec2 z=vec2((vO.x>0.?vO.x-.0376:-vO.x-.0353)+.0003,vO.y-1.5577);float u=z.x/.0142;if(abs(u)<1.12){float m=max(0.,1.-u*u),y=z.y+.0009*clamp(u,-1.,1.),su=y-.0056*pow(m,.75),gi=-y-.0044*pow(m,.85);c=mix(c,vec3(.03,.015,.012),smoothstep(.0014,.0004,abs(su-.0004))*step(-.0012,y)*.85);c=mix(c,vec3(.25,.1,.08),smoothstep(.0009,.0002,abs(gi-.0002))*.4);c=mix(c,c*vec3(.8,.62,.6),smoothstep(.008,.0,su)*step(0.,su)*.35);}return c;}
 float o=(q.x-.0145)/.030;if(o>0.&&o<1.){float y=1.5945-.0042*sin(o*3.1416);c=mix(c,vec3(.03,.015,.012),smoothstep(.0013,.0003,abs(q.y-y))*.9);c=mix(c,c*vec3(.86,.68,.66),smoothstep(.012,.0,abs(q.y-y-.006))*.45*sin(o*3.1416));}
 return c;}
vec3 tess(vec3 c,vec3 p,int k,float w){float f=1.-smoothstep(.00025,.0012,w),g=1.-smoothstep(.0008,.004,w);
 if(k==1){vec3 q=p-vF*dot(p,vF)*.97;float a=ns(q*900.),b=ns(q*2600.);c*=mix(1.,.74+.52*a,g);c=mix(c,vec3(.72,.50,.44),smoothstep(.62,.95,b)*.32*f+smoothstep(.7,.95,a)*.14*g);return c*(.86+.28*nm(p*38.));}
 if(k==0){float a=nm(p*55.),b=nm(p*240.);c=mix(c,vec3(.58,.40,.24),smoothstep(.45,.95,a)*.24+smoothstep(.62,.95,b)*.14*g);c*=1.-.35*smoothstep(.74,.92,ns(p*1500.))*f;return c;}
 if(k==3){c*=.82+.36*nm(p*90.);float v=rid(p*150.)*g;return mix(c,c*vec3(1.15,.45,.42),smoothstep(.86,.99,v)*.55);}
 if(k==5){c*=.9+.2*nm(p*120.);float v=rid(p*110.+ns(p*60.)*1.5),u=rid(p*330.);c=mix(c,vec3(.42,.05,.06),smoothstep(.955,.998,v)*.62*g+smoothstep(.965,.998,u)*.34*f);return c;}
 if(k==6){float a=nm(p*22.),b=nm(p*190.);c=mix(c,c*vec3(1.06,.86,.82),smoothstep(.35,.8,a)*.42);c*=.95+.1*b;return c*(1.-.12*smoothstep(.72,.9,ns(p*900.))*f);}
 if(k==9){float v=vor(p*95.);c*=.9+.2*ns(p*60.);return mix(c*vec3(.62,.55,.6),c,smoothstep(.02,.14,v)*g+1.-g);}
 if(k==2)return c*(.88+.24*ns(p*300.*vec3(1.,.15,1.)));
 return c*(.92+.16*ns(p*200.));}
void main(){
 if(dot(vP,uTaglio.xyz)>uTaglio.w)discard;if(uMezzo>.5&&vM>.5&&vO.x<0.)discard;
 if(uPass==5){float t=dot(vP-uCen,uDir);o=vec4((gl_FrontFacing?-t:t)*vMu*uGiro,0.,0.,1.);return;}
 if(uPass==2){o=vec4(float(vId&255)/255.,float(vId>>8)/255.,0.,1.);return;}
 vec3 V=uOrto>.5?-uDir:normalize(cameraPosition-vP);vec3 N=dot(vN,vN)>1e-6?normalize(vN):normalize(cross(dFdx(vP),dFdy(vP)));bool ret=dot(N,V)<0.;if(ret)N=-N;
 if(uPass==3){float l=dot(N,normalize(V+vec3(-.35,.75,.1)));o=vec4(float(vId&255)/255.,float(vId>>8)/255.,clamp(l*.5+.5,0.,1.),1.);return;}
 vec3 c=pow(vA.rgb,vec3(2.2));
 int K=int(vB.a*255./16.+.5);bool cut=!gl_FrontFacing&&uTaglio.w<50.;vec3 L=normalize(uLuce);vec3 r;
 if(uPass==0){float w=length(fwidth(vO));c=tess(c,vO,K,w);if(vDan>.001){float z=smoothstep(.0,.9,vDan+(nm(vO*160.)-.5)*.25*vDan);c=mix(c,vec3(.10,.045,.11)*(.7+.6*nm(vO*120.)),z*.86);}if(uSten.w>.02&&float(vId)==uDanId.y){float z=1.-smoothstep(.0022,.0036,distance(vO,uSten.xyz));c=mix(c,vec3(.86,.62,.12),z*min(1.,uSten.w*2.2));}vec3 pv=vO;if(uViso>.5)pv.y=1.532+(vO.y-1.483)*.874;if(vFa>.5&&pv.z>.06&&pv.y>1.5)c=viso(c,pv);
  if(!cut&&w<.004){float e=max(w*.7,.00012);float h0=ril(vO,K,w);vec3 gr=vec3(ril(vO+vec3(e,0,0),K,w),ril(vO+vec3(0,e,0),K,w),ril(vO+vec3(0,0,e),K,w))-h0;gr/=e;gr-=N*dot(gr,N);N=normalize(N-gr*.8);}
  float ru=K==0?.62:K==1?.42:K==2?.4:K==3?.26:K==4?.24:K==5?.30:K==6?.55:K==7?.08:K==9?.34:.5;float f0=K==0?.035:.045;
  vec3 sss=K==1||K==3||K==4?vec3(.42,.10,.07):K==6?vec3(.40,.16,.10):K==5||K==9?vec3(.36,.15,.12):K==0?vec3(.14,.10,.06):vec3(.12);
  vec3 L2=normalize(-uDir*.2+vec3(L.z,.15,-L.x));vec3 H=normalize(L+V),H2=normalize(L2+V);float nv=max(dot(N,V),.02),nl=dot(N,L);
  float a2=ru*ru;a2*=a2;float nh=max(dot(N,H),0.),d=nh*nh*(a2-1.)+1.,D=a2/(3.1416*d*d);float k=ru*ru*.5;float G=1./((nv*(1.-k)+k)*(max(nl,0.)*(1.-k)+k)*4.);float F=f0+(1.-f0)*pow(1.-max(dot(V,H),0.),5.);
  float nh2=max(dot(N,H2),0.);float s2=pow(nh2,mix(120.,14.,ru))*(1.-ru)*(K==6?.06:.35);
  vec3 dif=smoothstep(-sss,vec3(1.),vec3(nl))*vec3(1.55,1.48,1.38);
  float cielo=.5+.5*N.y;vec3 amb=mix(vec3(.25,.19,.19),vec3(.46,.49,.55),cielo);
  float fr=pow(1.-nv,4.);vec3 R=reflect(-V,N);float box=smoothstep(.25,.85,R.y)*(1.-ru)*(K==6?.1:.32);
  r=c*(dif*.82+amb)+min(D*G*F*max(nl,0.)*2.6,2.2)*vec3(1.,.97,.93)+s2*vec3(.75,.85,1.)+box*(f0*4.+fr)*vec3(.9,.95,1.)+c*fr*.45;
  if(cut){r=c*(.95+.22*nm(vO*900.))*1.25;if(K==5)r*=vec3(1.02,.97,.95);}r*=.72;r=(r*(2.51*r+.03))/(r*(2.43*r+.59)+.14)*1.06;}
 else{c*=.93+.14*ns(vO*420.);float w=max((dot(N,L)+.35)/1.35,0.),cielo=.5+.5*N.y;r=c*(vec3(1.02,.98,.94)*w*1.25+mix(vec3(.30,.24,.25),vec3(.52,.53,.56),cielo)*.75);r*=mix(.62,1.,smoothstep(0.,.45,max(dot(N,V),0.)));if(cut)r=c*1.05;}
 float fr=pow(1.-max(dot(N,V),0.),3.);
 int al=int(vB.b*255.+.5);if(vG>0.)r=mix(r,pow(uOndaC[al],vec3(2.2))*1.5,clamp(vG,0.,1.));
 if(vB.r>.5)r=mix(r*1.25+.03,pow(uSel,vec3(2.2))*1.3,.14+.75*fr);if(vB.g>.5)r=mix(r,vec3(1.),.16);
 r=pow(clamp(r,0.,1.),vec3(1./2.2));
 float a=vA.a;if(uPass==1){float e=pow(1.-max(dot(N,V),0.),2.);a=clamp(a*(.35+1.9*e)+vG*.7,0.,.95);if(vB.r>.5)a=max(a,.75);}
 o=vec4(r,uPass==1?a:(cut&&uPass==0?.9:1.));
#ifdef TAGLIO
 gl_FragDepth=gl_FragCoord.z-(cut?.0028*uNear*gl_FragCoord.w*gl_FragCoord.w:0.);
#endif
}`;
const QV=`precision highp float;in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
// Tavola 2D: campiture piatte, ombre a due toni con tratteggio, contorni d'inchiostro
const QF=`precision highp float;precision highp int;precision highp sampler2D;in vec2 u;uniform sampler2D tI,tA,tB;uniform vec2 px;uniform vec3 carta,ink,uSel;uniform float uT;out vec4 o;
int id(vec2 p){vec4 t=texture(tI,p);return t.a<.5?-1:int(t.r*255.+.5)+int(t.g*255.+.5)*256;}
void main(){vec4 t=texture(tI,u);int c=id(u);float e=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 q=u+vec2(x,y)*px*uT;int k=id(q);if(k!=c)e+=(k<0||c<0)?.2:.15;else if(c>=0&&abs(texture(tI,q).b-t.b)>.22)e+=.05;}
 if(c<0){o=vec4(mix(carta,ink,min(e,1.)),e>0.?min(e,1.):0.);return;}
 ivec2 i=ivec2(c%${W},c/${W});vec3 k=texelFetch(tA,i,0).rgb;vec4 s=texelFetch(tB,i,0);
 k=mix(k,carta,.26);float l=t.b;vec2 f=gl_FragCoord.xy;float hh=fract((f.x+f.y)/(5.*uT))<.32?1.:0.;
 k*=l<.56?.80:l<.74?.92:1.;if(l<.47)k=mix(k,ink,hh*.22);if(l>.93)k=mix(k,vec3(1.),.22);
 if(s.r>.5)k=mix(k,uSel,.4);if(s.g>.5)k=mix(k,vec3(1.),.28);
 o=vec4(mix(k,ink,min(e*.95,.95)),1.);}`;
// occlusione ambientale + ombra a contatto dallo z-buffer
const AF=`precision highp float;precision highp sampler2D;in vec2 u;uniform sampler2D tZ;uniform vec4 pr;uniform vec2 nf,px;uniform vec3 luce;uniform float rag;out vec4 o;
float lz(vec2 p){float z=texture(tZ,p).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
vec3 vp(vec2 p){float z=lz(p);return vec3((p*2.-1.)*pr.xy*z,-z);}
vec2 sn(vec2 p){return(floor(p/px-.25)+.5)*px;}
void main(){vec2 u=sn(u);float z0=texture(tZ,u).r;if(z0>=1.){o=vec4(1.);return;}vec3 P=vp(u);vec3 a=vp(u+vec2(px.x,0.))-P,b=P-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-P,d=P-vp(u-vec2(0.,px.y));vec3 X=abs(a.z)<abs(b.z)?a:b,Y=abs(c.z)<abs(d.z)?c:d;vec3 N=normalize(cross(X,Y));
 float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float ao=0.;
 for(int i=0;i<18;i++){float t=(float(i)+n)/18.;float R=rag*(i%2==0?1.:.28)*sqrt(t);float an=float(i)*2.39996+n*6.2832;vec2 q=u+vec2(cos(an),sin(an))*R/(pr.xy*2.*-P.z);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;q=sn(q);vec3 v=vp(q)-P;float l=length(v);float RR=rag*(i%2==0?1.2:.4);ao+=max(0.,dot(N,v)/(l+1e-6)-.12)*(1.-smoothstep(RR*.6,RR*1.6,l));}
 ao=1.-ao/18.*1.9;
 float sh=0.;for(int i=1;i<=14;i++){vec3 q=P+N*rag*.02+luce*rag*2.2*(float(i)-n)/14.;vec2 s=(q.xy/(-q.z*pr.xy))*.5+.5;if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)break;float dz=-q.z-lz(sn(s));if(dz>rag*.02&&dz<rag*.9){sh=1.-float(i)/18.;break;}}
 o=vec4(clamp(ao,0.,1.),1.-sh,0.,1.);}`;
const CF=`precision highp float;precision highp sampler2D;in vec2 u;uniform sampler2D tK,tZ,tO;uniform vec2 px,nf;uniform float on;out vec4 o;
float lz(float z){return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
void main(){vec4 c=texture(tK,u);float z=texture(tZ,u).r;gl_FragDepth=z;if(c.a<.004){o=vec4(0.);return;}bool ct=abs(c.a-.9)<.012;vec3 k=ct?c.rgb:c.rgb/c.a;if(ct)c.a=1.;
 if(!ct&&on>.5&&z<1.){float d=lz(z);vec2 s=vec2(0.);float w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 q=u+vec2(x,y)*px*2.;float g=max(1.-abs(lz(texture(tZ,q).r)-d)/(d*.012),.0)+.0001;s+=texture(tO,q).rg*g;w+=g;}s/=w;
  vec3 l=pow(k,vec3(2.2));float a=s.x;vec3 m=pow(vec3(a),vec3(1.05,1.55,1.6));l*=mix(vec3(.10,.07,.07),vec3(1.),m);l*=mix(vec3(.56,.47,.48),vec3(1.),s.y);k=pow(l,vec3(1./2.2));}
 o=vec4(k*c.a,c.a);}`;
const RF=`precision highp float;precision highp sampler2D;in vec2 u;uniform sampler2D tR;uniform vec2 px;uniform float esp;out vec4 o;
void main(){float a=0.,w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float g=x==0&&y==0?4.:(x==0||y==0?2.:1.);a+=texture(tR,u+vec2(x,y)*px).r*g;w+=g;}a=max(a/w,0.);float v=1.-exp(-a*esp);v=pow(v,1.25);float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;v+=n*.025;vec2 q=u-.5;v*=1.-dot(q,q)*.25;o=vec4(mix(vec3(.012,.018,.03),vec3(.93,.97,1.),clamp(v,0.,1.)),1.);}`;
const DEN=p=>{if(p.sesso===2&&/^genitale|urinario/.test(p.liv))return 0;if(p.k==='Skin')return 5.2;if(/^Sinus of/.test(p.k))return 0;if(p.liv==='ossa')return/canine|molar|incisor/.test(p.k)?46:/cartilage/i.test(p.k)?1.5:/rib$|Scapula|stern|Manub/.test(p.k)?15:/Femur|Tibia|Humerus|Vertebra|Sacrum|Hip/.test(p.k)?14:/frontal|pariet|occipital|temporal bone/i.test(p.k)?13:19;if(/lobe of (left|right) lung/.test(p.k))return-3.7;if(p.liv==='cuore'&&/ventricle|atrium/.test(p.k))return 13;if(p.k==='Trachea')return-3;if(p.k==='Stomach')return-1;if(p.liv==='muscoli')return .7;if(/liver/i.test(p.k))return .8;return 0};
const CLA=p=>{const k=p.k;switch(p.liv){case'ossa':return/cartilage/i.test(k)?2:0;case'muscoli':return/aponeurosis|Linea alba|ligament|tract|endon|retinaculum|Trochlea|tarsus|arch/i.test(k)?2:1;case'articolazioni':case'fasce':case'sierose':return 2;case'cuore':return/leaflet/.test(k)?2:3;case'arterie':case'vene':return 4;case'encefalo':case'cervello':return/entricle|Aqueduct|canal/.test(k)?4:5;case'nervi':return 2;case'sensi':return/Cornea|chamber|Vitreous|segment|Lens|Iris|Sclera/.test(k)?7:3;case'respiratorio':return/lobe/.test(k)?9:3;case'cute':return/Hair|Eyebrow/.test(k)?10:6;default:return 3}};
export class Scena{
 constructor(cv){this.cv=cv;const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});r.setClearColor(0,0);r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=false;
  this.sc=new T.Scene();this.persp=new T.PerspectiveCamera(26,1,.02,20);this.orto=new T.OrthographicCamera(-1,1,1,-1,.01,20);this.cam=this.persp;this.persp.position.set(.9,1.1,4);
  this.ctl=[this.persp,this.orto].map((c,i)=>{const k=new OrbitControls(c,cv);k.enableDamping=true;k.dampingFactor=.12;k.minDistance=.008;k.maxDistance=7;k.minZoom=.5;k.maxZoom=90;k.zoomToCursor=true;k.target.set(0,.88,0);if(i){k.enableRotate=false;k.mouseButtons={LEFT:T.MOUSE.PAN,MIDDLE:T.MOUSE.DOLLY,RIGHT:T.MOUSE.PAN};k.touches={ONE:T.TOUCH.PAN,TWO:T.TOUCH.DOLLY_PAN};k.enabled=false}k.addEventListener('change',()=>{this.sporca();this.mossa?.()});return k});
  this.nTex=W*W;const mk=(f)=>{const t=new T.DataTexture(f?new Float32Array(W*W*4):new Uint8Array(W*W*4),W,W,T.RGBAFormat,f?T.FloatType:T.UnsignedByteType);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t};this.tA=mk();this.tB=mk();this.tC=mk(1);this.tD=mk(1);this.tE=mk(1);
  const v3=()=>new T.Vector3();this.u={q0:{value:v3()},qs:{value:1},tA:{value:this.tA},tB:{value:this.tB},tC:{value:this.tC},tD:{value:this.tD},tE:{value:this.tE},uNear:{value:.01},uCen:{value:v3()},uGiro:{value:1},uEsplo:{value:0},uCuore:{value:new T.Vector4()},cV:{value:v3()},cA:{value:v3()},cAp:{value:v3()},uResp:{value:0},uDan:{value:Array.from({length:14},v3)},uDanId:{value:new T.Vector3(-1,-1,-1)},uStenA:{value:v3()},uDanK:{value:0},uSten:{value:new T.Vector4()},uBr:{value:0},uViso:{value:0},uAlt:{value:0},uGomito:{value:new T.Vector2()},gP:{value:[v3(),v3()]},gD:{value:[v3(),v3()]},gX:{value:[v3(),v3()]},uOnda:{value:Array.from({length:11},()=>new T.Vector4(0,.01,0,0))},uTreno:{value:Array.from({length:11},()=>new T.Vector2(0,1))},uOndaC:{value:Array.from({length:11},()=>new T.Vector3(1,1,1))},uLuce:{value:new T.Vector3(-.5,.8,1)},uTaglio:{value:new T.Vector4(0,0,0,99)},uMezzo:{value:1},uOrto:{value:0},uScuro:{value:0},uDir:{value:v3()},uSel:{value:new T.Vector3(.1,.62,.66)}};
  this.mat=[0,1,2,3,5].map(p=>new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:VERT,fragmentShader:FRAG,uniforms:{...this.u,uPass:{value:p}},side:T.DoubleSide,transparent:p===1||p===5,depthWrite:p!==1&&p!==5,depthTest:p!==5,...(p===5?{blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation}:{})}));
  this.mesh=[];this.rtP=new T.WebGLRenderTarget(3,3,{magFilter:T.NearestFilter,minFilter:T.NearestFilter});this.rtL=new T.WebGLRenderTarget(8,8,{magFilter:T.NearestFilter,minFilter:T.NearestFilter});this.rtT=new T.WebGLRenderTarget(8,8,{magFilter:T.NearestFilter,minFilter:T.NearestFilter});
  this.qm=new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:QV,fragmentShader:QF,transparent:true,depthTest:false,depthWrite:false,uniforms:{tI:{value:this.rtT.texture},tA:{value:this.tA},tB:{value:this.tB},px:{value:new T.Vector2()},carta:{value:new T.Vector3(1,1,1)},ink:{value:new T.Vector3(.16,.09,.1)},uSel:this.u.uSel,uT:{value:1}}});
  const qg=new T.BufferGeometry();qg.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.qs=new T.Scene();const q=new T.Mesh(qg,this.qm);q.frustumCulled=false;this.qs.add(q);
  this.extra=new T.Scene();this.alta=true;this.raggiX=false;const fl=!!(r.extensions.get('EXT_color_buffer_float')&&r.extensions.get('EXT_float_blend'));this.rtX=new T.WebGLRenderTarget(8,8,{type:fl?T.FloatType:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false,magFilter:T.NearestFilter,minFilter:T.NearestFilter});
  this.rtK=new T.WebGLRenderTarget(8,8,{samples:4,depthTexture:new T.DepthTexture(8,8,T.UnsignedIntType)});this.rtO=new T.WebGLRenderTarget(8,8,{depthBuffer:false});
  const pm=(f,u,x={})=>new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:QV,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,...x});const nf={value:new T.Vector2()},pz={value:new T.Vector2()};
  this.pO=pm(AF,{tZ:{value:this.rtK.depthTexture},pr:{value:new T.Vector4()},nf,px:pz,luce:{value:new T.Vector3()},rag:{value:.02}});this.pC=pm(CF,{tK:{value:this.rtK.texture},tZ:{value:this.rtK.depthTexture},tO:{value:this.rtO.texture},px:pz,nf,on:{value:1}},{depthTest:true,depthFunc:T.AlwaysDepth,depthWrite:true});this.pR=pm(RF,{tR:{value:this.rtX.texture},px:pz,esp:{value:1}});this.quad=q;this.piatto=false;this.attivo=false;this.ghost=false;this._d=true;this.fps=[];new ResizeObserver(()=>{this.misura();if(this.mesh.length&&this.w)this.disegna()}).observe(cv.parentElement);this.misura();const loop=t=>{requestAnimationFrame(loop);this.giro(t)};requestAnimationFrame(loop)}
 pronta(){this.u.q0.value.fromArray(S.q0);this.u.qs.value=S.qs;S.p.forEach(p=>{p.col=colore(p);this.tA.image.data.set([...p.col,0],p.id*4);this.tB.image.data[p.id*4+2]=p.alb;this.tB.image.data[p.id*4+3]=CLA(p)*16;p.mu=DEN(p)});S.p.forEach(p=>{if(p.k==='Skin'&&p.sesso===2)this.tE.image.data[p.id*4+1]=1});this.densita(1);this.misureCorpo()}
 // tutto ciò che dipende dalle posizioni: si ricalcola quando cambia il corpo
 misureCorpo(){this.u.uBr.value=SEX===2?.42:0;this.u.uViso.value=SEX===2?1:0;this.u.uAlt.value=1.2-posa([0,1.2,-.05])[1];
  const c=k=>S.p.find(p=>p.k===k)?.c||[0,0,0],v=(o,a)=>o.value.fromArray(a);const m=(a,b)=>a.map((x,i)=>(x+b[i])/2);const cv=m(c('Left ventricle'),c('Right ventricle')),ca=m(c('Left atrium'),c('Right atrium'));v(this.u.cV,cv);v(this.u.cA,ca);v(this.u.cAp,[cv[0]*2-ca[0],cv[1]*2-ca[1],cv[2]*2-ca[2]]);
  const G=p=>{if(p.liv==='cuore'||/oronary|nterventricular|ircumflex artery of heart|Middle cardiac|Great cardiac|of left ventricle|\?\?\?|inferolateral branch/.test(p.k)&&p.c0[1]>1.2)return 1;if(p.k==='Diaphragm'||/iaphragm/.test(p.k)&&p.liv!=='linfatico')return 2;if(['respiratorio','digerente','urinario','endocrino','sierose','linfatico'].includes(p.liv)||p.alb===3||p.alb===4||p.alb===7||p.alb===5)return 3;
    if(/iceps brachii|Brachialis/.test(p.k)&&!/riceps/.test(p.k))return 5;if(/riceps brachii/.test(p.k)&&!/bursa/.test(p.k))return 6;if(Math.abs(p.c0[0])>.17)return 4;return 0};
  const mezzi=new Set(['cute','muscoli','fasce','articolazioni']);S.p.forEach(p=>{p.gr=G(p);const ax=p.liv==='muscoli'?1:0;const e=[p.c[0]*.9,(p.c[1]-1.0)*.35,(p.c[2]+.02)*2.2];this.tC.image.data.set([...e,mezzi.has(p.liv)&&!/^Diaphragm/.test(p.k)?1:0],p.id*4);this.tD.image.data.set([0,0,0,p.gr],p.id*4);p.fibre=ax});
  for(const[i,l]of[[0,1],[1,2]]){const h=S.p.find(p=>p.k==='Humerus'&&p.lato===l&&vivo(p)),r=S.p.find(p=>p.k==='Radius'&&p.lato===l&&vivo(p)),u=S.p.find(p=>p.k==='Ulna'&&p.lato===l&&vivo(p)),s=l===1?1:-1;const P=new T.Vector3(h.c[0]+s*(h.bb[3]-h.bb[0])*.32,h.bb[1]+.012,h.c[2]+.004);const cc=new T.Vector3((r.c[0]+u.c[0])/2,(r.bb[1]+u.bb[1])/2,(r.c[2]+u.c[2])/2);cc.x=s>0?Math.max(r.bb[3],u.bb[3])-.03:Math.min(r.bb[0],u.bb[0])+.03;const D=cc.sub(P).normalize();this.u.gP.value[i].copy(P);this.u.gD.value[i].copy(D);this.u.gX.value[i].copy(D.clone().cross(new T.Vector3(0,0,1)).normalize())}
  this.tA.needsUpdate=this.tB.needsUpdate=this.tC.needsUpdate=this.tD.needsUpdate=true}
 // scambia il corpo mostrato in tutti i gruppi già caricati
 corpo(s){for(const m of this.mesh){const f=S.file.find(f=>f.f===m.name),d=this.dati[f.f];vesti(f,d,s);for(const[k,v]of[['position',d.pos],['normal',d.n8]]){const a=m.geometry.attributes[k];if(a.array!==v){a.array=v;a.needsUpdate=true}}}this.densita(s);this.misureCorpo();for(const m of this.mesh)this.fibre(S.file.find(f=>f.f===m.name));if(this.cap){this.sc.remove(this.cap);this.cap.geometry.dispose();this.cap=null}this.sporca()}
 fibre(f){for(let i=f.da;i<f.da+f.n;i++){const p=S.p[i];if(p.fibre&&!/aponeurosis|Linea alba|ligament|tract|endon|retinac/i.test(p.k))this.tD.image.data.set(p.asse,i*4)}this.tD.needsUpdate=true}
 aggiungi(f,d){(this.dati??={})[f.f]=d;if(SEX===2)vesti(f,d,2);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(d.pos,4,true));g.setAttribute('normal',new T.BufferAttribute(d.n8,4,true));g.setAttribute('flu',new T.BufferAttribute(d.flu,1,true));const id=new T.BufferAttribute(d.id,1);id.gpuType=T.FloatType;g.setAttribute('sid',id);g.setIndex(new T.BufferAttribute(d.idx,1));const m=new T.Mesh(g,this.mat[0]);m.frustumCulled=false;m.name=f.f;this.sc.add(m);this.mesh.push(m);this.fibre(f);if(SEX===2)this.misureCorpo();this.sporca()}
 // copia più fitta di una struttura vicino a un punto, da deformare: segue il materiale e la visibilità del suo gruppo
 fitta(id,c,raggio,passo){const p=S.p[id],m=this.mesh.find(m=>m.name===p.g),d=this.dati[p.g],q=[S.q0[0],S.q0[1],S.q0[2]],out=[],pila=[];const V=i=>[0,1,2].map(k=>d.pos[i*4+k]/65535).concat([0,1,2].map(k=>d.n8[i*4+k]/127),d.flu[i]/65535);for(let i=p.i0;i<p.i0+p.ni;i+=3)pila.push([V(d.idx[i]),V(d.idx[i+1]),V(d.idx[i+2])]);
  while(pila.length){const t=pila.pop();let e=-1,L=passo/S.qs;for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3],l=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(l>L&&Math.hypot(...[0,1,2].map(j=>q[j]+(a[j]+b[j])/2*S.qs-c[j]))<raggio+l*S.qs/2){L=l;e=k}}if(e<0){out.push(...t);continue}const a=t[e],b=t[(e+1)%3],o=t[(e+2)%3],h=a.map((v,k)=>(v+b[k])/2);pila.push([a,h,o],[h,b,o])}
  const n=out.length,g=new T.BufferGeometry(),P=new Float32Array(n*4),N=new Float32Array(n*3),F=new Float32Array(n),I=new Float32Array(n).fill(id);out.forEach((v,i)=>{P.set([v[0],v[1],v[2],1],i*4);N.set(v.slice(3,6),i*3);F[i]=v[6]});g.setAttribute('position',new T.BufferAttribute(P,4));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('flu',new T.BufferAttribute(F,1));g.setAttribute('sid',new T.BufferAttribute(I,1));
  const f=new T.Mesh(g,this.mat[0]);Object.defineProperty(f,'material',{get:()=>m.material,set(){}});f.frustumCulled=false;m.add(f);return{punti:out.map(v=>[0,1,2].map(k=>q[k]+v[k]*S.qs)),via(){m.remove(f);g.dispose()}}}
 stato(id,a,sel,hov){const A=this.tA.image.data,B=this.tB.image.data;A[id*4+3]=a>=1?255:Math.round(a*250);B[id*4]=sel?255:0;B[id*4+1]=hov?255:0}
 // Radiografia: lo spessore è uscita meno entrata, quindi ogni pezzo deve essere una superficie chiusa. Qui si tappano i bordi aperti, solo per i raggi X.
 tappi(){if(this.cap)return;const pos=[],sid=[],K=1/65536;let P;const met=(i,s)=>{pos.push(P[i*4],P[i*4+1],P[i*4+2],0);sid.push(s)};
  for(const p of S.p){const d=vivo(p)&&p.mu&&(p.liv!=='muscoli'||/iaphragm/.test(p.k))&&this.dati[p.g];if(!d)continue;P=d.pos;const id=new Map(),E=new Map(),v=i=>{const q=P[i*4]+(P[i*4+1]+P[i*4+2]*K)*K,j=id.get(q);if(j!==undefined)return j;id.set(q,i);return i};
   for(let i=p.i0;i<p.i0+p.ni;i+=3){const t=[v(d.idx[i]),v(d.idx[i+1]),v(d.idx[i+2])];if(t[0]===t[1]||t[1]===t[2]||t[0]===t[2])continue;for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3],r=b+'_'+a,f=a+'_'+b;if(E.get(r)>0)E.set(r,E.get(r)-1);else E.set(f,(E.get(f)||0)+1)}}
   const out=new Map();for(const[q,c]of E)for(let i=0;i<c;i++){const[a,b]=q.split('_').map(Number);if(!out.has(a))out.set(a,[]);out.get(a).push(b)}
   for(const s of out.keys())while(out.get(s).length){const L=[s];let c=s;while((c=out.get(c)?.pop())!==undefined&&c!==s)L.push(c);const m=[0,1,2].map(k=>Math.round(L.reduce((t,i)=>t+P[i*4+k],0)/L.length));for(let i=0;i<L.length;i++){met(L[(i+1)%L.length],p.id);met(L[i],p.id);pos.push(...m,0);sid.push(p.id)}}}
  const n=sid.length,g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Uint16Array(pos),4,true));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(n*4),4,true));g.setAttribute('flu',new T.BufferAttribute(new Uint16Array(n),1,true));const id=new T.BufferAttribute(new Uint16Array(sid),1);id.gpuType=T.FloatType;g.setAttribute('sid',id);this.cap=new T.Mesh(g,this.mat[4]);this.cap.frustumCulled=false;this.cap.visible=false;this.sc.add(this.cap)}
 densita(sesso){for(const p of S.p)this.tE.image.data[p.id*4]=!p.sesso||p.sesso===sesso?p.mu:0;this.tE.needsUpdate=true}
 ruota(da,de){const k=this.c,o=this.cam;this.volo=null;const v=o.position.clone().sub(k.target),r=v.length(),t=Math.atan2(v.x,v.z)+da,f=Math.max(-1.5,Math.min(1.5,Math.asin(v.y/r)+de));o.position.set(Math.sin(t)*Math.cos(f)*r,Math.sin(f)*r,Math.cos(t)*Math.cos(f)*r).add(k.target);o.lookAt(k.target);this.sporca();this.mossa?.()}
 get azimut(){const v=this.cam.position.clone().sub(this.c.target);return Math.atan2(v.x,v.z)}
 // punti della superficie di una parte, uno ogni `passo`
 superficie(id,passo=1){const p=S.p[id],d=this.dati[p.g],o=[];for(let v=p.v0;v<p.v0+p.nv;v+=passo)o.push([0,1,2].map(k=>S.q0[k]+d.pos[v*4+k]/65535*S.qs));return o}
 tinta(id,c){this.tA.image.data.set(c||S.p[id].col,id*4)}
 aggiorna(){this.tA.needsUpdate=this.tB.needsUpdate=true;const A=this.tA.image.data;this.ghost=false;for(const m of this.mesh){const f=S.file.find(f=>f.f===m.name);let o=false,g=false;for(let i=f.da;i<f.da+f.n;i++){const a=A[i*4+3];if(a===255)o=true;else if(a)g=true}m.op=o;m.gh=g;if(g)this.ghost=true}this.sporca()}
 sporca(){this._d=true;this._l=performance.now()}
 misura(){const b=this.cv.getBoundingClientRect();if(!b.width||!b.height)return;this.w=b.width;this.h=b.height;{const a=Math.min(1,this.w/this.h);if(this._a&&a!==this._a&&innerWidth>1080&&!this.piatto&&!this.volo&&this.mesh.length){const k=this.c.target,p=this.cam.position;p.sub(k).multiplyScalar(this._a/a).add(k)}this._a=a}const d=this.dpr=Math.min(devicePixelRatio||1,2);this.r.setPixelRatio(d);this.r.setSize(b.width,b.height,false);this.proporzioni();const k=d<1.5?1.7:1;this.rtT.setSize(Math.round(b.width*d*k),Math.round(b.height*d*k));this.qm.uniforms.px.value.set(1/this.rtT.width,1/this.rtT.height);this.qm.uniforms.uT.value=Math.max(1,d*k*.62);{const W=Math.round(b.width*d),H=Math.round(b.height*d);this.rtK.setSize(W,H);this.rtO.setSize(W>>1||1,H>>1||1);this.rtX.setSize(W,H);this.pC.uniforms.px.value.set(1/W,1/H)}this.rtL.setSize(Math.max(60,Math.round(b.width/3)),Math.max(60,Math.round(b.height/3)));this.sporca();this.mossa?.()}
 proporzioni(){this.persp.aspect=this.w/this.h;this.persp.updateProjectionMatrix();const a=this.w/this.h,H=.95;Object.assign(this.orto,{left:-H*a,right:H*a,top:H,bottom:-H});this.orto.updateProjectionMatrix()}
 modo(d2){this.piatto=d2;const a=this.ctl[0],b=this.ctl[1];if(d2){b.target.copy(a.target);const v=a.object.position.clone().sub(a.target).normalize();const D=Math.abs(v.y)>.86?[0,Math.sign(v.y),.02]:Math.abs(v.x)>Math.abs(v.z)?[Math.sign(v.x),0,0]:[0,0,Math.sign(v.z)||1];this.orto.position.set(...D).multiplyScalar(5).add(b.target);this.orto.up.set(0,1,0);this.orto.lookAt(b.target);const h=2*a.object.position.distanceTo(a.target)*Math.tan(this.persp.fov*Math.PI/360);this.orto.zoom=1.9/h;this.orto.updateProjectionMatrix()}else{const h=1.9/this.orto.zoom,v=this.orto.position.clone().sub(b.target).normalize();a.target.copy(b.target);this.persp.position.copy(v).multiplyScalar(h/2/Math.tan(this.persp.fov*Math.PI/360)).add(b.target)}a.enabled=!d2;b.enabled=d2;this.cam=d2?this.orto:this.persp;this.sporca()}
 get c(){return this.ctl[this.piatto?1:0]}
 // inquadra: dir = direzione da cui si guarda, centro, raggio; sposta = frazione laterale occupata dai pannelli
 inquadra(centro,raggio,dir,ms=900){const k=this.c,cam=this.cam;let v=dir?new T.Vector3(...dir).normalize():cam.position.clone().sub(k.target).normalize();if(Math.abs(v.y)>.995)v.set(0,Math.sign(v.y)*.995,.1).normalize();const a=Math.min(1,this.w/this.h);const dist=raggio/Math.tan(this.persp.fov*Math.PI/360)/a*1.12;const t1=new T.Vector3(...centro);const z1=.95*a/(raggio*1.12);
  const s={t:k.target.clone(),v:cam.position.clone().sub(k.target).normalize(),d:cam.position.distanceTo(k.target),z:cam.zoom};const f={t:t1,v,d:this.piatto?5:dist,z:z1};if(matchMedia('(prefers-reduced-motion:reduce)').matches)ms=1;this.volo={s,f,t0:performance.now(),ms};this.sporca()}
 _volo(t){const v=this.volo;if(!v)return;let e=Math.min(1,(t-v.t0)/v.ms);e=e<0?0:e;const q=e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;const k=this.c,cam=this.cam;k.target.lerpVectors(v.s.t,v.f.t,q);const a0=Math.atan2(v.s.v.x,v.s.v.z);let a1=Math.atan2(v.f.v.x,v.f.v.z);while(a1-a0>Math.PI)a1-=2*Math.PI;while(a1-a0<-Math.PI)a1+=2*Math.PI;const el=Math.asin(v.s.v.y)*(1-q)+Math.asin(v.f.v.y)*q,a=a0+(a1-a0)*q,d=Math.exp(Math.log(v.s.d)*(1-q)+Math.log(v.f.d)*q);cam.position.set(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el)).multiplyScalar(d).add(k.target);if(this.piatto){cam.zoom=Math.exp(Math.log(v.s.z)*(1-q)+Math.log(v.f.z)*q);cam.updateProjectionMatrix()}cam.lookAt(k.target);if(e>=1)this.volo=null;this.sporca();this.mossa?.()}
 giro(t){const dt=Math.min(.05,(t-(this._t||t))/1000);this._t=t;this._volo(t);if(!this.volo)this.c.update();if(this.tick){if(this.tick(dt,t)){this._d=true;if(this.alta&&dt>0){this._fm=(this._fm??.016)*.97+dt*.03;if(this._fm>.036){this.alta=false;this._fm=.016}}}}if(!this._d||!this.w)return;this._d=false;this.disegna()}
 _tagl(){const t=this.u.uTaglio.value.w<50;this.u.uNear.value=this.cam.near||.01;if(t===this._tg)return;this._tg=t;for(const i of[0,2]){const m=this.mat[i];if(t)m.defines={...m.defines,TAGLIO:1};else delete m.defines.TAGLIO;m.needsUpdate=true}}
 _mat(i){this._tagl();for(const m of this.mesh)m.material=this.mat[i]}
 _vis(f){for(const m of this.mesh)m.visible=f(m)}
 _pre(){if(!this.piatto){const d=this.persp.position.distanceTo(this.ctl[0].target);this.persp.near=Math.max(.0015,Math.min(.05,d*.04));this.persp.far=d+4;this.persp.updateProjectionMatrix()}this.cam.updateMatrixWorld();this.u.uOrto.value=this.piatto?1:0;this.cam.getWorldDirection(this.u.uDir.value);const r=new T.Vector3().setFromMatrixColumn(this.cam.matrixWorld,0),u=new T.Vector3().setFromMatrixColumn(this.cam.matrixWorld,1);this.u.uLuce.value.copy(this.u.uDir.value).multiplyScalar(-.75).addScaledVector(r,-.55).addScaledVector(u,.75)}
 disegna(){const r=this.r;this._pre();r.setRenderTarget(null);r.clear();
  if(this.piatto){r.setRenderTarget(this.rtT);r.setClearColor(0,0);r.clear();this._mat(3);this._vis(m=>m.op);this.mat[3].uniforms.uPass.value=3;r.render(this.sc,this.cam);r.setRenderTarget(null);r.render(this.qs,this.orto)}
  else if(this.raggiX){r.setRenderTarget(this.rtX);r.setClearColor(0,0);r.clear();this.u.uCen.value.copy(this.c.target);this._mat(4);this._vis(()=>true);if(this.cap)this.cap.visible=true;r.render(this.sc,this.cam);if(this.cap)this.cap.visible=false;r.setRenderTarget(null);this._quad(this.pR);if(this.extra.children.length)r.render(this.extra,this.cam);return}
  else if(this.alta){r.setRenderTarget(this.rtK);r.setClearColor(0,0);r.clear();this._mat(0);this._vis(m=>m.op);r.render(this.sc,this.cam);const c=this.persp,h=Math.tan(c.fov*Math.PI/360),dist=c.position.distanceTo(this.c.target);const O=this.pO.uniforms;O.pr.value.set(h*c.aspect,h,0,0);O.nf.value.set(c.near,c.far);O.rag.value=Math.max(.0015,Math.min(.05,dist*h*.13));O.luce.value.copy(this.u.uLuce.value).transformDirection(c.matrixWorldInverse);r.setRenderTarget(this.rtO);this._quad(this.pO);r.setRenderTarget(null);this._quad(this.pC)}
  else{this._mat(0);this._vis(m=>m.op);r.render(this.sc,this.cam)}
  if(this.ghost){this._mat(1);this._vis(m=>m.gh);r.render(this.sc,this.cam)}
  if(this.extra.children.length)r.render(this.extra,this.cam)}
 _quad(m){const a=this.quad.material;this.quad.material=m;this.r.render(this.qs,this.orto);this.quad.material=a}
 _id(rt,vista){const r=this.r;this._pre();const c=this.cam;if(vista)c.setViewOffset(this.w,this.h,...vista);r.setRenderTarget(rt);r.setClearColor(0,0);r.clear();this._mat(2);this._vis(m=>m.op);r.render(this.sc,c);r.setRenderTarget(null);if(vista)c.clearViewOffset();const n=rt.width*rt.height*4;if(!rt.buf||rt.buf.length!==n)rt.buf=new Uint8Array(n);r.readRenderTargetPixels(rt,0,0,rt.width,rt.height,rt.buf);return rt.buf}
 scegli(x,y){const b=this._id(this.rtP,[x-4,y-4,9,9]);const f=i=>b[i*4+3]?b[i*4]+b[i*4+1]*256:-1;const q=[4,1,3,5,7,0,2,6,8];for(const i of q){const v=f(i);if(v>=0)return v}return-1}
 visibili(){const rt=this.rtL,b=this._id(rt),m=new Map(),w=rt.width,h=rt.height;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!b[i+3])continue;const id=b[i]+b[i+1]*256;let o=m.get(id);if(!o)m.set(id,o={id,n:0,x:0,y:0});o.n++;o.x+=x;o.y+=y}
  const cx=[...m.values()];for(const o of cx){o.x/=o.n;o.y/=o.n;let bd=1e9,bx=o.x,by=o.y;const R=Math.ceil(Math.sqrt(o.n)*1.6)+2;for(let y=Math.max(0,o.y-R|0);y<Math.min(h,o.y+R);y++)for(let x=Math.max(0,o.x-R|0);x<Math.min(w,o.x+R);x++){const i=(y*w+x)*4;if(b[i+3]&&b[i]+b[i+1]*256===o.id){const d=(x-o.x)**2+(y-o.y)**2;if(d<bd){bd=d;bx=x;by=y}}}o.px=(bx+.5)/w*this.w;o.py=(1-(by+.5)/h)*this.h;o.area=o.n/(w*h)}return cx}
 proietta(p){const v=new T.Vector3(...p).project(this.cam);return[(v.x+1)/2*this.w,(1-v.y)/2*this.h,v.z]}
}
// ---- globuli che scorrono lungo le linee centrali reali dei vasi
export class Particelle{
 constructor(sc,n,dim){this.sc=sc;this.n=n;const g=this.g=new T.BufferGeometry();this.pos=new Float32Array(n*3);this.col=new Float32Array(n*3);this.siz=new Float32Array(n);g.setAttribute('position',new T.BufferAttribute(this.pos,3));g.setAttribute('colore',new T.BufferAttribute(this.col,3));g.setAttribute('dim',new T.BufferAttribute(this.siz,1));
  this.m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{k:{value:1},orto:{value:0}},vertexShader:`attribute vec3 colore;attribute float dim;varying vec3 c;uniform float k,orto;void main(){c=colore;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=dim<=0.?0.:clamp(dim*k*(orto>.5?projectionMatrix[1][1]:projectionMatrix[1][1]/-p.z),2.2,60.);if(dim<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`varying vec3 c;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;float l=.72+.45*(1.-d)-.25*smoothstep(.45,0.,d);gl_FragColor=vec4(c*l,smoothstep(1.,.75,d));}`});
  this.o=new T.Points(g,this.m);this.o.frustumCulled=false;this.o.renderOrder=5;sc.extra.add(this.o);this.v=Array.from({length:n},()=>null)}
 disegna(){this.m.uniforms.k.value=this.sc.h*this.sc.dpr*.5;this.m.uniforms.orto.value=this.sc.piatto?1:0;for(const a of['position','colore','dim'])this.g.attributes[a].needsUpdate=true}
 via(){this.sc.extra.remove(this.o);this.g.dispose();this.m.dispose()}
}
export function percorsi(L){ // foglie e cammini radice->foglia
 const f=new Uint8Array(L.length);L.forEach(n=>{if(n[4]>=0)f[n[4]]=1});const foglie=[];L.forEach((n,i)=>{if(!f[i])foglie.push(i)});return{L,foglie,cammino(i){const a=[];for(;i>=0;i=L[i][4])a.push([L[i][0]/1e4,L[i][1]/1e4,L[i][2]/1e4,L[i][3]/1e4,0,L[i][5]]);return a.reverse()}}}
export {T};
