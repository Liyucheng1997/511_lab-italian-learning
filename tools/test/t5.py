import sys; sys.path.insert(0,'tools'); from play import Game
from concurrent.futures import ProcessPoolExecutor
S=sys.argv[1]
REACH="""()=>{const W=__g.world,T=__g.THREE,st=.4,key=(i,j)=>i+','+j,seen=new Map(),s=W.pos,q=[[0,0]];seen.set('0,0',[s.x,s.z]);const P=[];while(q.length&&P.length<60000){const [i,j]=q.shift(),[x,z]=seen.get(key(i,j));P.push([x,z]);for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=key(i+a,j+b);if(seen.has(k))continue;const nx=s.x+(i+a)*st,nz=s.z+(j+b)*st,v=new T.Vector3(nx,W.ground(nx,nz),nz);W.resolve(v);if(!W.free(nx,nz)||Math.hypot(v.x-nx,v.z-nz)>.12)continue;seen.set(k,[nx,nz]);q.push([i+a,j+b])}}
const R=[],t=(n,p,m)=>{let d=1e9;for(const [x,z] of P)d=Math.min(d,Math.hypot(x-p.x,z-p.z));if(d>m)R.push(n+' '+d.toFixed(1))};for(const k in W.hots)W.hots[k].slice(0,1).forEach(p=>t(k,p,2.9));for(const n in W.npcs)t('NPC '+n,W.npcs[n].g.position,2.8);t('card',W.card.position,3.3);if(W.meta.station)t('station',W.meta.station,2.9);const miss=[];return {area:P.length,bad:R}}"""
def city(c):
    g=Game({"started":True,"tips":1,"quality":"low"},400,300); 
    try:
        g.ev("c=>{document.querySelector('.title').remove();__g.enter(c,false)}",c); g.mode('play'); r=g.ev(REACH); w=g.ev("async c=>{const {CITY}=await import('/src/content/parse.js');return CITY[c].words.filter(w=>!__g.world.hots[w.id]).map(w=>w.id)}",c); return c,r,'缺热点',w,g.errs[:3]
    except Exception as e: return c,str(e)[:300]
    finally: g.b.close(); g.p.stop()
def inp(_):
    g=Game({"started":True,"tips":1},1280,720); pg=g.pg; g.ev("()=>{document.querySelector('.title').remove();__g.enter('roma',false)}"); g.mode('play'); pg.wait_for_timeout(500); P=lambda:g.ev("()=>[__g.world.pos.x,__g.world.pos.z,__g.world.cam.yaw].map(v=>+v.toFixed(2))"); a=P(); pg.keyboard.down("KeyW"); pg.wait_for_timeout(900); pg.keyboard.up("KeyW"); b=P(); pg.mouse.move(700,300); pg.mouse.down(); pg.mouse.move(500,320,steps=6); pg.mouse.up(); c=P(); pg.mouse.click(760,560); pg.wait_for_timeout(1500); d=P(); print('走',a,b,'转',c,'点地',d)
    g.ev("()=>{const W=__g.world,p=W.npcs.renato.g.position;W.pos.set(p.x-1.8,0,p.z);__g.S.rate=1;__g.talk('renato')}")
    for _ in range(140):
        if pg.query_selector("[data-t=model]"): break
        g.ev("()=>{const T=document.querySelector('.talk .task'),q=s=>document.querySelector(s);if(!T)return;const w=T.querySelector('.why .btn')||(T.querySelector('.chips')&&T.querySelector('[data-t=hint]'));if(w){w.click();return}const o=T.querySelector('.opt:not(.bad):not(.good)');if(o&&!T.querySelector('.opt.good')){o.click();return}q('.talk .line')?.click()}"); pg.wait_for_timeout(200)
    pg.wait_for_timeout(1500); pg.click("[data-t=mic]"); pg.wait_for_timeout(2500); g.shot(f"{S}/n0.png"); pg.query_selector(".mic.live") and pg.click("[data-t=mic]"); pg.wait_for_timeout(2500); g.shot(f"{S}/n1.png"); print(pg.inner_text(".toasts")[:200]); g.close()
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex:
        f=ex.submit(inp,0)
        for r in ex.map(city,['roma','firenze','venezia','napoli','cinqueterre','milano','toscana']): print(r)
        try: f.result()
        except Exception as e: print(str(e)[:400])
