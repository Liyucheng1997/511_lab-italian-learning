"""截图工具：python tools/shot.py <输出目录> <城市> [视角...]；视角 = px,py,pz,lx,ly,lz[,fov[,tod]] 或 spawn"""
import sys, time
from playwright.sync_api import sync_playwright
LOCK = """() => {let el=null;const fire=()=>setTimeout(()=>document.dispatchEvent(new Event('pointerlockchange')));Object.defineProperty(Document.prototype,'pointerLockElement',{configurable:true,get:()=>el});Element.prototype.requestPointerLock=function(){el=this;fire();return Promise.resolve();};Document.prototype.exitPointerLock=function(){if(el){el=null;fire();}};}"""
out, city, views = sys.argv[1], sys.argv[2], sys.argv[3:] or ["spawn"]
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = b.new_page(viewport={"width": 1280, "height": 720}); pg.add_init_script("(" + LOCK + ")()")
    errs = []; pg.on("console", lambda m: errs.append(m.text[:600]) if m.type in ("error", "warning") else None); pg.on("pageerror", lambda e: errs.append("ERR " + str(e)[:600]))
    pg.goto("http://127.0.0.1:5511/dev.html"); pg.wait_for_function("window.ready", timeout=30000)
    print(city, pg.evaluate("id=>load(id)", city))
    for i, v in enumerate(views):
        if v != "spawn":
            a = v.split(","); n = [float(x) for x in a[:6]]; pg.evaluate("([p,l,f])=>view(p,l,f)", [n[:3], n[3:6], float(a[6]) if len(a) > 6 and a[6] else 44])
            if len(a) > 7: pg.evaluate("t=>E.setTime(t,true)", a[7])
        pg.evaluate("step(8)"); t = time.time(); pg.evaluate("step(1)"); pg.screenshot(path=f"{out}/{city}{i}.png")
    print(pg.evaluate("(()=>{const t=performance.now();for(let i=0;i<10;i++){step(1);E.r.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4))}return 'ms/frame '+((performance.now()-t)/10).toFixed(1)+' tris '+E.r.info.render.triangles})()"))
    print("\n".join(dict.fromkeys(errs[:12]))); b.close()
