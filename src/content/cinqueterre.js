export default {
id:'cinqueterre', name:'Cinque Terre', zh:'五渔村', tag:'Gelato, reti e tuffi', tagZh:'冰淇淋、渔网和跳水',
words:`
barca | la barca | 小船 | La barca blu torna al porto. | 蓝色的小船回港了。
faro | il faro | 灯塔 | Il faro guida le navi. | 灯塔为船只引路。
scoglio | lo scoglio | 礁石 | Mi tuffo dallo scoglio. | 我从礁石上跳进水里。
rete | la rete | 渔网 | Il pescatore ripara la rete. | 渔夫在修补渔网。
ombrellone | l'ombrellone | 沙滩伞 | Abbiamo affittato un ombrellone. | 我们租了一把沙滩伞。
sdraio | la sdraio | 躺椅 | Leggo un libro sulla sdraio. | 我在躺椅上看书。
gelateria | la gelateria | 冰淇淋店 | Davanti alla gelateria c'è la fila. | 冰淇淋店门口排着队。
vigneto | il vigneto | 葡萄园 | I vigneti scendono fino al mare. | 葡萄园一直延伸到海边。
casa | la casa | 房子 | Le case sono di tutti i colori. | 房子五颜六色。
ancora | l'ancora | 船锚 | L'ancora è arrugginita. | 船锚生锈了。
granchio | il granchio | 螃蟹 | Il granchio cammina di lato. | 螃蟹横着走。
salvagente | il salvagente | 救生圈 | Il salvagente è bianco e rosso. | 救生圈是红白相间的。
`,
npcs:{
 chiara:{name:'Chiara', role:'Gelataia', zh:'冰淇淋师', d:'ct_gelato'},
 baciccia:{name:'Baciccia', role:'Pescatore', zh:'老渔夫', d:'ct_mare', story:true},
 luca:{name:'Luca', role:'Ragazzo in vacanza', zh:'度假的年轻人', d:'ct_amici'},
},
dialogs:{
ct_gelato:{title:'Cono o coppetta?', zh:'蛋筒还是纸杯？', text:`
== base
N Ciao! Cono o coppetta? | 你好！蛋筒还是纸杯？
C
+ Un cono piccolo, per favore. | 请给我一个小蛋筒。
- Una cono piccola, per favore. | （性别错了的）请给我一个小蛋筒。 | cono 是阳性：un cono piccolo。coppetta 才是阴性：una coppetta piccola。
- Un cane piccolo, per favore. | 请给我一只小狗。 | cono 是蛋筒，cane 是狗。小狗也很可爱，可惜这里不卖。
N Che gusti vuoi? Puoi scegliere due gusti. | 要什么口味？可以选两种。
B Fragola e pistacchio, per favore. | 草莓和开心果，谢谢。
N Buona scelta! Vuoi anche la panna? | 选得好！要加奶油吗？
F No, [senza] panna, grazie. | 不，不加奶油，谢谢。 | con, per | con 是“带、和”，senza 是“不带、没有”。
N Ecco a te! Sono due euro e ottanta. | 给你！两欧元八十分。
Q 冰淇淋多少钱？ | 2.80 欧元 | 2.18 欧元 | 12.80 欧元
S Che caldo oggi! Quanti gradi ci sono? | 今天真热！多少度？
N Trentadue! Mangia in fretta: si scioglie! | 三十二度！快吃：要化了！
C
+ È il gelato più buono del mondo! | 这是全世界最好吃的冰淇淋！
- È il gelato più bene del mondo! | （词性错了的）…… | bene 是副词，形容食物要用形容词 buono：il più buono。
- È il gelato più caldo del mondo! | 这是全世界最热的冰淇淋！ | caldo 是“热”，freddo 是“冷”。
G 最高级 | il più + 形容词 + di：il gelato più buono del mondo（世界上最好吃的冰淇淋）。直接加强语气用 -issimo：buonissimo, caldissimo。
== medio
N Ciao! Vuoi assaggiare il gusto del mese? È limone, basilico e miele. | 你好！要尝尝本月特色口味吗？柠檬、罗勒加蜂蜜。
C
+ Volentieri! Che abbinamento strano... ma funziona! | 好啊！奇怪的搭配……不过很搭！
- Volentieri! Che abbigliamento strano... ma funziona! | 好啊！奇怪的穿搭…… | abbinamento 是“搭配（味道、颜色）”，abbigliamento 是“服装”。
- Volentieri! Che abbinamento strana... ma funziona! | （性别错了的）…… | abbinamento 是阳性：strano。
N Lo so! All'inizio nessuno ci credeva, invece adesso è il più venduto. | 我知道！一开始没人看好，现在却卖得最好。
Q 这个口味现在卖得怎么样？ | 卖得最好 | 没人买 | 已经停售
B Come ti è venuta quest'idea? | 你是怎么想到这个主意的？
N Mia nonna metteva il basilico dappertutto, perfino nel caffè! | 我奶奶什么东西都放罗勒，连咖啡里都放！
F Se fossi in te, le [dedicherei] un gusto. | 我要是你，就用她的名字命名一种口味。 | dedicassi, dedico | se fossi in te（我要是你）后面的主句用条件式。
N L'ho già fatto: si chiama «Nonna Pina» e c'è dentro di tutto. | 已经有了：叫“皮娜奶奶”，里面什么都有。
C
+ Allora prendo quello, tanto non sono a dieta. | 那我就要那个，反正我又没在减肥。
- Allora prendo quello, tanto non sono la dieta. | （搭配错了的）…… | “在减肥”是 essere a dieta。
- Allora prendo quella nonna. | 那我要那位奶奶。 | 指口味（gusto，阳性）用 quello。奶奶是非卖品。
N:perfetto Grande! Te ne metto una pallina in più. | 爽快！我多给你加一个球。
S Sei un angelo! Tornerò tutti i giorni finché resto qui. | 你真是天使！我在这儿的每一天都会来。
G se fossi in te | “我要是你”：Se fossi in te, accetterei. 对 Lei 说 se fossi in Lei。这是口语里给建议最常用的一句。
== avanzato
N Occhio, quello verde fluorescente lo tengo solo per ridere: il vero pistacchio è marroncino, quasi triste. | 当心，那个荧光绿的我只是摆着逗乐的：真正的开心果冰淇淋是浅褐色的，看着都有点丧。
C
+ Quindi più è brutto, più c'è da fidarsi? | 所以越丑越可信？
- Quindi più è brutto, più c'è da sfidarsi? | 所以越丑越该互相挑战？ | fidarsi 是“信任”，sfidarsi 是“互相挑战”。一个 s 差很多。
- Quindi il più brutto è il più c'è da fidarsi? | （结构错了的）…… | “越……越……”是 più..., più...，不加冠词。
N Esatto! Diffida anche delle montagne di gelato: se sta su da solo, è tutta aria e grassi. | 没错！堆成小山的冰淇淋也别信：能自己立得住的，全是空气和油脂。
Q Perché bisogna diffidare delle montagne di gelato? | Perché contengono troppa aria e grassi | Perché costano di più | Perché si sciolgono subito
B Non ci avevo mai fatto caso. | 我以前从没注意过。
N È che la gente mangia con gli occhi. D'altronde anch'io, da piccola, sceglievo sempre il puffo. | 人们都是用眼睛吃东西的。话说回来，我小时候也总选“蓝精灵”口味。
F Che poi, di cosa [sapesse] il puffo, nessuno l'ha mai capito. | 话说“蓝精灵”到底是什么味，从来没人弄明白。 | sapeva di, saprebbe | 间接疑问句提到前面、又带不确定语气时，用虚拟式：di cosa sapesse。
N Di infanzia! Ed è l'unico ingrediente che non riesco a farmi consegnare dai fornitori. | 童年的味道！这也是唯一一种供应商送不来的原料。
C
+ Questa dovresti farla stampare sulle coppette. | 这句话你该印在纸杯上。
- Questa dovresti farla stampato sulle coppette. | （动词形式错了的）…… | “让人做某事”是 fare + 原形：farla stampare。
- Questa dovresti farla sciogliere sulle coppette. | 这句话你该让它在纸杯上融化。 | sciogliere 是“融化”，stampare 是“印刷”。
N Buona idea! Ti assumo come ufficio marketing. Stipendio: due palline al giorno. | 好主意！聘你当市场部。工资：每天两个球。
S Facciamo tre e firmo subito. | 三个，我马上签字。
N:perfetto Sai trattare, eh? E tre siano! | 你挺会讲价啊？三个就三个！
G più... più... | “越……越……”：Più studio, più mi piace.（越学越喜欢。）反过来：meno... meno...；混搭也行：più dormo, meno ho voglia di alzarmi。
`},
ct_mare:{title:'Il mare di Baciccia', zh:'老渔夫的海', text:`
== base
N Buongiorno! Oggi il mare è calmo. | 早上好！今天海面很平静。
C
+ Sì, è una bella giornata! | 是啊，天气真好！
- Sì, è un bel giornata! | （性别错了的）天气真好！ | giornata 是阴性：una bella giornata。giorno 才是阳性：un bel giorno。
- Sì, è un bel giornale! | 是啊，好一份报纸！ | giornata 是“一天”，giornale 是“报纸”。
N Ma domani piove. Lo dicono le mie ginocchia. | 不过明天要下雨。我的膝盖说的。
B Che tempo fa in inverno? | 冬天天气怎么样？
N Fa freddo e c'è molto vento. Le onde sono alte come le case! | 很冷，风很大。浪跟房子一样高！
Q 冬天这里怎么样？ | 又冷风又大 | 下雪很多 | 又暖又晴
F Che pesci [ci sono] in questo mare? | 这片海里有什么鱼？ | c'è, sono ci | 主语 pesci 是复数，用 ci sono。
N Acciughe, polpi, orate... Tu sai nuotare? | 凤尾鱼、章鱼、金头鲷……你会游泳吗？
C
+ Sì, ma non so nuotare bene. | 会，但游得不好。
- Sì, ma non conosco nuotare bene. | （动词错了的）会，但游得不好。 | “会做某事”用 sapere + 原形；conoscere 是“认识（人、地方）”。
- Sì, ma non so notare bene. | 会，但我不太会注意。 | nuotare 是“游泳”，notare 是“注意到”。
N Allora stai vicin{o/a} alla spiaggia, mi raccomando! | 那就待在沙滩附近，千万记住！
S A che ora parte la barca? | 船几点开？
N Alle cinque di mattina. I pesci non aspettano! | 早上五点。鱼可不等人！
G 天气怎么说 | fa caldo 热，fa freddo 冷，c'è il sole 有太阳，c'è vento 有风，piove 下雨，nevica 下雪，è nuvoloso 多云。Che tempo fa? = 天气怎么样？
== medio
N Tu sei quello che ieri ha urlato per una medusa grande così? | 昨天被这么点儿大的水母吓得大叫的就是你吧？
C
+ Non era così piccola! E poi mi ha preso alla sprovvista. | 它没那么小！再说它是突然冒出来的。
- Non era così piccola! E poi mi ha preso alla provvista. | …… | “措手不及”是 prendere alla sprovvista；provvista 是“储备物资”。
- Non ero così piccola! E poi l'ho presa a cena. | 我没那么小！而且我把它带去吃晚饭了。 | 说水母用第三人称 era。被吓一跳是 prendere alla sprovvista。
N Ah ah! Quand'ero giovane, una volta ne pescai una che pesava come mio fratello. | 哈哈！我年轻时有一回捞上来一只，跟我弟弟一样重。
B Che cosa ne hai fatto? | 你把它怎么样了？
N L'ho ributtata in mare. Il mare dà, ma vuole anche indietro. | 我把它扔回海里了。大海会给予，也要你归还。
Q 他怎么处理那只水母？ | 放回海里 | 卖给餐馆 | 送给弟弟
F Il mare è cambiato molto [da quando] eri ragazzo? | 从你小时候到现在，大海变了很多吗？ | quando da, mentre | “自从……以来”是 da quando。
N Eccome! Una volta le reti si rompevano per il peso. Adesso tiro su più plastica che acciughe. | 变大了！以前渔网重得会断。现在捞上来的塑料比凤尾鱼还多。
C
+ È terribile. Si può fare qualcosa? | 太糟糕了。能做点什么吗？
- È terribile. Si può fare qualche cose? | （单复数错了的）…… | qualche 后面永远跟单数：qualche cosa；更常说 qualcosa。
- È terribile. La plastica si mangia fritta? | 太糟糕了。塑料是炸着吃吗？ | 还是别了。
N Noi la plastica la portiamo a terra. Prima non ce la lasciavano nemmeno scaricare, pensa un po'! | 我们把塑料带回岸上。以前还不许我们卸下来呢，你想想！
S Domani mattina vengo ad aiutarti. | 明天早上我来帮你。
N:perfetto Alle cinque, allora. E non portare banane: portano sfortuna! | 那就五点。别带香蕉：会带来厄运！
G 倒装 + 代词重复 | 口语里常把宾语提前再用代词重复一次：La plastica la portiamo a terra. / Il caffè lo prendo dopo. 强调话题，听起来非常地道。
== avanzato
N I giovani dicono che il mare è libertà. Io dico che è un padrone, e di quelli che non danno preavviso. | 年轻人说大海就是自由。我说它是个老板，还是从不提前打招呼的那种。
C
+ Eppure non l'ha mai lasciato, questo padrone. | 可您从来没离开过这个老板。
- Eppure non l'ha mai lasciata, questa padrona di casa. | 可您从来没离开过这位女房东。 | padrone 在这里指“主人、老板”，呼应的是阳性的 mare。
- Eppure non lo ha mai lasciare, questo padrone. | （动词形式错了的）…… | 近过去时用过去分词：ha lasciato。
N Ci ho provato, una volta. Tre mesi in fabbrica, a Genova. Mi mancava l'aria, e il pesce sapeva di camion. | 试过一回。在热那亚的工厂待了三个月。我喘不过气，鱼也一股卡车味儿。
Q Perché Baciccia è tornato al mare? | Gli mancava la sua vita di prima | La fabbrica ha chiuso | Aveva comprato un camion
F C'è chi [passa] la vita a cercare il proprio posto; Lei l'ha capito in tre mesi. | 有些人一辈子都在找自己的位置，您三个月就明白了。 | passano, passino | c'è chi（有人）后面用第三人称单数。
N Non farmi più saggio di quel che sono. È che non so fare altro! | 别把我说得太有智慧。我只不过是别的什么都不会！
B Saper fare bene una cosa sola è già una rarità. | 能把一件事做好，已经很难得了。
N:boh Sarà. Ma quando la nebbia si mangia la costa, vorresti tanto saper fare il ragioniere. | 也许吧。可当大雾把海岸一口吞掉的时候，你会特别希望自己是个会计。
C
+ Che cosa fa, in quei momenti? | 那种时候您怎么办？
- Che cosa farebbe, in quei momenti, se sia un ragioniere? | （语气错了的）…… | 不可能的假设用 se fosse，不用 se sia。
- Che cosa mangia la nebbia, di solito? | 雾一般吃什么？ | mangiarsi la costa 是比喻：雾“吞没”了海岸。
N Spengo il motore e ascolto. Le campane della chiesa, le onde sugli scogli, un cane. La terra parla sempre, se stai zitto. | 我关掉发动机，听。教堂的钟、礁石上的浪、一条狗。只要你安静，陆地总会说话。
S È la lezione d'italiano più bella che abbia mai ricevuto. | 这是我上过的最美的一堂意大利语课。
N Italiano? Questo è genovese, solo che l'ho tradotto. | 意大利语？这是热那亚话，我给你翻译了而已。
G c'è chi... | “有人……，有人……”：C'è chi parte e c'è chi resta.（有人走，有人留。）chi 相当于 la persona che，动词永远单数。
`},
ct_amici:{title:'Un tuffo insieme', zh:'一起跳下去', text:`
== base
N Ciao! Io sono Luca. Come ti chiami? | 嗨！我是卢卡。你叫什么名字？
C
+ Ciao! Mi chiamo Li. E tu, di dove sei? | 嗨！我叫李。你呢，你是哪里人？
- Ciao! Mi chiamo Li. E tu, di dove è? | （变位错了的）你是哪里人？ | 主语是 tu，用 sei：di dove sei?
- Ciao! Ti chiami Li. E io, chi sono? | 嗨！你叫李。那我是谁？ | 人称全反了。我叫：mi chiamo；你叫：ti chiami。
N Di Torino. Sono qui in vacanza con mia sorella. | 都灵。我和妹妹来这儿度假。
Q Luca 和谁一起来的？ | 妹妹 | 妈妈 | 女朋友
B Che cosa fai nel tempo libero? | 你空闲时间做什么？
N Gioco a calcio e suono la chitarra. E tu? | 我踢足球、弹吉他。你呢？
F Mi piace viagg[iare] e fotografare. | 我喜欢旅行和拍照。 | io, iando | mi piace 后面接动词原形：mi piace viaggiare。
N Fantastico! Domani andiamo in barca. Vieni con noi? | 太棒了！明天我们去坐船。你跟我们一起来吗？
S Volentieri! A che ora ci vediamo? | 好啊！我们几点见？
N Alle nove davanti alla gelateria. | 九点，在冰淇淋店门口。
C
+ Perfetto! A domani! | 好极了！明天见！
- Perfetto! A ieri! | 好极了！昨天见！ | ieri 昨天，oggi 今天，domani 明天。
- Perfetto! Addio per sempre! | 好极了！永别了！ | addio 是“永别”。约好明天见面，说 a domani 就行。
G 见面和告别 | a domani 明天见，a dopo 待会儿见，a presto 回头见，ci vediamo 再见（约好还会见）。giocare a + 运动，suonare + 乐器：gioco a tennis, suono il piano。
== medio
N Dai, vieni! L'acqua è fantastica! Ti sei già tuffat{o/a} da quello scoglio? | 来呀！水可舒服了！你从那块礁石上跳过了吗？
C
+ Non ancora... Soffro un po' di vertigini. | 还没……我有点恐高。
- Non ancora... Soffio un po' di vertigini. | 还没……我吹出一点眩晕。 | soffrire → soffro（受苦、患有），soffiare → soffio（吹气）。
- Non già... Soffro un po' di vertigini. | （副词错了的）…… | “还没有”是 non ancora；già 是“已经”。
N Ma va'! Sono solo quattro metri. L'anno scorso avevo paura anch'io, poi mia sorella mi ha spinto! | 哎呀！才四米高。去年我也怕，后来我妹把我推下去了！
Q Luca 去年是怎么跳下去的？ | 被妹妹推下去的 | 自己鼓起勇气 | 跟着教练
B Prometti che non mi spingi? | 你保证不推我？
N Promesso! Contiamo fino a tre e ci buttiamo insieme. | 保证！我们数到三，一起跳。
F Aspetta, [mi tolgo] prima gli occhiali! | 等等，我先把眼镜摘掉！ | mi metto, mi tolto | togliersi 是“脱、摘”，mettersi 是“穿、戴”。
N Ok. Uno, due... Sei pront{o/a}? | 好。一、二……准备好了吗？
C
+ No! Cioè, sì! Andiamo prima che cambi idea! | 没！不是，好了！趁我还没改主意，走吧！
- No! Cioè, sì! Andiamo prima che cambio idea! | （语气错了的）…… | prima che 后面用虚拟式：prima che cambi idea。
- No! Cioè, sì! Andiamo dopo che cambi l'acqua! | 没！不是，好了！等你换了水我们再去！ | prima che 是“在……之前”。海水不太好换。
N:perfetto Tre! Uuuh! Allora, com'è stato? | 三！呜呼！怎么样？
S Bellissimo! Lo rifacciamo subito! | 太爽了！马上再来一次！
N Lo sapevo! Stasera grigliata sulla spiaggia: non puoi mancare. | 我就知道！今晚沙滩烧烤，你一定得来。
G prima di / prima che | 主语相同用 prima di + 原形：Mangio prima di uscire. 主语不同用 prima che + 虚拟式：Esco prima che piova.（在下雨之前我出门。）
== avanzato
N Ti posso fare una domanda un po' strana? Tu, quando pensi, in che lingua pensi? | 能问你个有点怪的问题吗？你思考的时候，用的是哪种语言？
C
+ Dipende: litigo in cinese e faccio i conti in cinese, ma ormai sogno un po' in italiano. | 看情况：吵架用中文，算账用中文，不过做梦已经有点意大利语了。
- Dipende: litigo in cinese e faccio i conti in cinese, ma ormai sono un sogno in italiano. | ……不过我已经是意大利语里的一个梦。 | sognare 是“做梦”，动词用 sogno；essere un sogno 是“美得像梦”。
- Dipende: litigo di cinese e faccio i conti di cinese. | （介词错了的）…… | “用某种语言”是 in：in cinese, in italiano。
N Che figata! Io a malapena me la cavo con l'inglese. All'esame ho detto «I am boring» invece di «bored». | 太酷了！我英语也就勉强应付。考试时我把“我很无聊”说成了“我是个无聊的人”。
B Capita a tutti: la lingua si impara a forza di figuracce. | 人人都会这样：语言就是靠一次次出丑学会的。
N Raccontami la tua peggiore, allora. Adesso me la devi! | 那跟我讲讲你最糗的一次。你欠我的！
C
+ Al ristorante ho chiesto un piatto senza preservativi. Volevo dire conservanti. | 在餐厅，我说要一份不含避孕套的菜。我本来想说防腐剂。
- Al ristorante ho chiesto un piatto senza conservanti. | 在餐厅，我说要一份不含防腐剂的菜。 | 这句完全正确，所以一点也不糗。conservanti 是防腐剂，而 preservativi 是避孕套，这是外国人最经典的口误。
- Al ristorante ho chiesto un piatto senza conservatori. | 在餐厅，我说要一份不含保守派的菜。 | conservatori 是“保守派”或“音乐学院”（复数）。也算糗，不过经典的那个更糗。
N Nooo! Sto morendo! E il cameriere? | 不——会——吧！笑死我了！那服务员呢？
F Ha risposto, serissimo, che di solito non ne [mettevano]. | 他一脸严肃地回答说，他们一般不放。 | mettono, metteranno | 间接引语：主句是过去时，原话的现在时要变成未完成过去时。
N:chevuoi Un professionista! Senti, resta fino a venerdì. Secondo me hai ancora un sacco di figuracce da fare. | 真专业！听着，待到星期五吧。我觉得你还有一大堆丑要出呢。
Q Perché Luca invita Li a restare? | Perché si diverte in sua compagnia | Perché deve studiare inglese | Perché cerca un cameriere
S Se me lo chiedi così, come faccio a dirti di no? | 你都这么说了，我怎么拒绝？
N Appunto! Dai, l'ultimo che arriva in acqua paga il gelato! | 就是嘛！走，最后一个下水的请吃冰淇淋！
G 间接引语的时态 | 主句是过去时：现在时 → 未完成过去时（«Non ne mettiamo» → Ha detto che non ne mettevano）；近过去时 → 愈过去时；将来时 → 过去条件式（«Verrò» → Ha detto che sarebbe venuto）。
`},
},
story:`
N Nino, quello che accordava l'organo della chiesa? Veniva in barca con me. Vomitava sempre, poveretto. | 尼诺，给教堂管风琴调音的那个？他跟我出过海。老是吐，可怜的家伙。
N L'ultima mattina è salito sullo scoglio con questa in mano. Pensavo che la buttasse in mare. | 最后那天早上，他拿着这个爬上了礁石。我以为他要把它扔进海里。
N Invece me l'ha data. «Tienila asciutta», mi ha detto. E io l'ho tenuta asciutta. | 结果他给了我。“别让它沾水。”他说。我就一直没让它沾过水。
`,
postcard:{date:'Vernazza, 30 giugno 1967', text:`
Cara Lucia, | 亲爱的露琪亚：
stamattina mi sono tuffato da uno scoglio altissimo. | 今天早上，我从一块很高的礁石上跳了下去。
Un vecchio mi ha detto: «Il coraggio non è non avere paura, è saltare lo stesso». | 有位老人对我说：“勇气不是不害怕，而是害怕也照样跳。”
Sott'acqua c'era un silenzio perfetto, e in quel silenzio ho sentito il tuo nome. | 水下是完美的寂静，而在那片寂静里，我听见了你的名字。
Ho sei diapason, ma nessuno suona come lui. | 我有六把音叉，却没有一把能奏出那样的声音。
Mi resta un ultimo lavoro a Milano, poi non avrò più scuse. | 我在米兰还有最后一份活，之后就再也没有借口了。
Nino | 尼诺
`},
game:{kind:'assemble', station:'gelato', title:'Una pallina in più', zh:'听口味，按顺序堆冰淇淋球', ordered:false, items:{
 fragola:'la fragola|草莓', pistacchio:'il pistacchio|开心果', cioccolato:'il cioccolato|巧克力', limone:'il limone|柠檬', nocciola:'la nocciola|榛子', stracciatella:'la stracciatella|碎巧克力牛奶', mirtillo:'il mirtillo|蓝莓', panna:'la panna|鲜奶油'},
orders:`
== base
Un cono con fragola e limone, per favore. | 请来一个草莓加柠檬的蛋筒。 | fragola limone
Vorrei cioccolato e nocciola, con la panna. | 我想要巧克力和榛子，加奶油。 | cioccolato nocciola panna
Due palline di pistacchio, grazie. | 两个开心果球，谢谢。 | pistacchio pistacchio
Mirtillo, stracciatella e fragola! | 蓝莓、碎巧克力和草莓！ | mirtillo stracciatella fragola
== medio
Qualcosa di fresco: limone e un gusto alla frutta, ma non la fragola. | 来点清爽的：柠檬，再来一种水果味，但不要草莓。 | limone mirtillo
Una pallina di nocciola e il doppio di cioccolato. | 一个榛子球，巧克力要两倍。 | nocciola cioccolato cioccolato
Vorrei la stracciatella. La panna no, sono intollerante... ah già, allora solo limone! | 我想要碎巧克力。奶油不要，我乳糖不耐……哎对了，那就只要柠檬！ | limone
Per il bambino fragola e panna. Per me niente, guardo soltanto. | 给孩子草莓加奶油。我不要，看看就好。 | fragola panna
== avanzato
Mi lascio tentare dal pistacchio. E, già che ci siamo, aggiunga la nocciola; la panna, però, lasciamola perdere. | 我抵挡不住开心果的诱惑。既然来了，再加个榛子吧；奶油嘛，就算了。 | pistacchio nocciola
Tutto tranne il cioccolato, direbbe il mio dentista. Io invece dico: cioccolato, e per giunta doppio! | 我的牙医会说：除了巧克力都行。而我偏说：巧克力，还要双份！ | cioccolato cioccolato
Se il pistacchio è finito, ripiego sulla stracciatella. Ah, ce n'è ancora? Allora come non detto: uno, e con la panna. | 开心果要是卖完了，我就凑合要碎巧克力。啊，还有？那当我没说：来一个开心果，加奶油。 | pistacchio panna
Quello blu che fa la lingua viola, più quello giallo per par condicio, e sopra una nuvola bianca. | 那个会把舌头染紫的蓝色的，为了公平再来个黄色的，上面加一朵白云。 | mirtillo limone panna
`},
};
