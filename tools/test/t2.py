import sys; sys.path.insert(0,'tools'); from play import Game
S=sys.argv[1]; img="data:image/gif;base64,R0lGODlhAQABAAAAACw="
g=Game({"started":True,"tips":1,"tier":"medio","stories":{"roma":1}}); pg=g.pg
g.ev("()=>{document.querySelector('.title').remove();__g.enter('roma',false)}"); g.mode('play'); pg.wait_for_timeout(1500); pg.click("[data-go=card]"); pg.wait_for_selector(".pcw",timeout=25000); pg.wait_for_timeout(1100); g.shot(f"{S}/h0.png"); pg.wait_for_timeout(4500); g.shot(f"{S}/h1.png"); pg.click(".bare .close"); pg.wait_for_timeout(800)
pg.click("[data-a=map]"); g.mode('map'); pg.wait_for_timeout(3200); g.shot(f"{S}/h2.png"); pg.click(".m-b"); g.mode('play'); pg.wait_for_timeout(800)
pg.click("[data-go=game]"); pg.wait_for_selector(".mini",timeout=20000); pg.wait_for_timeout(3000); g.shot(f"{S}/h3.png"); pg.click("[data-a=text]"); pg.mouse.click(400,400); pg.mouse.click(520,400); pg.wait_for_timeout(900); g.shot(f"{S}/h4.png"); g.close()
