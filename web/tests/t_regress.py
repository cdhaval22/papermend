# python3 t_regress.py PART   (a: text+tables, b: images/select/markup/redact, c: forms/pages/save, d: OCR + real PDFs)
import json,subprocess
exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
SP="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/";W=SP+"w/"
U="/mnt/user-data/uploads/";O="/mnt/user-data/outputs/"
def insp(f,pw=""): return json.loads(subprocess.run(["node",W+"inspect.mjs",f,pw],capture_output=True,text=True,cwd=W).stdout)
js=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s)
async def drag(pg,a,b,steps=8):
    X,Y=await at(pg,*a);X2,Y2=await at(pg,*b);await pg.mouse.move(X,Y);await pg.mouse.down();await pg.mouse.move(X2,Y2,steps=steps);await pg.mouse.up();await pg.wait_for_timeout(1600)
async def st(pg): return (await pg.inner_text("#st"))[:60]
async def part_a(p):
    br,pg=await fresh(p,O+"test-suite.pdf");await mode(pg,"edit")
    await click_pdf(pg,60,85);await pg.wait_for_timeout(400);await pg.keyboard.press("End");await pg.keyboard.type(" EDITED");await pg.keyboard.press("Enter");await pg.wait_for_timeout(1600)
    await mode(pg,"add");await click_pdf(pg,60,610);await pg.wait_for_timeout(400);await pg.keyboard.type("UNDERLINED NEW");await js(pg,"#itb .tg[title^=Underline]");await js(pg,"#itb .tg[title^=Bold]");await js(pg,"#apply");await pg.wait_for_timeout(1600)
    await mode(pg,"move");await drag(pg,(70,606),(70+80,606+30))
    await mode(pg,"find");await pg.fill("#fq","Invoice");await pg.fill("#fr","Bill");await js(pg,"#fall");await pg.wait_for_timeout(1800);r1=await st(pg)
    await js(pg,"#next");await pg.wait_for_timeout(1500);await mode(pg,"rows");await pg.wait_for_timeout(300);n0=await pg.evaluate("document.querySelectorAll('.rw').length")
    await pg.locator(".rw").nth(5).click();await js(pg,"#rdel");await pg.wait_for_timeout(1800)
    await mode(pg,"rows");await pg.locator(".rw").nth(1).click();await js(pg,"#rdup");await pg.wait_for_timeout(1800)
    await mode(pg,"cols");await pg.locator(".rw").nth(2).click();await js(pg,"#cdel");await pg.wait_for_timeout(2000);r2=await st(pg)
    f=await save(pg,"reg_a");i=insp(f);t0,t1=i["p"][0]["text"],i["p"][1]["text"]
    print("A1 edit line:",OK("Regular Helvetica 11pt: edit this line (try changing the words). EDITED" in t0))
    print("A2 add bold underlined + move:",OK("UNDERLINED NEW" in t0))
    print("A3 replace all:",r1,OK("Invoice" not in t0 and "Bill number" in t0))
    print("A4 table rows: boxes",n0,"| dup row: 'Oct 14' x",t1.count("Oct 14"),OK(t1.count("Oct 14")==2),"| delete col 'Hours' gone:",OK("Hours" not in t1),r2)
    await br.close()
async def part_b(p):
    br,pg=await fresh(p,O+"test-suite.pdf")
    await mode(pg,"img");await pg.locator(".ib").first.click();await pg.wait_for_timeout(300);b=await pg.locator(".im").bounding_box()
    await pg.mouse.move(b["x"]+b["width"]/2,b["y"]+b["height"]/2);await pg.mouse.down();await pg.mouse.move(b["x"]+b["width"]/2-100,b["y"]+b["height"]/2+40,steps=6);await pg.mouse.up();await js(pg,"#iok");await pg.wait_for_timeout(1800);r1=await st(pg)
    await mode(pg,"select");await click_pdf(pg,80,104);await click_pdf(pg,80,120);await js(pg,"[data-a=r]");await pg.wait_for_timeout(1800);r2=await st(pg)
    await mode(pg,"draw");await js(pg,"#dp [data-t=pen]");await drag(pg,(300,60),(380,90));await js(pg,"#dp [data-t=hl]");await drag(pg,(42,132),(200,140))
    await js(pg,"#dp [data-t=rect]");await drag(pg,(330,300),(400,340));await js(pg,"#dp [data-t=chk]");await click_pdf(pg,250,520);await pg.wait_for_timeout(1200)
    await js(pg,"#next");await pg.wait_for_timeout(800);await js(pg,"#next");await pg.wait_for_timeout(1500)
    await mode(pg,"redact");await drag(pg,(38,175),(560,184));await js(pg,"#rda");await pg.wait_for_timeout(1800)
    f=await save(pg,"reg_b");i=insp(f);a0=i["p"][0]["annots"]
    print("B1 image moved:",r1,"| images on p1:",i["p"][0]["images"],OK(i["p"][0]["images"]==1))
    print("B2 select + align right:",r2)
    print("B3 mark up annots:",a0,OK(set(["Ink","Highlight","Square"])<=set(a0)))
    print("B4 redact phone/email gone:",OK("647-870" not in i["p"][2]["text"] and "Card: 4111" in i["p"][2]["text"]))
    await br.close()
