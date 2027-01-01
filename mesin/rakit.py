"""Merakit mesin.js: dasar.js (tokoh, tempat, alat peraga) + umum.js (adegan dari data)."""
import re,subprocess
s=open('dasar.js').read();u=open('bangun.js').read()+open('umum.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
r("let burst=-1;let TM;",u+"\nlet burst=-1;let TM;")
# tempat dan benda buatan
r(".forEach(x=>x.visible=x===sh.set);reset3(time);",".forEach(x=>x.visible=x===sh.set);setB.forEach(x=>x.visible=x===sh.set);for(const k in bendaB)bendaB[k].visible=false;reset3(time);")
r("stars.visible=['night','fest'].includes(sh.mood);","stars.visible=!!sh.bintang||['night','fest'].includes(sh.mood);")
r("(sh.mood=='night'||sh.mood=='fest')?1.6:0;","(sh.lampu||sh.mood=='night'||sh.mood=='fest')?1.6:0;")
r("sh.mood=='day'||sh.mood=='dawn'?","sh.terang||sh.mood=='day'||sh.mood=='dawn'?")
# judul dari data, mengecil sendiri supaya muat
i=s.index("[['JANGAN',-90");j=s.index("g.restore()}",i)
s=s[:i]+"""(TM.judul||[]).forEach((q,k)=>{const b=TM.judul.length;let f=170;g.font=`900 ${f}px Inter`;f=Math.min(f,f*930/Math.max(1,g.measureText(q).width));g.font=`900 ${f}px Inter`;const y=(k-(b-1)/2)*165;g.lineWidth=34;g.strokeStyle='#14121c';g.strokeText(q,0,y);g.fillStyle=k%2?'#ffd43b':'#fff';g.fillText(q,0,y)});"""+s[j:]
r("['htawa','hibu'].includes(s.shot)","(s.adegan?.efek||[]).includes('kilat')")
# kualitas lebih ringan untuk pratinjau di HP
r("g.filter='none';g.globalAlpha=1;g.drawImage(R.domElement,0,0);","g.setTransform(1,0,0,1,0,0);g.filter='none';g.globalAlpha=1;g.drawImage(R.domElement,0,0,out.width,out.height);g.setTransform(Q_,0,0,Q_,0,0);")
r("if(sh.glow){g.save()","if(sh.glow&&!RINGAN){g.save()")
r("document.body.append(out);","(document.getElementById('panggung')||document.body).append(out);")
# adegan contoh lama tidak dipakai aplikasi
s=re.sub(r"(?m)^\w+:\{.*f\(t,u\)\{.*\}\},?$","",s)
s=re.sub(r"(for\(const k of)(\[[^\]]*\])(\)(?=[^\n]*SH\[k\]))",r"\1 \2.filter(k=>SH[k])\3",s)
open('mesin.src.js','w').write(s)
subprocess.run(['npx','esbuild','mesin.src.js','--bundle','--minify','--outfile=../server/statis/mesin.js','--log-level=warning'],check=True)
