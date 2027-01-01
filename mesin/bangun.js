// ===== Pembangun: tempat, benda, dan hiasan tokoh baru dari data, khusus untuk satu video
const DG=Math.PI/180,ANG=(v,d=0,a=-60,b=60)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):d};
let RK=q=>{let s=q%2147483647||7;return()=>(s=s*48271%2147483647)/2147483647};
const redup=(c,k)=>new T.Color(c).multiplyScalar(k).getHex(),campurW=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k).getHex();
// bentuk dasar: alas di y=0, ukuran l (lebar) t (tinggi) d (dalam)
const geo={kotak:()=>new T.BoxGeometry(1,1,1),bola:()=>new T.SphereGeometry(.5,28,18),tabung:()=>new T.CylinderGeometry(.5,.5,1,28),kerucut:()=>new T.ConeGeometry(.5,1,28),piramida:()=>new T.ConeGeometry(.7071,1,4).rotateY(Math.PI/4),
 atap:()=>{const s=new T.Shape();s.moveTo(-.5,-.5);s.lineTo(.5,-.5);s.lineTo(0,.5);s.closePath();return new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).translate(0,0,-.5)},
 cincin:()=>new T.TorusGeometry(.42,.08,12,36),kubah:()=>new T.SphereGeometry(.5,28,14,0,6.2832,0,1.5708).scale(1,2,1).translate(0,-.5,0),batu:()=>new T.DodecahedronGeometry(.5),kristal:()=>new T.OctahedronGeometry(.5),
 bintang:()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?.21:.5;s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}return new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).translate(0,0,-.5)}};
const bhn=(c,nyala,o={})=>nyala?new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.85,roughness:.6}):mat(c,o);
function btk(p,k,l,t,d,c,x=0,y=0,z=0,o={}){let g_;const b=Math.min(l,t,d);if(k=='kotak'&&b>.05)g_=new RoundedBoxGeometry(l,t,d,2,Math.min(.09,b*.2));else{g_=(geo[k]||geo.kotak)();g_.scale(l,t,d)}
 const m=new T.Mesh(g_,c.isMaterial?c:bhn(c,o.nyala,k=='batu'||k=='kristal'?{flatShading:true}:{}));m.position.set(x,y+t/2,z);if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;if(o.rx)m.rotation.x=o.rx;m.castShadow=o.bayang!==false;m.receiveShadow=true;p.add(m);return m}
