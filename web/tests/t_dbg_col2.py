exec(open('/mnt/user-data/outputs/source/tests/t_p2.py').read().split("async def main")[0])
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"resume-test.pdf");await mode(pg,"edit")
        await edit_at(pg,300,188);await sel_word(pg,"Ubuntu-based")
        await pg.evaluate("(()=>{const c=document.querySelector('#cl');c.value='#d0103a';c.dispatchEvent(new Event('input',{bubbles:true}))})()");await pg.wait_for_timeout(200)
        print("spans:",await pg.evaluate("[...document.querySelectorAll('#inl span')].map(s=>[s.textContent,s.dataset.st,s.style.color])"))
        await pg.evaluate("(()=>{const ok=document.querySelector('#apply');ok.addEventListener('click',()=>{window.__fmtSeen=JSON.stringify(window.__inlFmt)},false)})()")
        await pg.click("#itb #apply");await pg.wait_for_timeout(1500);print("payload at apply:",(await pg.evaluate("window.__fmtSeen"))[:300]);await br.close()
asyncio.run(main())
