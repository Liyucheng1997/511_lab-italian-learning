import sys,json; sys.path.insert(0,'tools'); from play import Game
from concurrent.futures import ProcessPoolExecutor
AUTO="""async ([city,ids])=>{ const st=window.setTimeout; window.setTimeout=(f,t,...a)=>st(f,(t||0)/14,...a); const {Dialogue}=await import('/src/game/dialogue.js'); const {CITY}=await import('/src/content/parse.js'); const g=__g; g.S.voice=0; HTMLMediaElement.prototype.play=function(){st(()=>this.onended&&this.onended(),4);return Promise.resolve()};
 const out=[]; const c=CITY[city]; g.mode='talk'; g.world.enabled=false;
 const iv=setInterval(()=>{ const T=document.querySelector('.talk .task'); if(!T)return; const L=document.querySelector('.talk .line'); const w=T.querySelector('.why .btn'); if(w){w.click();return} const sk=T.querySelector('[data-t=skip]'); if(sk){sk.click();return} const h=T.querySelector('.chips')&&T.querySelector('[data-t=hint]'); if(h){h.click();return} const o=[...T.querySelectorAll('.opt:not(.bad):not(.good)')]; if(o.length&&!T.querySelector('.opt.good')){o[0].click();return} if(L&&L.querySelector('.cont'))L.click(); },12);
 for(const n of Object.values(c.npcs)) for(const t of ['base','medio','avanzato']) for(const gd of (t==='base'?['m','f']:['m'])){ g.S.gender=gd; const W=g.world,N=W.npcs[n.id]; const p=N.g.position; W.pos.set(p.x+Math.sin(N.home)*1.8,p.y,p.z+Math.cos(N.home)*1.8); W.pos.y=W.ground(W.pos.x,W.pos.z); const r=await Promise.race([new Dialogue(W,N,c.dialogs[n.d],t).run(),new Promise(r=>st(()=>r('TIMEOUT '+document.querySelector('.task')?.innerText),20000))]); const S=c.dialogs[n.d].tiers[t].steps, k=S.filter(s=>s.type!=='npc').length; out.push([n.d,t,gd,r&&r.total?(r.total+S.filter(s=>s.type==='say').length===k?'ok':'步数不符 '+r.total+'/'+k):r]); if(typeof r==='string')break }
 clearInterval(iv); return out; }"""
def run(c):
    g=Game({"started":True,"quality":"low","tips":1},640,360); 
    try:
        g.ev("c=>{document.querySelector('.title').remove();__g.enter(c,false)}",c); g.mode('play'); r=g.ev(AUTO,[c,0]); bad=[x for x in r if x[3]!='ok']; return c,len(r),bad,list(dict.fromkeys(g.errs))[:6]
    except Exception as e: return c,0,str(e)[:400],g.errs[:5]
    finally: g.b.close(); g.p.stop()
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(run,sys.argv[1:] or ['roma','firenze','venezia','napoli','cinqueterre','milano','toscana']): print(r)