const tulisan=(teks,c1,c2,w=1024,h=340)=>tex(w,h,c=>{c.fillStyle=c1;c.fillRect(0,0,w,h);c.fillStyle=c2;c.textAlign='center';c.textBaseline='middle';const q=String(teks||'').slice(0,28).toUpperCase();let f=h*.62;c.font=`900 ${f}px Inter`;f=Math.min(f,f*w*.9/Math.max(1,c.measureText(q).width));c.font=`900 ${f}px Inter`;c.fillText(q,w/2,h/2)});
const hx=n=>'#'+new T.Color(n).getHexString();
// perabot siap pakai: [lebar,tinggi,dalam alami, pembuat(grup,warna,warna2,acak,data)]
const PB={
 rumah:[6,6.4,5,(G,a,b,r)=>{btk(G,'kotak',5.4,3.8,4.6,a);btk(G,'atap',6.4,2.6,5.4,b,0,3.8,0);btk(G,'kotak',1.2,2.2,.12,redup(b,.6),0,0,2.33);btk(G,'bola',.14,.14,.14,0xffd36b,.4,1,2.44);for(const s of[-1,1]){btk(G,'kotak',1.25,1.25,.1,0xffffff,s*1.75,1.35,2.32);btk(G,'kotak',1,1,.1,winM,s*1.75,1.47,2.35);btk(G,'kotak',.07,1,.12,0xffffff,s*1.75,1.47,2.37);btk(G,'kotak',1.4,.22,.35,redup(b,.8),s*1.75,1.1,2.45)}btk(G,'kotak',.7,1.5,.7,redup(a,.75),1.7,4.6,-.6);btk(G,'kotak',1.8,.16,.9,0xcfc8bd,0,0,2.7)}],
 gedung:[5,13,5,(G,a,b,r)=>{btk(G,'kotak',5,12.4,5,a);btk(G,'kotak',5.3,.5,5.3,b,0,12.3,0);for(let i=0;i<7;i++)for(let j=0;j<3;j++)btk(G,'kotak',.95,1.05,.08,r()<.75?winM:mat(0x3d4b66),-1.55+j*1.55,1.9+i*1.45,2.5,{bayang:false});btk(G,'kotak',1.5,1.6,.14,redup(b,.6),0,0,2.5)}],
 toko:[6,5,4,(G,a,b,r,q)=>{btk(G,'kotak',6,4.2,4,a);btk(G,'kotak',6.2,.3,4.2,redup(a,.8),0,4.2,0);btk(G,'kotak',3.4,1.9,.1,winM,-.9,.9,2);btk(G,'kotak',1.2,2.5,.1,redup(b,.6),1.9,0,2);for(let i=0;i<8;i++)btk(G,'kotak',.75,.1,1.3,i%2?0xffffff:b,-2.62+i*.75,2.85,2.5,{rx:.35});const m=new T.Mesh(new T.PlaneGeometry(4.8,.95),mat(0xffffff,{map:tulisan(q.teks||'TOKO',hx(b),'#ffffff',1024,200)}));m.position.set(0,3.75,2.06);G.add(m)}],
 pohon:[3.2,5,3.2,(G,a,b,r)=>{btk(G,'tabung',.5,2.4,.5,b);for(const[x,y,z,s]of[[0,2.9,0,2.4],[-.85,2.3,.2,1.7],[.85,2.4,.1,1.7],[.1,2.2,.8,1.5],[0,2.4,-.8,1.6]]){const m=btk(G,'batu',s,s*.92,s,campurW(a,0xffffff,r()*.14),x,y-.2,z);m.rotation.y=r()*6}}],
 pinus:[2.8,5.6,2.8,(G,a,b)=>{btk(G,'tabung',.42,1.3,.42,b);for(let i=0;i<4;i++)btk(G,'kerucut',2.8-i*.55,1.9-i*.15,2.8-i*.55,campurW(a,0xffffff,i*.06),0,1+i*1.05,0)}],
 palem:[4,5.6,4,(G,a,b)=>{for(let i=0;i<6;i++)btk(G,'tabung',.46-i*.03,.95,.46-i*.03,i%2?b:redup(b,.85),Math.sin(i*.28)*.5,i*.8,0);for(let i=0;i<8;i++){const P=new T.Group();P.position.set(.5,5.1,0);P.rotation.y=i*Math.PI/4;G.add(P);const m=btk(P,'bola',2.3,.14,.6,a,1,-.1,0);m.rotation.z=-.42}for(let i=0;i<3;i++)btk(G,'bola',.4,.4,.4,0x6b4526,.5+Math.cos(i*2.1)*.3,4.65,Math.sin(i*2.1)*.3)}],
 semak:[2,1.1,1.2,(G,a,b,r)=>{for(const[x,s]of[[-.55,.95],[0,1.2],[.55,.9]])btk(G,'batu',s,s*.9,s,campurW(a,0xffffff,r()*.14),x,-.06,0)}],
 bunga:[.5,.95,.5,(G,a,b)=>{btk(G,'tabung',.07,.65,.07,0x4f9a4a);for(let i=0;i<5;i++){const t=i*1.257;btk(G,'bola',.22,.22,.1,a,Math.cos(t)*.15,.58+Math.sin(t)*.15,0)}btk(G,'bola',.17,.17,.15,b,0,.6,.03)}],
 lampu_jalan:[1,4.6,1,(G,a,b)=>{btk(G,'tabung',.5,.25,.5,a);btk(G,'tabung',.16,3.9,.16,a);btk(G,'kotak',.55,.7,.55,b,0,3.8,0,{nyala:1});btk(G,'piramida',.85,.4,.85,a,0,4.45,0)}],
 pagar:[4,1.2,.2,(G,a)=>{for(let i=0;i<8;i++){btk(G,'kotak',.3,1,.1,a,-1.75+i*.5,0,0);btk(G,'piramida',.3,.2,.1,a,-1.75+i*.5,.98,0)}for(const y of[.3,.72])btk(G,'kotak',4,.13,.08,a,0,y,-.08)}],
 bangku:[2.6,1.2,.8,(G,a,b)=>{btk(G,'kotak',2.6,.12,.8,a,0,.5,0);btk(G,'kotak',2.6,.55,.1,a,0,.72,-.36);for(const s of[-1,1])btk(G,'kotak',.14,.5,.7,b,s*1.05,0,0)}],
 meja:[2.6,1.2,1.4,(G,a,b)=>{btk(G,'kotak',2.6,.14,1.4,a,0,1.06,0);for(const s of[-1,1])for(const q of[-1,1])btk(G,'kotak',.16,1.06,.16,b,s*1.12,0,q*.54)}],
 kursi:[1,1.8,1,(G,a,b)=>{btk(G,'kotak',1,.14,1,a,0,.75,0);btk(G,'kotak',1,1,.12,a,0,.85,-.44);for(const s of[-1,1])for(const q of[-1,1])btk(G,'kotak',.12,.75,.12,b,s*.42,0,q*.42)}],
 rak:[3,3.6,.8,(G,a,b,r)=>{btk(G,'kotak',3,3.6,.1,redup(a,.7),0,0,-.35);for(const s of[-1,1])btk(G,'kotak',.14,3.6,.8,a,s*1.43,0,0);const W_=[b,0xe5645a,0x4f8fe0,0xf2c14b,0x5fb87a,0xa678d8];for(let i=0;i<4;i++){btk(G,'kotak',2.9,.12,.8,a,0,i*1.14,0);if(i<3){let x=-1.25;while(x<1.15){const w=.14+r()*.16;btk(G,'kotak',w,.6+r()*.3,.5,W_[Math.floor(r()*6)],x+w/2,i*1.14+.12,0);x+=w+.03}}}}],
 lemari:[2.2,3.8,1,(G,a,b)=>{btk(G,'kotak',2.2,3.8,1,a);for(const s of[-1,1]){btk(G,'kotak',.95,3.2,.08,campurW(a,0xffffff,.18),s*.52,.3,.5);btk(G,'bola',.14,.14,.14,b,s*.14,1.8,.58)}}],
 kasur:[2.6,1.7,4,(G,a,b)=>{btk(G,'kotak',2.6,.5,4,b);btk(G,'kotak',2.4,.4,3.7,0xffffff,0,.45,0);btk(G,'kotak',2.5,.28,2.5,a,0,.68,.65);btk(G,'kotak',1.7,.3,.7,0xffffff,0,.85,-1.35);btk(G,'kotak',2.6,1.7,.2,b,0,0,-1.95)}],
 sofa:[3.4,1.7,1.4,(G,a,b)=>{btk(G,'kotak',3.4,.6,1.4,a,0,.15,0);btk(G,'kotak',3.4,1.3,.4,a,0,.4,-.5);for(const s of[-1,1]){btk(G,'kotak',.4,1,1.4,a,s*1.5,.15,0);btk(G,'kotak',1.25,.25,.95,campurW(a,0xffffff,.2),s*.65,.72,.15)}btk(G,'kotak',.6,.6,.2,b,-.95,.9,-.1,{rz:.3})}],
 jendela:[2.4,2.4,.2,(G,a,b)=>{btk(G,'kotak',2.4,2.4,.12,a);btk(G,'kotak',2,2,.1,bhn(b,1),0,.2,.05,{bayang:false});btk(G,'kotak',.1,2,.12,a,0,.2,.08);btk(G,'kotak',2,.1,.12,a,0,1.15,.08)}],
 pintu:[1.9,3.4,.3,(G,a,b)=>{btk(G,'kotak',1.9,3.4,.2,b);btk(G,'kotak',1.5,3.1,.2,a,0,0,.06);for(const y of[.4,1.75])btk(G,'kotak',1,1.05,.08,redup(a,.85),0,y,.15);btk(G,'bola',.18,.18,.18,0xffd36b,.52,1.5,.24)}],
 papan:[3.4,2.8,.3,(G,a,b,r,q)=>{for(const s of[-1,1])btk(G,'kotak',.16,1.7,.16,redup(a,.7),s*1.2,0,-.05);btk(G,'kotak',3.4,1.3,.16,redup(a,.8),0,1.5,0);const m=new T.Mesh(new T.PlaneGeometry(3.2,1.1),mat(0xffffff,{map:tulisan(q.teks,hx(a),hx(b))}));m.position.set(0,2.15,.09);G.add(m)}],
 awan:[4,1.6,1.6,(G,a)=>{for(const[x,y,s]of[[-1.2,0,1.3],[-.3,.15,1.75],[.7,.1,1.5],[1.4,0,1]])btk(G,'bola',s,s*.85,s,bhn(a,0),x,y,0,{bayang:false})}],
 gunung:[18,11,12,(G,a,b)=>{btk(G,'kerucut',18,11,12,mat(a,{flatShading:true}),0,0,0,{bayang:false});btk(G,'kerucut',5.6,3.45,3.75,mat(b,{flatShading:true}),0,7.6,0,{bayang:false})}],
 batu_besar:[2,1.5,1.7,(G,a)=>{btk(G,'batu',2,1.5,1.7,a,0,-.15,0);btk(G,'batu',1,.75,.9,redup(a,.88),.95,-.08,.35)}],
 tenda:[4.4,4.4,4,(G,a,b)=>{for(const s of[-1,1])for(const q of[-1,1])btk(G,'tabung',.14,2.7,.14,0xffffff,s*1.95,0,q*1.7);btk(G,'piramida',4.4,1.6,4,a,0,2.7,0);for(let i=0;i<8;i++)btk(G,'kotak',.55,.5,.08,i%2?b:a,-1.93+i*.55,2.3,1.95)}],
 mobil:[2.2,1.7,4,(G,a,b)=>{btk(G,'kotak',2.1,.75,4,a,0,.35,0);btk(G,'kotak',1.8,.7,2,b,0,1.05,-.15);for(const s of[-1,1])for(const q of[-1.2,1.2]){const w=btk(G,'tabung',.75,.35,.75,0x23242c,s*.95,.2,q);w.rotation.z=Math.PI/2}for(const s of[-1,1])btk(G,'bola',.35,.35,.15,0xfff3c0,s*.7,.6,2,{nyala:1})}],
 layar:[3.6,2.4,.3,(G,a,b,r,q)=>{btk(G,'kotak',3.6,2.2,.2,a);const m=new T.Mesh(new T.PlaneGeometry(3.3,1.9),new T.MeshBasicMaterial({map:tulisan(q.teks,hx(b),'#ffffff',1024,590),toneMapped:false}));m.position.set(0,1.1,.12);G.add(m)}],
 kolam:[4,.12,3,(G,a,b)=>{btk(G,'tabung',4,.1,3,b,0,0,0);btk(G,'tabung',3.6,.12,2.6,mat(a,{roughness:.15,metalness:.2}),0,0,0)}],
 karpet:[4,.05,3,(G,a,b)=>{btk(G,'kotak',4,.04,3,b);btk(G,'kotak',3.6,.06,2.6,a)}],
 jalan:[4,.05,40,(G,a,b)=>{btk(G,'kotak',4,.04,40,a);for(let i=0;i<14;i++)btk(G,'kotak',.16,.06,1.5,b,0,0,-18.5+i*2.85)}]};
