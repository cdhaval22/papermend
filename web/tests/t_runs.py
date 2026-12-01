exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,"/mnt/user-data/outputs/resume-test.pdf")
        await mode(pg,"find");await pg.fill("#fq","Linux");await pg.wait_for_timeout(700)
        ws=await pg.evaluate("[...document.querySelectorAll('.bx.mt')].map(e=>Math.round(e.getBoundingClientRect().width))")
        print("1 find 'Linux' highlight widths px:",ws,OK(len(ws)==3 and max(ws)<60))
        await mode(pg,"edit");await pg.wait_for_timeout(300)
        await click_pdf(pg,250,91);await pg.wait_for_timeout(400);t=await pg.evaluate("window.__inlText()");print("2 editing line:",repr(t[:40]))
        await pg.keyboard.press("Home");await pg.keyboard.type("");X,Y=await at(pg,163,91);await pg.mouse.dblclick(X,Y);await pg.keyboard.type("Windows 11");await pg.keyboard.press("Enter");await pg.wait_for_timeout(1800)
        # move second mixed line
        await mode(pg,"move");n=await pg.evaluate("[...document.querySelectorAll('.bx')].length")
        b=await pg.locator(".bx").nth(2).bounding_box();await pg.mouse.move(b["x"]+5,b["y"]+4);await pg.mouse.down();await pg.mouse.move(b["x"]+45,b["y"]+4,steps=6);await pg.mouse.up();await pg.wait_for_timeout(1800)
        # replace on third
        await mode(pg,"find");await pg.fill("#fq","Wazuh");await pg.fill("#fr","Splunk");await pg.evaluate("document.querySelector('#fall').click()");await pg.wait_for_timeout(1800)
        # paragraph click in edit mode opens whole paragraph
        f=await save(pg,"runs_check");print("saved",f);await br.close()
asyncio.run(main())
