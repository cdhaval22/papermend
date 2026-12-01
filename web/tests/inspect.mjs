// node inspect.mjs file.pdf [password] -> JSON summary of the saved file
import * as mupdf from "mupdf";import fs from "fs";
const d=mupdf.Document.openDocument(fs.readFileSync(process.argv[2]),"application/pdf");const out={enc:d.needsPassword()};
if(out.enc){out.auth=d.authenticatePassword(process.argv[3]||"")>0;if(!out.auth){console.log(JSON.stringify(out));process.exit()}}
out.pages=d.countPages();out.title=d.getMetaData("info:Title");out.p=[];
for(let i=0;i<out.pages;i++){const pg=d.loadPage(i);let im=0;try{pg.run(new mupdf.Device({fillImage(){im++}}),mupdf.Matrix.identity)}catch{}
 out.p.push({b:pg.getBounds().map(Math.round),text:pg.toStructuredText().asText().replace(/\s+/g," ").trim(),annots:pg.getAnnotations().map(a=>a.getType()),widgets:pg.getWidgets().map(w=>w.getName()+"="+w.getValue()),images:im})}
console.log(JSON.stringify(out));
