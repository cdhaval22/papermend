# Shared Playwright helpers for editor tests.  Usage: exec(open(.../helper.py).read())
import asyncio,sys,os
from playwright.async_api import async_playwright
SRC=os.environ.get("ED","/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/w/cur.html")
STUB="window.__saved=null;window.claude={use:async()=>({save:async r=>{window.__saved={filename:r.filename,data:Array.from(r.data)}}})};"
OK=lambda b:"PASS" if b else "FAIL"
async def fresh(p,file,w=1000,h=1200,**kw):
    br=await p.chromium.launch();pg=await br.new_page(viewport={"width":w,"height":h},**kw)
    pg.on("pageerror",lambda e:print("PAGEERR",str(e)[:200]))
    await pg.add_init_script(STUB);await pg.goto("file://"+SRC);await pg.wait_for_timeout(4500)
    await pg.set_input_files("#file",file);await pg.wait_for_selector("#viewer:not([hidden])",timeout=60000);await pg.wait_for_timeout(1500);return br,pg
async def save(pg,name,out="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/"):
    await pg.evaluate("document.querySelector('#save').click()");await pg.fill("#sfn",name);await pg.evaluate("document.querySelector('#svg').click()");await pg.wait_for_timeout(2200)
    s=await pg.evaluate("window.__saved");f=out+name+".pdf";open(f,"wb").write(bytes(s["data"]));return f
def mode(pg,m): return pg.evaluate("m=>document.querySelector('[data-m='+m+']').click()",m)
async def at(pg,x,y,pw=612,ph=792):
    b=await pg.locator("#pg").bounding_box();return b["x"]+x/pw*b["width"],b["y"]+y/ph*b["height"]
async def click_pdf(pg,x,y):
    X,Y=await at(pg,x,y);await pg.mouse.click(X,Y)
