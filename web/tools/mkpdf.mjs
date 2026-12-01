import * as m from "mupdf"; import fs from "fs";
const L=JSON.parse(fs.readFileSync("ft/sub/list.json")), d=new m.PDFDocument(), R=d.newDictionary(), F=d.newDictionary(); R.put("Font",F);
let cs="BT 0 g /H 16 Tf 50 740 Td (Font matching test: edit each line and type new letters like QXZ) Tj ET\n"; F.put("H",d.addSimpleFont(new m.Font("Helvetica"),"Latin"));
L.forEach(([n,t],i)=>{F.put("F"+i,d.addSimpleFont(new m.Font("ABCDEF+"+n,fs.readFileSync("ft/sub/"+n+".ttf")),"Latin")); cs+=`BT /F${i} 14 Tf 50 ${690-i*40} Td (${t}) Tj ET\n`;});
d.insertPage(-1,d.addPage([0,0,612,792],0,R,cs)); fs.writeFileSync(process.argv[2], d.saveToBuffer("compress").asUint8Array());
