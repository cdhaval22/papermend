exec(open('/mnt/user-data/outputs/source/tests/t_fonts.py').read().split("\nasync def main():")[0])
import subprocess
async def first_line(pg,font_sub):
    # find a line on page 1 whose font name contains font_sub, return its centre in PDF points
    return await pg.evaluate("""(fs)=>{const b=[...document.querySelectorAll('#boxes .bx')];return null}""",font_sub)
async def main():
    async with async_playwright() as p:
        for f,pt,label in [(U+"Flexible_Operations.pdf",None,"Aptos"),(U+"New-Program-Development-Checklist.pdf",None,"Verdana")]:
            br,pg=await open_it(p);await pg.set_input_files("#file",f);await pg.wait_for_selector("#viewer:not([hidden])");await pg.wait_for_timeout(2500);await mode(pg,"edit")
            L=lines_y(f);B=await pg.evaluate("__ed.bounds(0)");ff=fonts_of(f)
            cand=[l for l in L if any(label in x for x in ff.get(l[0][:64].strip(),[])) and len(l[0])>12]
            if not cand: cand=[l for l in L if len(l[0])>12]
            l=cand[0];W=B[2]-B[0];H=B[3]-B[1]
            await click_pdf(pg,l[1]+8,l[2]-3,W,H) if False else None
            b=await pg.locator("#pg").bounding_box();await pg.mouse.click(b["x"]+(l[1]+8-B[0])/W*b["width"],b["y"]+(l[2]-3-B[1])/H*b["height"]);await pg.wait_for_timeout(700)
            t0=await pg.evaluate("window.__inlText()");await pg.keyboard.press("End");await pg.keyboard.type(" QXZ");await pg.keyboard.press("Control+Enter");await pg.wait_for_timeout(1500)
            out=await save(pg,"fr_"+label);FF=fonts_of(out);hit=[v for k,v in FF.items() if "QXZ" in k]
            print(label,"line:",(t0 or "")[:40],"->",hit,"|",await st(pg));await br.close()
asyncio.run(main())
