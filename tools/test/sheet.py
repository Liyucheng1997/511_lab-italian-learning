import sys
from PIL import Image
S=sys.argv[1]; cols=int(sys.argv[2]); w=int(sys.argv[3]); fs=sys.argv[4:]
ims=[Image.open(f"{S}/{f}.png").convert("RGB") for f in fs]; h=int(w*ims[0].height/ims[0].width); W=Image.new("RGB",(cols*w,-(-len(fs)//cols)*h))
[W.paste(im.resize((w,h)),((i%cols)*w,(i//cols)*h)) for i,im in enumerate(ims)]; W.save(f"{S}/sheet.png")
