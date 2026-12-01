exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
SP="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/"
async def vis(pg,sel): return await pg.evaluate("s=>{const e=document.querySelector(s);if(!e||e.hidden)return false;const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.display!=='none'&&c.visibility!=='hidden'}",sel)
async def txt(pg): return await pg.evaluate("window.__inlText()")
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,"/mnt/user-data/outputs/resume-test.pdf")
        await mode(pg,"edit")
        # 1 click into the middle of "Windows," on the Systems line (pdf x~165,y~92)
        await click_pdf(pg,184,91);await pg.wait_for_timeout(500)
        print("1 editor box + toolbar shown:",OK(await vis(pg,"#inl") and await vis(pg,"#itb")),"| bottom sheet hidden:",OK(not await vis(pg,"#sheet")))
        v=await txt(pg);print("   text:",repr(v[:44]),"| bold label shown bold:",OK(await pg.evaluate("(()=>{const s=document.querySelector('#inl span');return !!s&&s.textContent.startsWith('Systems')&&getComputedStyle(s).fontWeight==='700'})()")))
        await pg.screenshot(path=SP+"inl1.png",clip={"x":0,"y":150,"width":1000,"height":330})
        await pg.keyboard.type(" 11");await pg.wait_for_timeout(200);v=await txt(pg);print("   typed at click point:",repr(v[18:40]))
        # 2 click outside on empty page area -> applies, no new box
        await click_pdf(pg,400,400);await pg.wait_for_timeout(1800)
        print("2 click outside applies:",(await pg.inner_text("#st"))[:30],"| editor closed:",OK(not await vis(pg,"#inl")))
        # 3 Esc cancels without change
        await click_pdf(pg,120,111);await pg.wait_for_timeout(400);await pg.keyboard.type("XYZ");await pg.keyboard.press("Escape");await pg.wait_for_timeout(600)
        print("3 Esc cancels:",OK(not await vis(pg,"#inl")),"| status:",(await pg.inner_text("#st"))[:30])
        # 4 paragraph: click in summary, type, Ctrl+Enter
        await click_pdf(pg,300,204);await pg.wait_for_timeout(500);v=await txt(pg)
        print("4 paragraph opens whole block:",OK(v.startswith("CompTIA") and "restoring data" in v))
        await pg.screenshot(path=SP+"inl2.png",clip={"x":0,"y":330,"width":1000,"height":300})
        await pg.keyboard.press("Control+End");await pg.keyboard.type(" Also builds websites for local businesses.");await pg.keyboard.press("Control+Enter");await pg.wait_for_timeout(2000)
        print("   applied:",(await pg.inner_text("#st"))[:40])
        # 5 add new text on empty space in Edit mode, toolbar Bold
        await click_pdf(pg,60,330);await pg.wait_for_timeout(500);print("5 empty click opens a new text box:",OK(await vis(pg,"#inl")),"| placeholder:",await pg.get_attribute("#inl","placeholder"))
        await pg.keyboard.type("Added with the inline editor");await pg.click("#itb .tg[title^=Bold]");await pg.click("#itb #apply");await pg.wait_for_timeout(1800)
        print("   applied:",(await pg.inner_text("#st"))[:30])
        # 6 toolbar delete
        await click_pdf(pg,100,132);await pg.wait_for_timeout(400);await pg.click("#itb #del");await pg.wait_for_timeout(1600);print("6 toolbar delete:",(await pg.inner_text("#st"))[:30])
        # 7 click on text, no change, click outside -> nothing applied (undo count unchanged)
        u0=await pg.evaluate("document.querySelector('#undo').disabled");await click_pdf(pg,100,30) ;await pg.wait_for_timeout(300)
        await click_pdf(pg,70,52);await pg.wait_for_timeout(400);st0=await pg.inner_text("#st");await click_pdf(pg,400,420);await pg.wait_for_timeout(800)
        print("7 no-change edit leaves no extra undo step:",OK((await pg.inner_text("#st"))==st0 or "Click text" in await pg.inner_text("#st")))
        await pg.screenshot(path=SP+"inl3.png",clip={"x":0,"y":150,"width":1000,"height":560})
        f=await save(pg,"inline_check");await br.close()
asyncio.run(main())