const LANTAI=['kolam','karpet','jalan'];
function elemen(P,q,i,bebas){const pb=PB[q.jenis],a=HEX(q.warna,0xd8c8b0),b=HEX(q.warna2,0x8a5a3c),n=Math.max(1,Math.min(20,q.ulang|0||1)),out_=[];
 const L_=ANG(q.l,0,0,80)||(pb?pb[0]:1),T_=ANG(q.t,0,0,40)||(pb?pb[1]:1),D_=ANG(q.d,0,0,80)||(pb?pb[2]:1);
 for(let k=0;k<n;k++)for(const s of q.cermin?[1,-1]:[1]){const G=new T.Group(),r=RK(i*97+k*13+(s>0?1:5));if(pb){pb[3](G,a,b,r,q);const sama=!q.l&&!q.d&&q.t?T_/pb[1]:0;G.scale.set(sama||L_/pb[0],sama||T_/pb[1],sama||D_/pb[2])}else btk(G,q.jenis,L_,T_,D_,a,0,0,0,{nyala:q.nyala});
  let x=s*(ANG(q.x)+k*ANG(q.jarakX,0)),y=ANG(q.y,0,-3,40),z=ANG(q.z,0,-60,12)+k*ANG(q.jarakZ,0);const lg=Math.abs(Math.sin(ANG(q.putar,0,-360,360)*DG))>.7?D_:L_,dl=lg==L_?D_:L_;
  // jangan menutupi tokoh atau kamera: yang tinggi di area tampil didorong ke belakang
  if(!bebas&&!LANTAI.includes(q.jenis)&&T_>.3&&y<3.4&&Math.abs(x)-lg/2<2.3&&z+dl/2>-1.9){if(z>-1.9||Math.abs(x)<2.3)z=-2.2-dl/2}
  if(!bebas&&z+dl/2>3&&Math.abs(x)-lg/2<5.2&&T_>.3)z=2-dl/2;
  G.position.set(x,y,z);G.rotation.set(0,ANG(q.putar,0,-360,360)*DG*s,ANG(q.miring,0,-360,360)*DG*s);P.add(G);out_.push(G)}return out_}
