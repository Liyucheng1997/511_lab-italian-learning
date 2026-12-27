# 每座城：小游戏画面 + 三个 NPC 对话镜头
import sys; sys.path.insert(0,'tools'); from play import Game
from concurrent.futures import ProcessPoolExecutor
S=sys.argv[1]
def run(c):
    g=Game({"started":True,"tips":1,"tier":"base","amb":0,"music":0},1000,620); pg=g.pg
    try:
        if c=='map':
            g.ev("()=>{document.querySelector('.title').remove();__g.openMap()}"); g.mode('map'); pg.wait_for_timeout(3500); g.shot(f"{S}/k_map.png"); return
        g.ev("c=>{document.querySelector('.title').remove();__g.enter(c,false)}",c); g.mode('play'); ids=g.ev("()=>Object.keys(__g.world.npcs)")
        for i,n in enumerate(ids):
            if n=='lucia': g.ev("()=>{['roma','firenze','venezia','napoli','cinqueterre','milano'].forEach(c=>__g.S.cards[c]={img:''})}")
            g.ev("""n=>{const W=__g.world,N=W.npcs[n],p=N.g.position;let b=null;for(let r=1.7;r<3.4&&!b;r+=.4)for(const a of [0,.4,-.4,.8,-.8]){const x=p.x+Math.sin(N.home+a)*r,z=p.z+Math.cos(N.home+a)*r;const q=new __g.THREE.Vector3(x,0,z);W.resolve(q);if(W.free(q.x,q.z)&&Math.hypot(q.x-p.x,q.z-p.z)<3.2){b=q;break}}W.pos.set(b.x,W.ground(b.x,b.z),b.z);__g.talk(n)}""",n)
            pg.wait_for_selector(".talk"); pg.wait_for_timeout(1700); g.shot(f"{S}/k_{c}{i}.png"); pg.click("[data-a=exit]"); g.mode('play')
        if c!='toscana': g.ev("()=>{__g.startGame()}"); pg.wait_for_selector(".mini",timeout=9000); pg.wait_for_timeout(3600); g.shot(f"{S}/k_{c}3.png")
        else: pg.keyboard.press("KeyW"); pg.wait_for_timeout(500); g.shot(f"{S}/k_{c}3.png")
    except Exception as e: print(c,str(e)[:300])
    finally: g.close()
if __name__=='__main__':
    with ProcessPoolExecutor(3) as ex: list(ex.map(run,sys.argv[2:]))