async def part_c(p):
    br,pg=await fresh(p,O+"form-test.pdf");await mode(pg,"forms");await pg.wait_for_timeout(500)
    await pg.locator(".fb").nth(0).click();await pg.fill("#fmv","Dhaval Chaudhary");await js(pg,"#fma");await pg.wait_for_timeout(1400)
    await pg.locator(".fb").nth(4).click();await pg.wait_for_timeout(1200)
    await js(pg,"#fp [data-f=addtext]");await drag(pg,(40,600),(250,625))
    f=await save(pg,"reg_c1");i=insp(f);w=i["p"][0]["widgets"]
    print("C1 forms fill/toggle/add:",OK("full=Dhaval Chaudhary" in w and "news=Yes" in w and any(x.startswith("text1") for x in w)),len(w),"fields")
    await br.close()
    br,pg=await fresh(p,O+"test-suite.pdf");await js(pg,"#pages");await pg.wait_for_timeout(800)
    await pg.locator(".th").nth(1).locator("img").click();await js(pg,"#pg-rot");await pg.wait_for_timeout(900)
    await js(pg,"#pg-all");await js(pg,"#pg-all");await pg.locator(".th").nth(0).locator("img").click();await js(pg,"#pg-dup");await pg.wait_for_timeout(900)
    async with pg.expect_file_chooser() as fc: await js(pg,"#pg-ins")
    await (await fc.value).set_files(U+"New-Program-Development-Checklist.pdf");await pg.wait_for_timeout(2500)
    await js(pg,"#pg-wm");await pg.fill("#wmt","DRAFT");await js(pg,"#xo");await pg.wait_for_timeout(1800)
    await js(pg,"#pg-pn");await js(pg,"#xo");await pg.wait_for_timeout(1800);await js(pg,"#pgx")
    await js(pg,"#save");await pg.fill("#sfn","reg_c2");await pg.fill("#sttl","Regression");await pg.select_option("#spm","new");await pg.fill("#spw","abc");await js(pg,"#svg");await pg.wait_for_timeout(2500)
    s=await pg.evaluate("window.__saved");f=SP+"reg_c2.pdf";open(f,"wb").write(bytes(s["data"]));i=insp(f,"abc")
    print("C2 pages: count",i["pages"],OK(i["pages"]==8),"| one landscape (rotated) page:",OK(sum(1 for x in i["p"] if x["b"][2]>x["b"][3])==1))
    print("C3 watermark + numbers:",OK(all("DRAFT" in x["text"] for x in i["p"]) and "Page 8 of 8" in i["p"][7]["text"]))
    print("C4 password + title:",OK(i["enc"] and i["auth"] and i["title"]=="Regression"))
    await br.close()
async def part_d(p):
    br,pg=await fresh(p,U+"OCAI_Result.pdf");await js(pg,"#pages");await pg.wait_for_timeout(600);await js(pg,"#pg-ocr");await js(pg,"#oco")
    await pg.wait_for_selector("#ocp",state="hidden",timeout=200000);await pg.wait_for_timeout(1200);r=await st(pg);await js(pg,"#pgx")
    await mode(pg,"edit");await mode(pg,"find");await pg.fill("#fq","Adhocracy");await pg.wait_for_timeout(600);n=await pg.evaluate("document.querySelectorAll('.bx.mt').length")
    print("D1 OCR:",r[:40],"| find on scanned text highlights:",n,OK(n>=1));await br.close()
    for f in ["New-Program-Development-Checklist.pdf","Flexible_Operations.pdf","Improving_The_New_Program_Development_At_Mohawk_College.pdf"]:
        errs=[];br,pg=await fresh(p,U+f);pg.on("pageerror",lambda e:errs.append(str(e)[:100]))
        for m in ["edit","move","para","select","find","rows","cols","img","draw","forms","redact"]:
            await mode(pg,m);await pg.wait_for_timeout(200)
        await mode(pg,"edit");bx=await pg.evaluate("document.querySelectorAll('.bx').length")
        if bx:
            await pg.locator(".bx").nth(min(3,bx-1)).click();await pg.wait_for_timeout(500);ok=await pg.evaluate("!!window.__inlText()");await pg.keyboard.press("Escape")
        else: ok=None
        print("D2",f[:32],"| modes ok, errors:",errs[:2],"| in-place editor opens:",ok);await br.close()
async def main():
    async with async_playwright() as p:
        await {"a":part_a,"b":part_b,"c":part_c,"d":part_d}[sys.argv[1]](p)
asyncio.run(main())
