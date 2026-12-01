import * as m from "mupdf"; import fs from "fs";
const d=m.Document.openDocument(fs.readFileSync(process.argv[2]),"application/pdf"), out={pages:[]};
for(let i=0;i<d.countPages();i++){const p=d.loadPage(i);let imgs=0;p.run(new m.Device({fillImage(){imgs++}}),m.Matrix.identity);
 out.pages.push({links:p.getLinks().map(l=>[l.getBounds().map(Math.round),l.getURI()]),annots:p.getAnnotations().filter(a=>a.getType()!=="Widget").map(a=>[a.getType(),a.getBounds().map(Math.round),a.getContents()]),
  widgets:p.getWidgets().map(w=>[w.getFieldType(),w.getName(),w.getValue(),(()=>{try{return w.getObject().get("AS").asName()}catch{return null}})()]),imgs});}
console.log(JSON.stringify(out));
