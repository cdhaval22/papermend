import os,io,gzip,base64,json,sys
from fontTools import subset
from fontTools.ttLib import TTFont
X="ex/%s/package/"
LS="/usr/share/fonts/truetype/liberation/";CX="/usr/share/fonts/truetype/crosextra/"
import glob,re
RFN={"dancing-script","ibm-plex-mono","ibm-plex-sans","lato","libre-baskerville","lora","merriweather","playfair-display","pt-sans","pt-serif","raleway","source-sans-3","source-serif-4"}
# Carlito has a Reserved Font Name but is needed offline (Calibri look-alike): shipped unmodified (not trimmed).
# Liberation Sans Narrow 1.07 is GPL-2 with a font exception, so Archivo Narrow (OFL, same widths) replaces it.
WHOLE={"Carlito"}
def ex(fam,pre=None):
    fs=glob.glob(X%fam+"*/*.ttf")
    def pick(ws,it):
        for w in ws:
            for f in fs:
                m=re.search(r"_(\d00)[A-Za-z]*(_Italic)?\.ttf$",f)
                if m and m.group(1)==w and bool(m.group(2))==it: return f
        return "none"
    return [pick(["400","500","300"],False),pick(["700","600","800"],False),pick(["400","500","300"],True),pick(["700","600","800"],True)]
FAMS=[
 ("Carlito","Carlito (like Calibri)",[CX+"Carlito-Regular.ttf",CX+"Carlito-Bold.ttf",CX+"Carlito-Italic.ttf",CX+"Carlito-BoldItalic.ttf"]),
 ("Caladea","Caladea (like Cambria)",[CX+"Caladea-Regular.ttf",CX+"Caladea-Bold.ttf",CX+"Caladea-Italic.ttf",CX+"Caladea-BoldItalic.ttf"]),
 ("LibSans","Arimo (like Arial)",ex("arimo")),
 ("LibNarrow","Archivo Narrow (like Arial Narrow)",ex("archivo-narrow")),
 ("LibSerif","Tinos (like Times New Roman)",ex("tinos")),
 ("LibMono","Cousine (like Courier New)",ex("cousine")),
 ("Gelasio","Gelasio (like Georgia)",ex("gelasio","Gelasio")),
 ("Roboto","Roboto",ex("roboto","Roboto")),
 ("OpenSans","Open Sans",ex("open-sans","OpenSans")),
 ("Montserrat","Montserrat",ex("montserrat","Montserrat")),
 ("Poppins","Poppins",ex("poppins","Poppins")),
 ("Inter","Inter",ex("inter","Inter")),
 ("NotoSans","Noto Sans",ex("noto-sans","NotoSans")),
 ("DejaVuSans","DejaVu Sans (like Verdana)",["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans-BoldOblique.ttf"]),
]
import json as _j
API={a["family"]:a for a in _j.load(open("gfm/package/data/api-response.json"))}
for d in sorted(glob.glob("ex/*")):
    n=d.split("/")[-1]
    if n in ("arimo","barlow","cabin","josefin-sans","mulish","titillium-web","roboto-mono","ibm-plex-serif","crimson-text","quicksand","rubik"): continue
    if n in ("gelasio","roboto","open-sans","lato","montserrat","poppins","inter","noto-sans","source-sans-3","merriweather","arimo","tinos","cousine","archivo-narrow"): continue
    # Licence: fonts with Reserved Font Names may not be shipped trimmed under their own name (OFL 1.1 condition 3),
    # and Ubuntu uses the Ubuntu Font Licence. These are downloaded unmodified when a document needs them instead.
    if n in RFN or n=="ubuntu": continue
    fam=next((k for k in API if k.lower().replace(" ","-")==n),None)
    if not fam: print("no api name",n);continue
    FAMS.append((fam.replace(" ",""),fam+(" (like Garamond)" if fam=="EB Garamond" else " (like Comic Sans)" if fam=="Comic Neue" else " (like Franklin Gothic)" if fam=="Libre Franklin" else " (like Futura)" if fam=="Jost" else ""),ex(n)))
# WinAnsi (cp1252) characters
chars=set()
for b in range(0x20,0x100):
    try: chars.add(ord(bytes([b]).decode("cp1252")))
    except: pass
chars|={0xa0}
opts=subset.Options();opts.layout_features=[];opts.hinting=False;opts.name_IDs=[0,1,2,3,4,5,6,13,14];opts.notdef_outline=True;opts.drop_tables+=["DSIG","GPOS","GSUB","GDEF","kern","STAT","fvar","gvar","HVAR","MVAR","avar"]
out={};tot=0
for key,label,files in FAMS:
    arr=[]
    for f in files:
        if not os.path.exists(f): arr.append(None);continue
        if key in WHOLE: d=open(f,"rb").read(); arr.append(base64.b64encode(gzip.compress(d,9)).decode());tot+=len(arr[-1]);continue
        ft=TTFont(f);s=subset.Subsetter(opts);s.populate(unicodes=chars);s.subset(ft);b=io.BytesIO();ft.save(b);d=b.getvalue()
        arr.append(base64.b64encode(gzip.compress(d,9)).decode());tot+=len(arr[-1])
    fam0=label.split(" (")[0].replace("Liberation Sans Narrow","x").strip()
    c=API.get(fam0,{}).get("category") if 'API' in globals() else None
    c={"sans-serif":"Sans","serif":"Serif","monospace":"Mono","display":"Display","handwriting":"Handwriting"}.get(c) or ("Mono" if "Mono" in label or "Courier" in label else "Serif" if any(x in label for x in ("Serif","Caladea","Gelasio")) else "Sans")
    out[key]={"n":label,"c":c,"f":arr}
    pass#print(key, [round(len(a)/1024) if a else None for a in arr])
print("total b64 KB",tot//1024)
json.dump(out,open(sys.argv[1] if len(sys.argv)>1 else "fonts.json","w"))