const SUASANA={siang:[1.3,0xfff1d0,2.6,[6,15,10]],senja:[1.15,0xffca90,2.3,[-8,9,10]],malam:[1.1,0xb8c8ff,1.6,[-5,14,10]],badai:[1.05,0xcdb8ff,1.5,[-6,14,10]],ajaib:[1.25,0xffe0ff,2.1,[5,14,9]]};
const kubahM=(a,b)=>new T.MeshBasicMaterial({side:T.BackSide,fog:false,toneMapped:false,depthWrite:false,map:tex(8,512,c=>{const g_=c.createLinearGradient(0,0,0,512);g_.addColorStop(0,a);g_.addColorStop(.47,b);g_.addColorStop(1,b);c.fillStyle=g_;c.fillRect(0,0,8,512)})});
let setB=[],bendaB={};
const hancur=G=>{S.remove(G);G.traverse(m=>{if(m.geometry){m.geometry.dispose();for(const x of[].concat(m.material))if(x!==winM){x.map?.dispose();x.dispose()}}})};
function buatTempat(q){const G=new T.Group(),su=SUASANA[q.suasana]||SUASANA.siang,l1=HEX(q.langit,0x7cc8f5),l2=HEX(q.cakrawala,0xdff3ff),tn=HEX(q.tanah,0x7dbb5e);S.add(G);setB.push(G);
 if(q.ruangan){const w=HEX(q.dinding,0xf0e0c4),lis=redup(w,.72);btk(G,'kotak',14,.2,30,tn,0,-.2,6);for(let i=0;i<8;i++)btk(G,'kotak',.04,.02,30,redup(tn,.88),-5.6+i*1.6,-.005,6,{bayang:false});
  btk(G,'kotak',14,8,.3,w,0,0,-6.2,{bayang:false});for(const s of[-1,1]){btk(G,'kotak',.3,8,30,redup(w,.93),s*5.6,0,6,{bayang:false});btk(G,'kotak',.12,.4,30,lis,s*5.4,0,6,{bayang:false})}btk(G,'kotak',14,.4,.12,lis,0,0,-6,{bayang:false});btk(G,'kotak',14,.25,30,campurW(w,0xffffff,.45),0,8,6,{bayang:false})}
 else{const g_=new T.Mesh(new T.CircleGeometry(95,48),mat(tn,{roughness:.95}));g_.rotation.x=-Math.PI/2;g_.position.y=-.02;g_.receiveShadow=true;G.add(g_);const k=new T.Mesh(new T.SphereGeometry(98,32,24),kubahM(hx(l1),hx(l2)));k.renderOrder=-5;G.add(k)}
 (q.isi||[]).slice(0,40).forEach((x,i)=>elemen(G,q.ruangan?{...x,z:Math.max(-5.8,ANG(x.z)),x:Math.max(-5.2,Math.min(5.2,ANG(x.x)))}:x,i));
 G.visible=false;const mood='x_'+setB.length,nyala=['malam','badai'].includes(q.suasana);M[mood]=[q.ruangan?HEX(q.dinding,0xf0e0c4):l2,su[0],su[1],su[2],su[3],0];
 return{set:G,mood,glow:nyala||q.suasana=='ajaib'?1:0,bintang:q.suasana=='malam'&&!q.ruangan,lampu:nyala||q.suasana=='senja',terang:!nyala}}
