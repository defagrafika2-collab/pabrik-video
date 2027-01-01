// ===== Mesin adegan umum: video dibangun dari data (proyek), bukan dari kode per adegan
const HEX=(s,d)=>s?parseInt(String(s).replace('#',''),16):d;
const TEMPAT={
 alun_siang:{...As},alun_malam:{...An},desa_siang:{...Ds},desa_fajar:{...Df},desa_malam:{...Dn},
 kota_siang:{...Kt},kota_senja:{...Kt,mood:'senja'},kota_pesta:{...Kt,mood:'fest',glow:1},kota_badai:{...Kt,mood:'kacau',glow:1},
 kelas:{...Kl,dz:-1},kamar:{...Km},gang:{...Al},arena:{...Ar},kapal:{...La},bukit_siang:{...Bs},bukit_malam:{...Bn},
 atap:{...An2},kamar_raksasa:{...Ks},awan:{...Aw},lorong:{...Hx,mood:'hall'},lapangan:{set:field,mood:'gold',glow:1}};
const UKUR={kecil:.72,normal:.94,besar:1.5,raksasa:3.6};
// gerakan: (t,i,S)=>[opsi pose, ekspresi bawaan, geser {x,y,z}]
const S_=Math.sin;
const AKSI={
 diam:()=>[{},'norm'],
 bicara:(t,i)=>[{la:-.9+S_(t*4+i)*.35,ra:-.7+S_(t*5.1+i)*.3},'norm'],
 lambai:(t)=>[{ra:-2.6+S_(t*12)*.35},'happy'],
 tunjuk:(t)=>[{ra:-1.6+S_(t*6)*.06,raz:.25},'brave'],
 sorak:(t,i)=>[{ra:-2.6+S_(t*12+i)*.3,la:-2.5+S_(t*11+i)*.3},'happy',{y:hop(i)}],
 lompat:(t,i)=>[{ra:-2,la:-2},'happy',{y:Math.abs(S_(t*5+i))*.55}],
 jalan:(t,i,s)=>{const q=Math.min(1,t/1.5);return[q<1?{walk:9,amp:.55,ry:s*1.3}:{},'norm',{x:-s*3.2*(1-q)}]},
 lari:(t,i,s)=>[{walk:14,amp:1,ry:1.35},'shock',{x:-2.1+(t*2.3+i*1.1)%4.6}],
 lari_tempat:(t,i)=>[{walk:14,amp:1},'shock'],
 joget:(t,i)=>[{ra:-1.6+S_(t*8+i)*.8,la:-1.6-S_(t*8+i)*.8,hz:S_(t*8)*.2,lean:S_(t*4)*.1},'happy',{y:Math.abs(S_(t*8+i))*.12,x:S_(t*4+i)*.16}],
 tertawa:(t,i)=>[{la:-1.2,ra:-1.2,laz:-.5,raz:-.5,hx:-.15,hz:S_(t*15+i)*.12,lean:.12*S_(t*12)},'happy'],
 membeku:(t)=>[{beku:1,ra:-1.3},'blank'],
 takut:(t,i)=>[{la:-1.95,ra:-1.95,laz:-.5,raz:-.5,hz:S_(t*34+i)*.05},'shock',{x:S_(t*40+i)*.015}],
 sedih:()=>[{hx:.32,lean:.1},'sad'],
 marah:(t)=>[{la:-.5,ra:-.5,laz:.55,raz:.55,hx:.05,hz:S_(t*18)*.03},'brave'],
 pikir:(t)=>[{ra:-2.1,raz:-.55,hz:.12,hx:-.05},'norm'],
 geleng:(t)=>[{hy:S_(t*9)*.55},'sad'],
 angguk:(t)=>[{hx:.15+S_(t*8)*.2},'happy'],
 peluk:()=>[{la:-1.5,ra:-1.5,laz:-.35,raz:-.35},'happy'],
 angkat:(t)=>[{la:-2.8,ra:-2.8},'brave'],
 bawa:()=>[{la:-1.35,ra:-1.35,laz:-.4,raz:-.4},'norm'],
 duduk:()=>[{sit:1,la:-.5,ra:-.5},'norm',{yS:-.8}],
 tidur:(t)=>[{sit:1,hx:.35,hz:.25+S_(t*1.5)*.06},'mejam_',{yS:-.8}],
 jatuh:(t)=>[{la:-2.4,ra:-2.4,jatuh:e(t*2.2)},'shock',{y:.32*e(t*2.2)}],
 terbang:(t,i)=>[{la:-1.4,ra:-1.4,laz:.9,raz:.9},'happy',{y:.9+S_(t*2.4+i)*.25}]};
