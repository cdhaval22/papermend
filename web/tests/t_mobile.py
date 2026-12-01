# phone design: home, recent files, app bar, bottom navigation, More sheet, menus, back to files
exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
URL="http://127.0.0.1:8765/cur.html";O="/mnt/user-data/outputs/"
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();ctx=await br.new_context(**p.devices["Pixel 7"]);pg=await ctx.new_page()
        pg.on("pageerror",lambda e:print("PAGEERR",str(e)[:200]))
        await pg.add_init_script(STUB);await pg.goto(URL);await pg.wait_for_timeout(4500)
        v=lambda s: pg.evaluate("s=>{const e=document.querySelector(s);return !!e&&getComputedStyle(e).display!=='none'&&e.getClientRects().length>0}",s)
        print("1 phone layout:",OK(await pg.evaluate("document.documentElement.classList.contains('m')")),"| home shown:",OK(await v("#mhome")),"| bottom bar hidden on home:",OK(not await v("#mnav")),"| old header hidden:",OK(not await v("header")))
        await pg.set_input_files("#file",O+"test-suite.pdf");await pg.wait_for_timeout(3500)
        print("2 editor: title",await pg.inner_text("#mbar .tt b"),"| bottom bar:",OK(await v("#mnav")),"| page fits width:",OK(await pg.evaluate("Math.abs(document.querySelector('#pg').getBoundingClientRect().width-innerWidth)<30")))
        for k,m in [("markup","draw"),("forms","forms"),("edit","edit")]:
            await pg.click(f"#mnav [data-n={k}]");await pg.wait_for_timeout(300)
            print(f"3 nav {k}:",OK((await pg.evaluate("document.querySelector('#pg').className")).startswith(m)),OK(await pg.evaluate(f"document.querySelector('#mnav [data-n={k}]').classList.contains('on')")))
        await pg.click("#mnav [data-n=more]");await pg.wait_for_timeout(200);print("4 More sheet:",OK(await v("#mmore")))
        await pg.click("#mmore [data-k='2']");await pg.wait_for_timeout(300);print("   Pictures ->",OK((await pg.evaluate("document.querySelector('#pg').className")).startswith("img")),"| More highlighted:",OK(await pg.evaluate("document.querySelector('#mnav [data-n=more]').classList.contains('on')")))
        await pg.click("#mnav [data-n=pages]");await pg.wait_for_timeout(500);print("5 Pages full screen:",OK(await pg.evaluate("(()=>{const b=document.querySelector('#pgs').getBoundingClientRect();return b.width>=innerWidth-1&&b.height>=innerHeight-1})()")));await pg.evaluate("document.querySelector('#pgx').click()")
        await pg.click("#mnav [data-n=edit]");b=await pg.locator("#pg").bounding_box();await pg.mouse.click(b["x"]+b["width"]*0.12,b["y"]+b["height"]*0.243);await pg.wait_for_timeout(800)
        tb=await pg.evaluate("(()=>{const r=document.querySelector('#itb').getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),innerHeight]})()");print("6 text toolbar docked at bottom:",OK(tb[1]>=tb[2]-2),tb,"| bottom bar hidden while editing:",OK(not await v("#mnav")))
        await pg.keyboard.press("End");await pg.keyboard.type(" X");await pg.keyboard.press("Enter");await pg.wait_for_timeout(1200)
        print("   undo enabled in app bar:",OK(not await pg.evaluate("document.querySelector('#mundo').disabled")))
        await pg.click("#mmenub");await pg.wait_for_timeout(200);items=await pg.evaluate("[...document.querySelectorAll('#mmenu span')].map(s=>s.textContent)");print("7 menu:",items);await pg.click(".mscrim")
        await pg.click("#mback");await pg.wait_for_timeout(1500)
        rec=await pg.evaluate("[...document.querySelectorAll('#mhome .ri b')].map(b=>b.textContent)");print("8 back to files: recent",rec,OK("test-suite.pdf" in rec),"| continue card:",OK(await v("#mcont")))
        await pg.click("#mcont");await pg.wait_for_timeout(500);print("   continue editing keeps the edit:",OK(await pg.evaluate("!document.querySelector('#undo').disabled")))
        await pg.click("#mback");await pg.wait_for_timeout(800);await pg.click("#mhome .ri");await pg.wait_for_timeout(3000);print("9 reopen from recent:",OK(await pg.evaluate("__ed.count()")==3),await pg.inner_text("#mbar .tt b"))
        await br.close()
        # desktop keeps the old layout
        br=await p.chromium.launch();pg=await br.new_page(viewport={"width":1200,"height":900});await pg.goto(URL);await pg.wait_for_timeout(4000)
        print("10 desktop unchanged:",OK(not await pg.evaluate("document.documentElement.classList.contains('m')")),OK(await pg.evaluate("getComputedStyle(document.querySelector('header')).display!=='none'")));await br.close()
asyncio.run(main())
