import sys; sys.path.insert(0,'tools'); from play import Game
from concurrent.futures import ProcessPoolExecutor
S=sys.argv[1]; C6={c:{"img":""} for c in ['roma','firenze','venezia','napoli','cinqueterre','milano']}
FAST="()=>{setInterval(()=>{for(let i=0;i<6;i++){__g.eng.frame++;__g.eng.tick(.03);__g.world.update(.03)}},30)}"
def enter(g,c): g.ev("c=>{document.querySelector('.title').remove();__g.enter(c,false)}",c); g.mode('play')
def gond():
    g=Game({"started":True,"tips":1,"tier":"medio","amb":0,"music":0},1000,620); pg=g.pg; enter(g,'venezia'); g.ev(FAST); g.ev("()=>{__g.startGame()}"); pg.wait_for_selector(".mini.gon")
    g.ev("""async()=>{const {CITY}=await import('/src/content/parse.js');const O=CITY.venezia.game.orders.medio;let n=0;window.__iv=setInterval(()=>{const t=document.querySelector('.gon .it')?.textContent;if(!t||document.querySelector('.helm .on'))return;const o=O.find(q=>q.it===t);n++;const d=n%25===0?'F':o.items[0];document.querySelector(`[data-d=${d}]`)?.click()},300)}"""); pg.wait_for_timeout(2500); g.shot(f"{S}/m0.png"); pg.wait_for_selector(".res",timeout=50000); pg.wait_for_timeout(400); print("gondola",pg.inner_text(".res .mid")); pg.click(".res .btn.big"); g.mode('play'); pg.wait_for_timeout(500); g.close()
def fin():
    g=Game({"started":True,"tips":1,"tier":"base","amb":0,"music":0,"cards":C6,"voice":0},1280,720); pg=g.pg; enter(g,'toscana'); pg.wait_for_timeout(600); g.shot(f"{S}/m1.png")
    g.ev("""()=>{HTMLMediaElement.prototype.play=function(){setTimeout(()=>this.onended&&this.onended(),30);return Promise.resolve()};const W=__g.world,p=W.npcs.lucia.g.position;W.pos.set(p.x+.8,0,p.z+1.7);__g.talk('lucia');window.__iv=setInterval(()=>{const q=s=>document.querySelector(s);if(q('.res .close-b')){q('.res .close-b').click();return}const st=q('.talk.story');if(st){st.click();return}const T=q('.talk .task');if(!T)return;const w=T.querySelector('.why .btn')||T.querySelector('[data-t=skip]')||(T.querySelector('.chips')&&T.querySelector('[data-t=hint]'));if(w){w.click();return}const o=T.querySelector('.opt:not(.bad):not(.good)');if(o&&!T.querySelector('.opt.good')){o.click();return}q('.talk .line .cont')&&q('.talk .line').click()},60)}""")
    pg.wait_for_selector(".mini.fin",timeout=45000); pg.wait_for_timeout(600)
    for s in ['Caro Nino, le tue parole sono arrivate.',"Hanno viaggiato per tutta l'Italia.",'La risposta è sempre stata sì.','I girasoli guardano ancora verso casa.']:
        import re; ws=[x for t in s.split() for x in ([re.match(r"^(.+')(.+)$",t).group(1),re.match(r"^(.+')(.+)$",t).group(2)] if re.match(r"^(.+')(.+)$",t) else [t])]
        for w in ws: g.ev("w=>[...document.querySelectorAll('.fin .chips .tk:not(.used)')].find(b=>b.textContent===w).click()",w)
        if s.startswith('La r'): g.shot(f"{S}/m2.png")
        pg.wait_for_timeout(900)
    pg.wait_for_selector(".pcw",timeout=9000); pg.wait_for_timeout(1000); g.shot(f"{S}/m3.png"); pg.click(".bare .close"); pg.wait_for_selector(".credits"); pg.wait_for_timeout(5000); g.shot(f"{S}/m4.png"); pg.click(".credits .btn"); g.mode('play'); print("finale ok",g.ev("()=>__g.S.finale")); g.close()
def ui():
    srs={k:{"it":k,"zh":z,"kind":"w","box":b,"due":0} for k,z,b in [("la fontana","喷泉",0),("il balcone","阳台",1),("il pino","松树",2)]}; srs["ho fame"]={"it":"Posso pagare con la carta?","zh":"我可以刷卡吗？","kind":"s","box":0,"due":0}
    g=Game({"started":True,"tips":1,"tier":"base","srs":srs,"notes":{"roma_bar:base":1},"gestures":{"chevuoi":1},"xp":320},1280,720); pg=g.pg; enter(g,'roma'); pg.wait_for_timeout(500)
    pg.click("[data-a=book]"); pg.wait_for_timeout(400); g.shot(f"{S}/m5.png"); pg.click("[data-tab=viaggio]"); pg.wait_for_timeout(200); g.shot(f"{S}/m6.png"); pg.click(".book .close"); pg.wait_for_timeout(400); pg.click(".bar [data-a=set]"); pg.wait_for_timeout(400); g.shot(f"{S}/m7.png"); pg.click(".scrim .close"); pg.wait_for_timeout(400); pg.click("[data-a=rev]"); pg.wait_for_timeout(500); g.shot(f"{S}/m8.png")
    for _ in range(30):
        if pg.query_selector(".rv [data-x]"): break
        g.ev("()=>{const q=s=>document.querySelector('.rv '+s);if(q('.inp')&&!q('.inp').disabled){q('.inp').value='x';q('[data-ok]').click()}else if(q('[data-g]'))q('[data-g]').click();else q('.opt:not(.bad):not(.good)')?.click()}"); pg.wait_for_timeout(450)
    pg.click(".rv [data-x]"); pg.wait_for_timeout(500); g.ev("()=>{__g.world.pos.set(5.2,0,6.2)}"); pg.wait_for_timeout(1200); pg.keyboard.press("KeyE"); pg.wait_for_timeout(900); pg.click(".v-e .w"); pg.wait_for_timeout(300); g.shot(f"{S}/m9.png"); pg.click(".vcard .close",force=True); pg.click("[data-go=hunt]"); pg.wait_for_timeout(500); g.shot(f"{S}/m10.png"); g.close()
def mob():
    g=Game({"started":True,"tips":1,"tier":"base","fold":True},390,800); pg=g.pg; g.shot(f"{S}/m11.png"); enter(g,'cinqueterre'); pg.wait_for_timeout(700); g.shot(f"{S}/m12.png"); g.ev("()=>{const W=__g.world,p=W.npcs.luca.g.position;W.pos.set(p.x+.6,0,p.z+1.7);__g.talk('luca')}"); pg.wait_for_selector(".opt",timeout=15000); pg.wait_for_timeout(500); g.shot(f"{S}/m13.png"); g.close()
def go(n):
    try: globals()[n]()
    except Exception as e: print(n,'FAIL',str(e)[:500])
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex: list(ex.map(go,sys.argv[2:] or ['gond','fin','ui','mob']))
