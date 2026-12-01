# v21 fonts: built-in look-alikes, mocked Google download, own font file, picker, remembered downloads
exec(open('/mnt/user-data/outputs/source/tests/t_p2.py').read().split("\nasync def main():")[0])
import json,glob,re,base64
FT=W2+"ft/";F=O+"font-test.pdf";URL="http://127.0.0.1:8765/cur.html"
V1=json.load(open(FT+"gfm/package/data/google-fonts-v1.json"))
LOCAL={}  # ttf url -> local file
def css_for(fam):
    fid=fam.lower().replace(" ","");v=V1.get(fid) or V1.get(fam.lower().replace(" ","-"));out=""
    for w,ss in v["variants"].items():
        for sty,subs in ss.items():
            u=subs.get("latin",{}).get("url");
            if not u: continue
            out+=f"/* latin */\n@font-face {{\n  font-family: '{fam}';\n  font-style: {sty};\n  font-weight: {w};\n  src: url({u['woff2']}) format('woff2');\n}}\n"
            pk=fam.lower().replace(" ","-");nm=re.compile(rf"_{w}[A-Za-z]*{'_Italic' if sty=='italic' else ''}\.ttf$")
            c=[f for f in glob.glob(FT+f"ex/{pk}/package/*/*.ttf") if nm.search(f)]
            c and LOCAL.__setitem__(u["truetype"],c[0])
    return out
CSS={"Barlow":css_for("Barlow"),"Montserrat":css_for("Montserrat")}
hits=[]
async def route(r):
    u=r.request.url;hits.append(u)
    if "fonts.googleapis.com/css" in u:
        fam=re.search(r"family=([^:&]+)",u).group(1).replace("+"," ")
        return await r.fulfill(status=200,body=CSS.get(fam,""),headers={"content-type":"text/css","access-control-allow-origin":"*"})
    if u in LOCAL: return await r.fulfill(status=200,body=open(LOCAL[u],"rb").read(),headers={"content-type":"font/ttf","access-control-allow-origin":"*"})
    return await r.fulfill(status=404,body="",headers={"access-control-allow-origin":"*"})
def fonts_of(f):
    out={}
    for l in runs(f).splitlines():
        t=l[:66].strip();m=re.findall(r"\[([^ \]]+) [\d.]+",l);out[t]=m
    return out
async def open_it(p):
    br=await p.chromium.launch();ctx=await br.new_context(viewport={"width":1100,"height":1100});pg=await ctx.new_page()
    pg.on("pageerror",lambda e:print("PAGEERR",str(e)[:200]))
    await ctx.route(re.compile(r"https://fonts\.(googleapis|gstatic)\.com/.*"),route)
    await pg.add_init_script(STUB);await pg.goto(URL);await pg.wait_for_function("window.__fontsReady===true",timeout=30000)
    return br,pg
async def edit_line(pg,i,add=" QXZ"):
    await click_pdf(pg,62,98+i*40);await pg.wait_for_timeout(500)
    await pg.keyboard.press("End");await pg.keyboard.type(add);await pg.wait_for_timeout(200)
async def main():
    async with async_playwright() as p:
        br,pg=await open_it(p)
        n=await pg.evaluate("__fonts.list().length");cat=await pg.evaluate("__fonts.catalog()");print("1 built-in fonts:",n,"catalogue:",cat,OK(n>=40 and cat>1500))
        await pg.set_input_files("#file",F);await pg.wait_for_selector("#viewer:not([hidden])");await pg.wait_for_timeout(1500);await mode(pg,"edit")
        for i in range(7):
            await edit_line(pg,i)
            if i in (4,5): await pg.wait_for_timeout(1500)  # download starts when the editor opens
            await pg.keyboard.press("Enter");await pg.wait_for_timeout(1300)
        print("   status:",await st(pg))
        # new text with a built-in font picked from the menu
        await click_pdf(pg,60,500);await pg.wait_for_timeout(400);await pg.select_option("#fam","Lora");await pg.keyboard.type("Lora new text QXZ");await pg.keyboard.press("Control+Enter");await pg.wait_for_timeout(1200)
        # your own font file
        await click_pdf(pg,60,540);await pg.wait_for_timeout(400)
        await pg.set_input_files("input[type=file][accept^='.ttf']",glob.glob(FT+"ex/quicksand/package/400Regular/*.ttf")+glob.glob(FT+"ex/quicksand/package/700Bold/*.ttf"));await pg.wait_for_timeout(800)
        print("   own font chosen in menu:",await pg.evaluate("document.querySelector('#fam').value"))
        await pg.keyboard.type("Quicksand own font QXZ");await pg.keyboard.press("Control+Enter");await pg.wait_for_timeout(1200)
        f=await save(pg,"fonts1");FF=fonts_of(f)
        for k,v in FF.items(): print("  ",k[:40].ljust(42),v)
        g=lambda s:next((v for k,v in FF.items() if k.startswith(s)),[])
        print("2 Calibri -> Carlito:",OK(g("Calibri body")[0].startswith("Carlito") and "Bold" not in g("Calibri body")[0]),"| bold:",OK(g("Calibri bold")==["Carlito-Bold"]))
        print("3 Arial -> Liberation Sans:",OK(g("Arial line")[0].startswith("LiberationSans")),"| Verdana -> DejaVu:",OK(g("Verdana")[0].startswith("DejaVuSans")),"| Georgia -> Gelasio:",OK(g("Georgia")[0].startswith("Gelasio")))
        print("4 Barlow downloaded:",OK(g("Barlow")[0].startswith("Barlow")),"| Montserrat SemiBold downloaded:",OK("SemiBold" in g("Montserrat")[0]),g("Montserrat"))
        print("5 Lora from menu:",OK(g("Lora new")[0].startswith("Lora")),"| own Quicksand:",OK(g("Quicksand")[0].startswith("Quicksand")))
        print("   requests:",len(hits),[h.split("/")[2]+"/"+h.split("/")[-1][:30] for h in hits][:6])
        # picker
        await click_pdf(pg,60,600);await pg.wait_for_timeout(400)
        await pg.select_option("#fam","__more");await pg.wait_for_timeout(300)
        vis=await pg.evaluate("!document.querySelector('#fpk').hidden");await pg.fill("#fpq","barl");await pg.wait_for_timeout(200)
        rows=await pg.evaluate("[...document.querySelectorAll('#fpl .fpr')].map(b=>b.innerText.replace(/\\n/g,' | '))")
        print("6 picker opens:",OK(vis),"| search 'barl':",rows[:4])
        await pg.fill("#fpq","pacif");await pg.wait_for_timeout(200);print("   'pacif':",await pg.evaluate("[...document.querySelectorAll('#fpl .fpr')].map(b=>b.innerText.replace(/\\n/g,' | '))"))
        await pg.keyboard.press("Escape");await pg.wait_for_timeout(200);print("   picker closed, editor still open:",OK(await pg.evaluate("document.querySelector('#fpk').hidden && !document.querySelector('#inl').hidden")))
        # reload: downloads and own fonts remembered (no network needed)
        await pg.reload();await pg.wait_for_function("window.__fontsReady===true",timeout=30000);hits.clear()
        L=await pg.evaluate("__fonts.list().filter(f=>f.src!=='built-in').map(f=>f.label)");print("7 remembered after reload:",L,OK(any("Barlow" in x for x in L) and "Quicksand" in L))
        await br.close()
asyncio.run(main())
