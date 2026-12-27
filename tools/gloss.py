"""tools/gloss.txt → src/content/gloss.json（顺带去掉会泄露答案的备注）"""
import json,re
fix={'perdo':'丢失；输','pesi':'称重；使人感到沉重','provarti':'试穿你；考验你','rompe':'打碎；（si rompe）坏掉','spedito':'寄出了的','stampato':'印刷了的','strana':'奇怪的','torta':'蛋糕'}
g={}
for l in open('tools/gloss.txt',encoding='utf8'):
    f=[re.sub(r'（错误[^）]*）','',x) for x in l.rstrip('\n').split('|')]
    if f[0] in fix: f[3]=fix[f[0]]
    if f[0]=='provarti': f[1]='provare+ti'
    g[f[0]]=f[1:]
json.dump(g,open('src/content/gloss.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':')); print(len(g))
