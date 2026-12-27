import sys
from playwright.sync_api import sync_playwright
S=sys.argv[1]
G=[["sofia","renato","carla","beppe","giulia","vasco"],["alvise","marina","fosca","gennaro","imma","titina"],["chiara","baciccia","luca","beatrice","ferri","elena"],["dario","rosa","lucia","player_m","player_f","x"]]
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True,args=["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]); pg=b.new_page(viewport={"width":1500,"height":560})
    pg.on("pageerror",lambda e:print("ERR",e)); pg.goto("http://127.0.0.1:5511/dev.html"); pg.wait_for_function("!!(window.ready&&window.lineup)")
    for i,g in enumerate(G):
        pg.evaluate("n=>lineup(n)",g); pg.evaluate("()=>{const c=E.camera;c.fov=24;c.position.set(0,1.35,6.4);c.lookAt(0,.98,0);c.updateProjectionMatrix();const G=['chevuoi','perfetto','buono','boh',null,null];PP.forEach((p,i)=>{if(%d<1){p.gesture(G[i])}else if(i%%2){p.talking=true;p.amp=.7}});lstep(28)}"%i); pg.screenshot(path=f"{S}/pp{i}.png")
    b.close()
