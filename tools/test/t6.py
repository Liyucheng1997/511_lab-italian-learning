import sys; sys.path.insert(0,'tools'); from play import Game
from concurrent.futures import ProcessPoolExecutor
S=sys.argv[1]
def run(a):
    c,t=a; g=Game({"started":True,"tips":1,"tier":t,"quality":"low","voice":0,"music":0},1000,620); pg=g.pg
    try:
        g.ev("c=>{document.querySelector('.title').remove();__g.enter(c,false)}",c); g.mode('play',40000); g.ev("()=>{__g.startGame()}"); pg.wait_for_selector(".mini"); pg.wait_for_timeout(5000); n=0; O=g.ev("async ([c,t])=>{const {CITY}=await import('/src/content/parse.js');const G=CITY[c].game;return {o:G.orders[t],ids:Object.keys(G.items)}}",[c,t]); wrong=True
        while not pg.query_selector(".res"):
            txt=g.ev("()=>document.querySelector('.order .it').textContent"); it=next(o for o in O['o'] if o['it']==txt)['items']
            if wrong: pg.click("[data-a=ok]"); pg.wait_for_timeout(300); print(c,'空盘提交→',pg.inner_text('.toasts')[-24:]); wrong=False
            for x in it:
                i=O['ids'].index(x); r=g.ev("i=>{const r=document.querySelectorAll('.itag')[i].getBoundingClientRect();return [r.x+r.width/2,r.y,r.bottom]}",i); pg.mouse.click(r[0],r[2]+16 if i<4 else r[1]-30); pg.wait_for_timeout(250)
            if n==1: g.shot(f"{S}/q_{c}.png")
            pg.click("[data-a=ok]"); pg.wait_for_timeout(700); ok=g.ev("()=>document.querySelector('.mini')?.classList.contains('zht')"); 
            if not ok: print(c,'未通过',txt); g.shot(f"{S}/q_{c}.png"); break
            n+=1; pg.wait_for_timeout(3000)
        print(c,t,n,'单',pg.inner_text('.res .mid') if pg.query_selector('.res') else '')
    except Exception as e: print(c,str(e)[:300])
    finally: g.close()
if __name__=='__main__':
    with ProcessPoolExecutor(3) as ex: list(ex.map(run,[a.split(':') for a in sys.argv[2:]]))