const BENDA={
 bakso:()=>{at(mkk,0,1.72,1.02,1.15);return'bawa'},kue:()=>at(cake,0,0,1.5,.85),peti:()=>at(chest,0,0,1.4,.9),
 meja_teh:()=>at(mejaT,0,0,1.1,.72),rumah_mainan:()=>at(rumD,0,0,-1.2,.8),bulu_ayam:()=>at(bulu,.75,1.5+S_(now*9)*.1,1,.55)};
const naik=(t0,n,c,fn)=>orbSet((i,r)=>{if(i>n)return[0,-9,0,0];return fn(i,r)},c);
const EFEK={
 kilau:(t,x)=>naik(t,44,0xffe27a,(i,r)=>{const q=(t*.6+r[3])%1;return[x+(r[0]-.5)*4.2,.4+r[1]*3.4+q*.5,-.9+r[2]*.3,.95*S_(q*3.14)]}),
 hati:(t,x)=>naik(t,40,0xff8fb8,(i,r)=>{const q=(t*.5+r[3])%1;return[x+(r[0]-.5)*4,.8+q*3.4,-.6+r[1]*.4,1.5*(1-q)]}),
 asap:(t,x)=>naik(t,60,0xe8e8f0,(i,r)=>{const a=r[0]*6.28,q=Math.min(1,t*1.2);return[x+Math.cos(a)*q*2.1*r[1],.4+r[2]*2.4*q,.9+S_(a)*q*.6,Math.max(0,5*(1-t*.9)*(.4+r[3]))]}),
 salju:(t,x)=>naik(t,150,0xffffff,(i,r)=>{const q=(t*.25+r[3])%1;return[x+(r[0]-.5)*6+S_(t+i)*.2,6-q*6.4,-2+r[1]*3.5,.55]}),
 guncang:(t)=>{FX.shake=Math.max(FX.shake,.16*Math.exp(-t*2.4))},
 kilat:(t)=>{FX.flash=Math.max(FX.flash,.85*Math.exp(-t*7))},
 abu:(t)=>{FX.grey=e(t*3)},
 angka1:t=>{BADGE=['1',t]},angka2:t=>{BADGE=['2',t]},angka3:t=>{BADGE=['3',t]},
 tanya:t=>{BADGE=['?',t]},seru:t=>{BADGE=['!',t]}};
const AKS={
 kumis:p=>kumis(p,p.wr),
 kacamata:p=>{for(const x of[-.14,.14]){const m=new T.Mesh(new T.TorusGeometry(.105,.016,8,24),mat(0x222222));m.position.set(x,.44,.4);p.hd.add(m)}box(p.hd,.08,.02,.02,0x222222,0,.46,.42)},
 mahkota:p=>crownG(p.hd,0xf5b82e,1.02),
 jubah:p=>cape(p,0x8c1f2f),
 topi_polisi:p=>{const K=p.hd;const t_=new T.Mesh(new T.CylinderGeometry(.56,.47,.24,26),mat(0x2c3a5c));t_.position.y=1.0;K.add(t_);const v_=new T.Mesh(new T.CylinderGeometry(.5,.5,.05,26,1,false,-1.1,2.2),mat(0x14161f));v_.position.set(0,.88,.14);K.add(v_);const b_=new T.Mesh(new T.CircleGeometry(.1,18),bm(0xffd43b));b_.position.set(0,1.0,.53);K.add(b_)},
 topi_pesta:p=>kerucut(0x7ae0c0)(p.hd),topi_lebar:p=>lebar(0xff9fc8)(p.hd),
 pipi_merah:p=>{for(const s of[-1,1]){const c=new T.Mesh(new T.CircleGeometry(.07,20),new T.MeshBasicMaterial({color:0xff7f7f,transparent:true,opacity:.55,toneMapped:false}));c.position.set(s*.235,.27,.345);c.rotation.y=s*.62;p.hd.add(c)}}};
let buatan=[],tempatB={};
function buatTokoh(q){const o={skin:HEX(q.kulit,0xc98d62),shirt:HEX(q.baju,0x5b8fd1),pants:HEX(q.celana,0x39405a),hair:HEX(q.warnaRambut,0x241418),streak:HEX(q.warnaRambut2)||undefined,shoe:HEX(q.sepatu,0xffffff),style:q.rambut||'side',bow:HEX(q.pita,0xffd43b),lash:q.bulu?1:0,skirt:q.rok?1:0,stripe:HEX(q.garis)||undefined};
 const p=person(o);p.wr=o.hair;(q.aksesori||[]).forEach(a=>AKS[a]&&AKS[a](p));pasangHiasan(p,q.hiasan);return p}
