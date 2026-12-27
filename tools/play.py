"""游戏内自动化脚本库"""
from playwright.sync_api import sync_playwright
LOCK = """(() => {let el=null;const fire=()=>setTimeout(()=>document.dispatchEvent(new Event('pointerlockchange')));Object.defineProperty(Document.prototype,'pointerLockElement',{configurable:true,get:()=>el});Element.prototype.requestPointerLock=function(){el=this;fire();return Promise.resolve();};Document.prototype.exitPointerLock=function(){if(el){el=null;fire();}};})()"""
class Game:
    def __init__(s, state=None, w=1280, h=720, url="http://127.0.0.1:5511/", mute=True):
        s.p = sync_playwright().start(); s.b = s.p.chromium.launch(channel="chrome", headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] + (["--mute-audio"] if mute else []))
        s.pg = s.b.new_page(viewport={"width": w, "height": h}); s.pg.add_init_script(LOCK); s.errs = []
        if state is not None:
            import json; s.pg.add_init_script("if(!localStorage.getItem('settima-cartolina-v1'))localStorage.setItem('settima-cartolina-v1',%s)" % json.dumps(json.dumps(state)))
        s.pg.on("console", lambda m: s.errs.append(m.type + ": " + m.text[:400]) if m.type == "error" or "缺少语音" in m.text else None); s.pg.on("pageerror", lambda e: s.errs.append("PAGEERR " + str(e)[:500])); s.pg.set_default_timeout(15000); s.pg.goto(url); s.pg.wait_for_selector(".title", timeout=40000)
    def mode(s, m, t=20000): s.pg.wait_for_function("m=>__g.mode===m", arg=m, timeout=t)
    def ev(s, js, *a): return s.pg.evaluate(js, *a)
    def shot(s, path): s.pg.screenshot(path=path)
    def close(s):
        pass
        for e in dict.fromkeys(s.errs): print("!!", e)
        s.b.close(); s.p.stop()
