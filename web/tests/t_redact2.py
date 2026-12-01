exec(open('/mnt/user-data/outputs/source/tests/t_p2.py').read().split("\nasync def main():")[0])
F=O+"redact-test.pdf"
def text(f):
    import subprocess
    js="import * as m from 'mupdf';import fs from 'fs';const d=m.Document.openDocument(fs.readFileSync(process.argv[2]),'application/pdf');let o=[];for(let i=0;i<d.countPages();i++)o.push(d.loadPage(i).toStructuredText().asText());console.log(JSON.stringify(o))"
    open(W2+"tx.mjs","w").write(js);return json.loads(subprocess.run(["node",W2+"tx.mjs",f],capture_output=True,text=True,cwd=W2).stdout)
async def arm_redact(pg):
    await pg.click("#fred");await pg.wait_for_timeout(150);lab=await pg.inner_text("#fred");await pg.click("#fred");await pg.wait_for_timeout(1500);return lab
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,F);await mode(pg,"find")
        # whole word: "Jane" should not hit "Janet"
        await pg.fill("#fq","Jane");await pg.check("#fww");await pg.click("#ffind");await pg.wait_for_timeout(300);c1=await pg.inner_text("#fc")
        await pg.uncheck("#fww");await pg.click("#ffind");await pg.wait_for_timeout(300);c2=await pg.inner_text("#fc");print("1 whole word:",c1,"| without:",c2,OK(c1.startswith("6 ") and c2.startswith("8 ")))
        await pg.check("#fww");lab=await arm_redact(pg);print("2 redact name:",lab,"|",await st(pg))
        for v,exp in [("email",4),("phone",4),("num",2),("date",6)]:
            await pg.select_option("#fpre",v);await pg.wait_for_timeout(400);c=await pg.inner_text("#fc");print("  ",v,c,OK(c.startswith(str(exp)+" ")))
            await arm_redact(pg)
        f=await save(pg,"redacted");T=text(f);print("   page 1 text after:\n"+T[0]);t=" ".join(T)
        bad=[w for w in ["Jane ","jane.doe","j.doe@","555-0199","905-555","4532","1990-04-12","Mar 3, 2021","2026-11-04"] if w in t]
        print("3 sensitive text gone:",OK(not bad),bad,"| kept Janet/Doeville:",OK("Janet" in t and "Doeville" in t))
        await br.close()
asyncio.run(main())
