exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"test-suite.pdf");await mode(pg,"draw")
        await pg.evaluate("""window.__ev=[];const P=document.querySelector('#pg');for(const t of ['pointerdown','pointermove','pointerup','lostpointercapture','gotpointercapture','pointercancel'])P.addEventListener(t,e=>window.__ev.push(t[7]||t[0]),true);document.addEventListener('dragstart',e=>window.__ev.push('[DRAG:'+(e.target.id||e.target.nodeName)+']'),true);document.addEventListener('selectstart',e=>window.__ev.push('[SEL:'+(e.target.id||e.target.nodeName||e.target.parentNode.id)+']'),true)""")
        print("img draggable:",await pg.evaluate("document.querySelector('#img').draggable"))
        for tool,a,b in [("pen",(300,60),(380,90)),("rect",(330,300),(400,340)),("rect",(330,400),(400,440))]:
            await js(pg,f"#dp [data-t={tool}]");await pg.evaluate("window.__ev=[]");await drag(pg,a,b)
            ev=await pg.evaluate("window.__ev.join('')");print(tool,"| events:",ev[:90],"| status:",await st(pg))
        await br.close()
asyncio.run(main())
