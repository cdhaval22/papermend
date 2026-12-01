exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,"/mnt/user-data/outputs/resume-test.pdf")
        await mode(pg,"edit");await click_pdf(pg,120,188);await pg.wait_for_timeout(300)
        t=await pg.input_value("#tx");print("1 clicking a summary line opens the whole paragraph:",OK(t.startswith("CompTIA") and "restoring data" in t),len(t),"chars")
        await pg.evaluate("document.querySelector('#cancel').click()")
        await mode(pg,"move");X,Y=await at(pg,70,792-682);await pg.mouse.move(X,Y);await pg.mouse.down();await pg.mouse.move(X+60,Y,steps=6);await pg.mouse.up();await pg.wait_for_timeout(1800)
        f=await save(pg,"move_check");print("saved",f);await br.close()
asyncio.run(main())