function buatBenda(q){const G=new T.Group(),I=new T.Group();G.add(I);(q.isi||[]).slice(0,24).forEach((x,i)=>elemen(I,x,i,1));const b=new T.Box3().setFromObject(I),s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());
 const mk=q.letak=='tangan'?.95:q.letak=='belakang'?4.5:q.letak=='melayang'?1.5:1.25,k=mk/Math.max(.01,s.x,s.y,s.z);I.position.set(-c.x*k,-b.min.y*k,-c.z*k);I.scale.setScalar(k);G.visible=false;G.letak=q.letak;G.tg=s.y*k;S.add(G);return G}
const tampilBenda=(G,t,x,z,n)=>{const l=G.letak,m=1+.25*Math.exp(-t*7)*Math.cos(t*20);if(l=='tangan'){at(G,x,1.55-G.tg*.25,z+1.0,m);return}if(l=='belakang')return at(G,0,0,-4.2,1);if(l=='melayang')return at(G,0,3.3+S_(now*2)*.12,z-.6,m,now*.9);at(G,n%2?.78:0,0,z+(n%2?.85:1.15),m)};
function pasangHiasan(p,a){(a||[]).slice(0,14).forEach((q,i)=>{const tp=q.tempel||'kepala',P={kepala:p.hd,tangan_kanan:p.RA.lo,tangan_kiri:p.LA.lo}[tp]||p.b||p.children[0],o={kepala:[0,0,0],badan:[0,0,0],punggung:[0,0,-.33],tangan_kanan:[0,-.62,0],tangan_kiri:[0,-.62,0]}[tp]||[0,0,0];
 for(const s of q.cermin?[1,-1]:[1]){const l=ANG(q.l,.2,.01,4)||.2,t=ANG(q.t,.2,.01,4)||.2,d=ANG(q.d,.2,.01,4)||.2;btk(P,geo[q.jenis]?q.jenis:'kotak',l,t,d,HEX(q.warna,0xffd43b),o[0]+s*ANG(q.x,0,-3,3),o[1]+ANG(q.y,0,-3,4),o[2]+ANG(q.z,0,-3,3),{nyala:q.nyala,ry:ANG(q.putar,0,-360,360)*DG*s,rz:ANG(q.miring,0,-360,360)*DG*s})}})}
