exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"test-suite.pdf");await mode(pg,"draw")
        for tool,a,b in [("pen",(300,60),(380,90)),("hl",(42,132),(200,140)),("rect",(330,300),(400,340))]:
            await js(pg,f"#dp [data-t={tool}]");await pg.wait_for_timeout(200)
            cls=await pg.evaluate("document.querySelector('#pg').className");X,Y=await at(pg,*a)
            top=await pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);return e?(e.id||e.className||e.tagName):null}",[X,Y])
            await drag(pg,a,b);print(tool,"| pg class:",cls,"| element under start:",top,"| status:",await st(pg))
        await br.close()
asyncio.run(main())
