import sys; sys.path.insert(0,'tools'); from play import Game
S=sys.argv[1]; g=Game(); pg=g.pg; pg.wait_for_timeout(1200); g.shot(f"{S}/g0.png")
pg.click("[data-a=go]"); pg.wait_for_timeout(500); g.shot(f"{S}/g1.png"); pg.click(".su [data-a=ok]"); pg.wait_for_timeout(3000); g.shot(f"{S}/g2.png")
pg.wait_for_selector(".arrive",timeout=20000); pg.wait_for_timeout(1500); g.shot(f"{S}/g3.png"); g.mode('play'); pg.wait_for_timeout(1500); g.shot(f"{S}/g4.png")
pg.click("[data-go='npc:sofia']"); g.mode('talk',15000); pg.wait_for_timeout(1500); g.shot(f"{S}/g5.png"); pg.wait_for_selector(".opt",timeout=15000); pg.wait_for_timeout(400); g.shot(f"{S}/g6.png")
g.close()
