import sys,time; sys.path.insert(0,'tools'); from play import Game
t=time.time(); g=Game(None,1280,720,sys.argv[1]); print(sys.argv[1],'load %.1fs'%(time.time()-t))
print(g.ev("()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;if(performance.now()-t>4000)r({fps:(n/4).toFixed(1),gpu:(()=>{const c=document.createElement('canvas').getContext('webgl2'),e=c.getExtension('WEBGL_debug_renderer_info');return c.getParameter(e.UNMASKED_RENDERER_WEBGL)})()});else requestAnimationFrame(f)};f()})")); g.close()
