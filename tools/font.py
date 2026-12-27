"""把思源宋体按游戏里实际用到的汉字裁剪成一个小字体"""
import re,glob,subprocess,sys
t=''.join(open(f,encoding='utf8').read() for f in glob.glob('src/**/*.js',recursive=True)); c=''.join(sorted(set(re.findall(r'[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef·—…“”‘’《》]',t))))
open('tools/chars.txt','w',encoding='utf8').write(c); subprocess.run([sys.executable,'-m','fontTools.subset','node_modules/@fontsource/noto-serif-sc/files/noto-serif-sc-chinese-simplified-600-normal.woff2','--text-file=tools/chars.txt','--flavor=woff2','--output-file=public/noto-serif-sc-sub.woff2'],check=True); print(len(c))
