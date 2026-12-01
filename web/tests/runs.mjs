// node runs.mjs file.pdf [page]  -> each text line with its font runs
import * as mupdf from "mupdf";import fs from "fs";
const d=mupdf.Document.openDocument(fs.readFileSync(process.argv[2]),"application/pdf"),pg=d.loadPage(+(process.argv[3]||0));let cur;const lines=[];
pg.toStructuredText("preserve-whitespace").walk({beginLine(){cur={t:"",c:[]}},onChar(ch,o,fo,sz,q,col){cur.t+=ch;cur.c.push([ch,fo.getName().replace(/^[A-Z]{6}\+/,""),Math.round(sz*10)/10,col.map(v=>Math.round(v*100)/100).join(",")])},endLine(){if(cur.t.trim())lines.push(cur)}});
for(const l of lines){const r=[];for(const c of l.c){const k=c.slice(1).join("|"),x=r[r.length-1];if(x&&x.k===k)x.t+=c[0];else r.push({k,t:c[0]})}
 console.log(l.t.trim().slice(0,64).padEnd(66),"=>",r.filter(x=>x.t.trim()).map(x=>`[${x.k.split("|")[0]} ${x.k.split("|")[1]}${x.k.split("|")[2]!=="0,0,0"&&x.k.split("|")[2]?" c="+x.k.split("|")[2]:""}: ${x.t.trim().slice(0,24)}]`).join(" "))}
