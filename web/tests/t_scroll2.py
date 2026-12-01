exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
URL="http://127.0.0.1:8765/cur.html"
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();ctx=await br.new_context(viewport={"width":1400,"height":900})
        pg=await ctx.new_page();pg.on("pageerror",lambda e:print("PAGEERR",str(e)[:200]));await pg.add_init_script(STUB);await pg.goto(URL);await pg.wait_for_timeout(4500)
        # 1 drop to open
        data=list(open(O+"test-suite.pdf","rb").read())
        await pg.evaluate("""(d)=>{const f=new File([new Uint8Array(d)],'dropped.pdf',{type:'application/pdf'});const dt=new DataTransfer();dt.items.add(f);for(const t of ['dragenter','dragover','drop'])window.dispatchEvent(new DragEvent(t,{dataTransfer:dt,bubbles:true,cancelable:true}))}""",data)
        await pg.wait_for_timeout(2500);print("1 drop a PDF opens it:",await pg.inner_text("#pn"),OK((await pg.inner_text("#pn")).endswith("/ 3")))
        # 2 marquee select in Edit, then drag group
        await mode(pg,"edit");X,Y=await at(pg,30,70);X2,Y2=await at(pg,330,125);await pg.mouse.move(X,Y);await pg.mouse.down();await pg.mouse.move(X2,Y2,steps=8);await pg.mouse.up();await pg.wait_for_timeout(500)
        print("2 box-select in Edit:",await st(pg),"| Edit still highlighted:",OK(await pg.evaluate("document.querySelector('.modes [data-m=edit]').classList.contains('on2')")))
        await pg.keyboard.press("Escape");await pg.wait_for_timeout(300);print("   Esc returns to Edit:",OK((await pg.evaluate("document.querySelector('#pg').className")).startswith("edit")))
        X,Y=await at(pg,100,88);await pg.keyboard.down("Shift");await pg.mouse.click(X,Y);X,Y=await at(pg,100,104);await pg.mouse.click(X,Y);await pg.keyboard.up("Shift");await pg.wait_for_timeout(300)
        print("3 Shift+click picks 2 lines:",await pg.inner_text("#sc"),OK((await pg.inner_text("#sc")).startswith("2")))
        await pg.click("#sdone")
        # 4 redact from Mark up
        await mode(pg,"draw");await pg.click("#dp .rdt");print("4 Redact tool in Mark up:",OK((await pg.evaluate("document.querySelector('#pg').className")).startswith("redact")),"| Mark up still shown:",OK(not await pg.evaluate("document.querySelector('#dp').hidden")))
        await pg.click("#dp [data-t=pen]");print("   pen tool returns to Mark up:",OK((await pg.evaluate("document.querySelector('#pg').className")).startswith("draw")))
        # 5 edit page 1 so autosave has something, check IndexedDB
        await mode(pg,"edit");await click_pdf(pg,60,85);await pg.wait_for_timeout(400);await pg.keyboard.press("End");await pg.keyboard.type(" AUTOSAVED");await pg.keyboard.press("Enter");await pg.wait_for_timeout(2600)
        print("5 autosave note:",repr(await pg.inner_text("#asv")))
        # 6 sidebar drag reorder: move page 3 to top
        src=pg.locator("#side .th2").nth(2);dst=pg.locator("#side .th2").nth(0);await src.drag_to(dst,target_position={"x":40,"y":5});await pg.wait_for_timeout(1500)
        f=await save(pg,"scroll_check");i=insp(f);print("6 drag page 3 to the top:",OK(i["p"][0]["text"].startswith("PAGE 3")),repr(i["p"][0]["text"][:30]))
        await pg.evaluate("window.__goPage(1)");await pg.wait_for_timeout(800);await mode(pg,"edit");await click_pdf(pg,60,85);await pg.wait_for_timeout(400);await pg.keyboard.press("End");await pg.keyboard.type(" AUTOSAVED");await pg.keyboard.press("Enter");await pg.wait_for_timeout(2600)
        print("   draft after saving + one more edit:",repr(await pg.inner_text("#asv")))
        await pg.close()
        # 7 reload: restore offer
        pg=await ctx.new_page();await pg.add_init_script(STUB);await pg.goto(URL);await pg.wait_for_timeout(4500)
        has=await pg.evaluate("!!document.querySelector('#restore')");print("7 restore offered after reload:",OK(has),repr((await pg.inner_text("#restore"))[:60]) if has else "")
        if has:
            await pg.click("#rso");await pg.wait_for_timeout(3000);f=await save(pg,"restored");i=insp(f);print("   restored work has the edit:",OK("AUTOSAVED" in " ".join(x["text"] for x in i["p"])))
        await br.close()
asyncio.run(main())