const buang=p=>{S.remove(p);p.traverse(m=>{if(m.geometry&&m.geometry!==headG&&m.geometry!==faceG)m.geometry.dispose()})};
// susunan otomatis sesuai jumlah tokoh
const SUSUN={1:[[0,0]],2:[[-.86,0],[.86,0]],3:[[-1.45,-.2],[0,.35],[1.45,-.2]],4:[[-1.5,-1.1],[-.62,.3],[.72,.3],[1.55,-1.1]],5:[[-1.75,-1.3],[-1.0,.2],[0,-1.0],[1.0,.2],[1.75,-1.3]]};
const KATA=(s,k,st)=>{if(!k)return .25;const b=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'');const w=s.words.find(w=>b(w[0])==b(k));return w?Math.max(0,w[1]-st):.25};
function buatAdegan(s,st){const a=s.adegan||{},P=tempatB[a.tempat]||TEMPAT[a.tempat]||Object.values(tempatB)[0]||TEMPAT.alun_siang,dz=P.dz||0;
 const semua=(a.tokoh||[]).filter(q=>C[q.id]),besar=semua.filter(q=>q.ukuran=='raksasa'),kecil=semua.filter(q=>q.ukuran!='raksasa').slice(0,5);
 const pos=SUSUN[Math.max(1,kecil.length)]||SUSUN[5],n=kecil.length,G=besar.length>0;
 const fi=kecil.findIndex(q=>q.id==a.fokus),fb=a.fokus&&besar.some(q=>q.id==a.fokus)||(!n&&G);
 const D=[4.5,4.5,6.3,7.8,8.8,9.6][n],fx=fi>=0?pos[fi][0]:0,fz_=fi>=0?pos[fi][1]:0;
 const tg=kecil.length==1||fi>=0?(UKUR[kecil[Math.max(0,fi)].ukuran]||.94):.94,Y=2.2*tg+.05,DD=fi>=0?4.5:D;
 const K={dekat:[[.25,Y+.12,DD*.86],[0,Y+.16,DD*.74],Y,Y+.06],sedang:[[-.35,Y,D*1.08],[.1,Y+.08,D*.96],Y-.18,Y-.1],lebar:[[-.6,Y+.5,D*1.45],[.3,Y+.8,D*1.32],Y-.1,Y+.1],
  masuk:[[0,Y+.25,D*1.35],[0,Y+.12,DD*.76],Y-.1,Y+.04],mundur:[[0,Y+.12,DD*.78],[0,Y+.55,D*1.4],Y,Y],bawah:[[.5,.55,D*1.05],[0,.7,D*.95],Y+.1,Y+.25],
  atas:[[-.3,Y+3.2,D*.95],[.2,Y+2.7,D*.9],Y-.5,Y-.4],putar:[[-D*.5,Y+.3,D*.95],[D*.5,Y+.3,D*.95],Y-.1,Y-.1]}[a.kamera]||null;
 let cam,look;const kk=K||[[-.35,Y,D*1.08],[.1,Y+.08,D*.96],Y-.18,Y-.1],f1=['dekat'].includes(a.kamera)?fx:0,f2=['dekat','masuk'].includes(a.kamera)?fx:0;const f0=a.kamera=='mundur'?fx:f1;
 cam=[[kk[0][0]+f0,kk[0][1],kk[0][2]+dz+(f0?fz_:0)],[kk[1][0]+f2,kk[1][1],kk[1][2]+dz+(f2?fz_:0)]];look=[[f0,kk[2],dz],[f2,kk[3],dz]];
 if(G){if(fb){cam=[[.3,5.6,3+dz],[0,6.0,1.8+dz]];look=[[0,5.9,-6+dz],[0,6.1,-6+dz]]}else{cam=[[-.5,2.1,8.6+dz],[.2,2.9,9+dz]];look=[[0,2.7,dz],[0,4.5,-4+dz]]}}
 const ef=(a.efek||[]).filter(k=>EFEK[k]),t0=KATA(s,a.kataEfek,st),W_=Math.min(8,a.warga||0);
 const main=(q,x,z,i,t,ukr)=>{const sc=UKUR[ukr||q.ukuran]||.94;let ak=AKSI[q.aksi]||AKSI.diam;if((a.benda=='bakso'||bendaB[a.benda]?.letak=='tangan')&&i==0&&!q.aksiTetap&&['diam','bicara',undefined].includes(q.aksi))ak=AKSI.bawa;
  const sx=x<0?-1:1,[o,f,g]=ak(t,i,sx,sc),gg=g||{},ry={depan:0,kiri:-1.2,kanan:1.2,belakang:PI}[q.hadap]??(o.ry??-x*.3),jt=o.jatuh;
  const oo={...o,s:sc,y:(gg.y||0)+(gg.yS||0)*sc+(q.y||0)};delete oo.ry;delete oo.jatuh;
  const X=x+(gg.x||0),Z=z+(gg.z||0)+dz,F=q.ekspresi&&q.ekspresi!='otomatis'?q.ekspresi:f;
  if(oo.beku){delete oo.beku;fz(t,.1,q.id,X,Z,ry,F,oo)}else{const p=put(q.id,X,Z,ry,F,oo);if(jt)p.rotation.x=-1.5*jt}};
 return{...P,cam,look,f(t,u){kecil.forEach((q,i)=>main(q,pos[i][0],pos[i][1],i,t));
  besar.forEach((q,i)=>{const gk=q.aksi=='diam'||!q.aksi;main({...q,aksi:q.aksi},besar.length>1?(i?3:-3):0,-6.6,i,t,'raksasa');C[q.id].position.y-=gk||q.aksi!='duduk'&&q.aksi!='tidur'?1.9:0});
  for(let i=0;i<W_;i++){const s_=i%2?1:-1,q=i>>1;main({id:'k'+i,aksi:a.aksiWarga||'diam',ukuran:'normal'},s_*(1.9+(q%2)*.75),-2-q*1.25,i,t)}
  const bb=bendaB[a.benda];if(bb)tampilBenda(bb,t,bb.letak=='tangan'&&n?pos[0][0]:0,(n?pos[0][1]:0)+dz,n);else if(a.benda&&BENDA[a.benda])BENDA[a.benda](t);
  if(t>=t0)ef.forEach(k=>EFEK[k](t-t0,fx))}}}
