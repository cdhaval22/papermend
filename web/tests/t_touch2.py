exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        for ed in (SRC,"/mnt/user-data/outputs/pdf-editor.html"):
            br=await p.chromium.launch();ctx=await br.new_context(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True,is_mobile=True)
            pg=await ctx.new_page();await pg.add_init_script(STUB);await pg.goto("file://"+ed);await pg.wait_for_timeout(4500)
            await pg.set_input_files("#file",O+"resume-test.pdf");await pg.wait_for_selector("#viewer:not([hidden])");await pg.wait_for_timeout(1500)
            await js(pg,"#zi");await js(pg,"#zi");await pg.wait_for_timeout(900);cdp=await ctx.new_cdp_session(pg);res=[]
            for name,(x,y) in [("header",(200,150)),("blank page",(200,700)),("text",(None,None))]:
                if y is None:
                    x,y=await pg.evaluate("(()=>{for(const e of document.querySelectorAll('.bx')){const r=e.getBoundingClientRect();if(r.top>300&&r.bottom<innerHeight-60)return [Math.max(r.left+10,10),r.top+r.height/2]}return [200,500]})()")
                await pg.evaluate("scrollTo(0,0)");await pg.wait_for_timeout(200);b0=await pg.evaluate("Math.round(document.querySelector('#pg').getBoundingClientRect().top)")
                await cdp.send("Input.synthesizeScrollGesture",{"x":x,"y":y,"yDistance":-200,"gestureSourceType":"touch","speed":800});await pg.wait_for_timeout(800)
                res.append((name,b0,await pg.evaluate("[scrollY,document.documentElement.scrollTop,document.body.scrollTop,(document.querySelector('#scr')||{}).scrollTop,Math.round(visualViewport.pageTop),Math.round(document.querySelector('#pg').getBoundingClientRect().top)]")))
            print("published v17" if "outputs/pdf-editor" in ed else "new build      ",res);await br.close()
asyncio.run(main())
