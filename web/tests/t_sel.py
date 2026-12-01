exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,"/mnt/user-data/outputs/resume-test.pdf");await mode(pg,"edit")
        await click_pdf(pg,300,111);await pg.wait_for_timeout(400);X,Y=await at(pg,330,108);await pg.mouse.dblclick(X,Y);await pg.wait_for_timeout(200)
        s1=await pg.evaluate("getSelection().toString()");await pg.keyboard.press("End");await pg.keyboard.press("Shift+Home");s2=await pg.evaluate("getSelection().toString()")
        await pg.keyboard.type("Replaced whole line");await pg.wait_for_timeout(200);print("double-click selects a word:",OK(len(s1.strip())>1),repr(s1),"| Shift+Home selects line:",OK(len(s2)>40),"| typed over selection:",repr(await pg.evaluate("window.__inlText()")))
        await br.close()
asyncio.run(main())