let Q_=1,RINGAN=false;
window.kualitas=(q,ringan)=>{Q_=q;RINGAN=!!ringan;R.setSize(Math.round(W*q),Math.round(H*q),false);out.width=Math.round(W*q);out.height=Math.round(H*q);if(ringan&&sun.shadow.mapSize.x>1024){sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null}};
const PX='t_',hub=tm=>({...tm,tokoh:(tm.tokoh||[]).map(q=>({...q,id:PX+q.id})),segs:tm.segs.map(s=>({...s,voice:!s.voice||s.voice=='narator'||s.voice=='n'?'n':PX+s.voice,adegan:{...s.adegan,fokus:s.adegan?.fokus?PX+s.adegan.fokus:'',tokoh:(s.adegan?.tokoh||[]).map(q=>({...q,id:PX+q.id}))}}))});
window.muat=(tm)=>{tm=hub(tm);buatan.forEach(k=>{buang(C[k]);delete C[k];delete VID[k]});buatan=[];setB.forEach(hancur);setB=[];for(const k in bendaB)hancur(bendaB[k]);bendaB={};tempatB={};for(const q of tm.tempatBaru||[])tempatB[q.id]=buatTempat(q);for(const q of tm.bendaBaru||[])bendaB[q.id]=buatBenda(q);for(const q of tm.tokoh||[]){if(C[q.id])continue;C[q.id]=buatTokoh(q);VID[q.id]=q.id;buatan.push(q.id)}
 TM={part:1,et:'',...tm};let c=0;TM.segs.forEach((s,i)=>{s.shot='a'+i;SH[s.shot]=buatAdegan(s,c);c=s.cut});shotN=-1;lastT=-1;return TM.segs.length};
window.katalog={tempat:Object.keys(TEMPAT),aksi:Object.keys(AKSI),efek:Object.keys(EFEK),benda:Object.keys(BENDA),aksesori:Object.keys(AKS),ukuran:Object.keys(UKUR),elemen:[...Object.keys(PB),...Object.keys(geo)]};
// potret satu tokoh untuk daftar
window.potret=(q)=>{const sim=[R.domElement.width,R.domElement.height];muat({total:2,tokoh:[q],judul:[],segs:[{voice:'n',start:0,end:2,cut:2,words:[],adegan:{tempat:'awan',kamera:'sedang',tokoh:[{id:q.id,aksi:'lambai'}]}}]});frame(1);const c=document.createElement('canvas');c.width=240;c.height=320;const k=out.width/1080;c.getContext('2d').drawImage(out,140*k,330*k,800*k,1066*k,0,0,240,320);return c.toDataURL('image/jpeg',.85)};
