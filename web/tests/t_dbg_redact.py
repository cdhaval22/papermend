exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"test-suite.pdf")
        await js(pg,"#next");await pg.wait_for_timeout(800);await js(pg,"#next");await pg.wait_for_timeout(1500);print("page:",await pg.inner_text("#pn"))
        await mode(pg,"redact");await drag(pg,(38,176),(560,188));print("confirm panel shown:",await pg.evaluate("!document.querySelector('#rdp').hidden"))
        await js(pg,"#rda");await pg.wait_for_timeout(1800);print("status:",await st(pg))
        f=await save(pg,"dbg_red");i=insp(f);print([x for x in i["p"][2]["text"].split("Sensitive")[1:]][0][:120])
        await br.close()
asyncio.run(main())
