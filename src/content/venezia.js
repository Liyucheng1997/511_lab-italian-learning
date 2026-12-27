export default {
id:'venezia', name:'Venezia', zh:'威尼斯', tag:'Canali, maschere e nebbia', tagZh:'运河、面具与晨雾',
words:`
gondola | la gondola | 贡多拉 | La gondola scivola sull'acqua. | 贡多拉在水面滑行。
canale | il canale | 运河 | Il canale è stretto e silenzioso. | 这条运河又窄又安静。
ponte | il ponte | 桥 | Attraversiamo il ponte di pietra. | 我们走过石桥吧。
campanile | il campanile | 钟楼 | Il campanile suona mezzogiorno. | 钟楼敲响正午的钟声。
maschera | la maschera | 面具 | A Carnevale tutti portano una maschera. | 狂欢节时人人都戴面具。
palo | il palo | 木桩 | La barca è legata al palo. | 船拴在木桩上。
vetrina | la vetrina | 橱窗 | La vetrina è piena di maschere. | 橱窗里摆满了面具。
pozzo | il pozzo | 水井 | In ogni campo c'è un pozzo. | 每个小广场都有一口井。
remo | il remo | 船桨 | Il gondoliere usa un solo remo. | 贡多拉船夫只用一支桨。
leone | il leone | 狮子 | Il leone è il simbolo di Venezia. | 狮子是威尼斯的象征。
gabbiano | il gabbiano | 海鸥 | Il gabbiano guarda il mio panino. | 海鸥盯着我的三明治。
albergo | l'albergo | 旅馆 | L'albergo è vicino al ponte. | 旅馆在桥附近。
valigia | la valigia | 行李箱 | La valigia è troppo pesante. | 行李箱太重了。
`,
npcs:{
 alvise:{name:'Alvise', role:'Gondoliere', zh:'贡多拉船夫', d:'ve_gondola'},
 marina:{name:'Marina', role:"Receptionist dell'albergo", zh:'旅馆前台', d:'ve_hotel'},
 fosca:{name:'Fosca', role:'Mascheraia', zh:'面具匠人', d:'ve_maschere', story:true},
},
dialogs:{
ve_gondola:{title:'Gondola, gondola!', zh:'坐贡多拉', text:`
== base
N Gondola, gondola! Vuole fare un giro? | 贡多拉，贡多拉！想坐一圈吗？
C
+ Sì, ma quanto costa? | 想，不过要多少钱？
- Sì, ma quanto è costa? | （多了 è 的）想，不过要多少钱？ | costa 本身就是动词，不需要再加 è。
- Sì, ma quanti anni ha? | 想，不过您多大了？ | 问价格用 quanto costa；quanti anni ha 是问年龄。
N Novanta euro per mezz'ora. | 半小时九十欧元。
Q 坐多长时间？ | 半小时 | 一小时 | 九十分钟
B Siamo in due. Va bene? | 我们两个人。可以吗？
N Certo! La barca porta cinque persone. Dove volete andare? | 当然！船能坐五个人。你们想去哪儿？
F Vogliamo vedere [il] Ponte di Rialto. | 我们想看里亚托桥。 | lo, la | ponte 是阳性，普通辅音开头用 il。
N Bene! Andiamo sempre dritto e poi a sinistra. | 好！一直往前，然后左转。
S È lontano da qui? | 离这儿远吗？
N No, è vicino. Attenzione alla testa: il ponte è basso! | 不远，很近。小心头：桥很矮！
C
+ Grazie! Che bella vista! | 谢谢！风景真美！
- Grazie! Che bella vita da testa! | 谢谢！多美的头的生活！ | vista 是“风景、视野”，vita 是“生活”。
- Aiuto! Sono un ponte! | 救命！我是一座桥！ | 您是乘客。桥在上面。
G 方向表达 | sempre dritto 一直走，a destra 向右，a sinistra 向左，davanti a 在……前面，accanto a 在……旁边，vicino a 靠近，lontano da 离……远。
== medio
N Sali, sali! Attento al gradino, che è scivoloso. | 上来，上来！当心台阶，滑得很。
C
+ Grazie! Non sono mai salit{o/a} su una gondola prima d'ora. | 谢谢！我以前从没坐过贡多拉。
- Grazie! Non ho mai salito su una gondola prima d'ora. | （助动词错了的）我以前从没坐过贡多拉。 | salire 表示“登上”时用 essere：sono salito / salita。
- Grazie! Non sono mai uscito da una gondola prima d'ora. | 谢谢！我以前从没下过贡多拉。 | 那您岂不是在船上出生的？“登上”是 salire。
N Allora ti racconto un segreto: tutte le gondole sono storte. Un lato è più largo dell'altro di ventiquattro centimetri. | 那我告诉你个秘密：所有贡多拉都是歪的。一边比另一边宽二十四厘米。
Q 贡多拉有什么特别之处？ | 左右不对称 | 能坐二十四人 | 船底是平的
B Davvero? E perché le fanno così? | 真的？为什么要做成这样？
N Perché il gondoliere rema da una parte sola. Se fosse dritta, gireremmo in tondo! | 因为船夫只在一边划。要是船是正的，我们就会原地打转！
F Ingegnos[o]! Quanto tempo ci hai messo a imparare? | 真聪明！你学了多久？ | a, i | 泛指“这件事很巧妙”时用阳性单数 ingegnoso。
N Dieci anni. Mio padre diceva: prima impari l'acqua, poi il remo, e solo alla fine le canzoni. | 十年。我爸说：先学懂水，再学桨，最后才学唱歌。
C
+ A proposito, ce ne canti una? | 说到这个，给我们唱一首呗？
- A proposito, ci ne canti una? | （代词没变形的）给我们唱一首呗？ | ci 在 ne 前面变成 ce：ce ne canti una。
- A proposito, mi canti l'acqua? | 说到这个，你给我唱一下水？ | 想说“唱一首（歌）”用 ne：me ne canti una。
N:boh Va bene, ma se piove poi non è colpa mia. | 行吧，不过要是唱下雨了可不怪我。
S Correrò il rischio! | 我愿意冒这个险！
G su, da, in 与交通 | 上下交通工具：salire su un treno / in macchina；scendere dal treno / dalla macchina。“乘坐”用 in：in treno, in barca；走路是 a piedi。
== avanzato
N Un tempo eravamo diecimila, sa? Oggi siamo poco più di quattrocento, e quasi tutti figli di gondolieri. | 您知道吗，以前我们有上万人。如今四百出头，几乎都是船夫的儿子。
C
+ Dev'essere un mestiere che si tramanda più che imparare. | 这一行想必更多是靠传承，而不只是学来的。
- Dev'essere un mestiere che si tradisce più che imparare. | 这一行想必更多是靠背叛…… | tramandare 是“代代相传”，tradire 是“背叛”。
- Dovrebbe essere stato un mestiere che tramandasse. | （时态语气都乱了的）…… | 表推测用 deve essere + 名词；关系从句说的是事实，用直陈式。
N Proprio così. Anche se la prima gondoliera, qualche anno fa, ha fatto cadere più di un pregiudizio in acqua. | 正是。不过几年前出了第一位女船夫，把不少偏见都扔进了水里。
Q Che cosa ha fatto la prima gondoliera? | Ha sfidato i pregiudizi | È caduta in acqua | Ha smesso di remare
B Era ora che succedesse! | 早就该这样了！
N Venezia cambia, sì. Ma d'inverno, quando i turisti se ne vanno e cala la nebbia, è ancora quella di Goldoni. | 威尼斯是在变。可到了冬天，游客走了，雾气落下来，它还是哥尔多尼笔下的那座城。
C
+ Non ti pesa condividerla con milioni di sconosciuti? | 跟几百万陌生人分享它，你不觉得累吗？
- Non ti pesi condividerla con milioni di sconosciuti? | （变位错了的）…… | 主语是 condividerla 这件事，第三人称单数：non ti pesa。
- Non ti pesa quanto pesano i turisti? | 你称过游客有多重吗？ | pesare a qualcuno 是“让某人感到沉重”，和称体重不是一回事。
N:chevuoi E che ci vuoi fare? Senza di loro moriremmo di fame, con loro moriamo di folla. | 有什么办法？没他们我们会饿死，有他们我们会挤死。
F Ci vorrebbe un equilibrio, [per quanto] difficile sia trovarlo. | 需要一个平衡，不管它多难找到。 | benché, nonostante | per quanto + 形容词 + 虚拟式表示“不管多么……”：per quanto difficile sia。
N Parli come un filosofo. Attento, però: in gondola i filosofi si siedono al centro, sennò ci ribaltiamo. | 你说话像个哲学家。不过当心：在贡多拉上，哲学家要坐中间，不然会翻船。
S Allora mi siedo e sto zitt{o/a}: la città parla da sola. | 那我坐下不说话了：这座城自己会说。
N:perfetto Ecco. Questo l'hai capito prima di tanti altri. | 对了。这一点你比很多人都懂得早。
G per quanto + congiuntivo | “尽管、不管多么”：Per quanto ci provi, non riesco a dormire.（不管怎么努力都睡不着。）比 anche se 更有文气，后面必用虚拟式。
`},
ve_hotel:{title:'In albergo', zh:'旅馆入住', text:`
== base
N Buonasera! Ha una prenotazione? | 晚上好！您有预订吗？
C
+ Sì, ho prenotato una camera singola. | 有，我订了一间单人房。
- Sì, ho prenotato una camera sola. | 有，我订了一间孤独的房间。 | 单人房是 camera singola，双人房是 camera doppia（两张床）或 matrimoniale（大床）。
- Sì, ho prenotato una camicia singola. | 有，我订了一件单人衬衫。 | camera 是房间，camicia 是衬衫。
N Perfetto. Il passaporto, per favore. | 好的。请出示护照。
B Ecco il mio passaporto. | 这是我的护照。
N Grazie. La Sua camera è la numero ventotto, al secondo piano. | 谢谢。您的房间是 28 号，在三楼。
Q 房间号是多少？ | 28 | 82 | 38
S A che ora è la colazione? | 早餐几点？
N Dalle sette alle dieci. La password del Wi-Fi è sulla chiave. | 七点到十点。Wi-Fi 密码写在钥匙牌上。
F C'è [l'] ascensore? | 有电梯吗？ | il, lo | ascensore 以元音开头，冠词缩成 l'。
N:boh Purtroppo no. Ma le scale sono molto belle! | 可惜没有。不过楼梯很漂亮！
C
+ Va bene. Mi può aiutare con la valigia? | 好吧。能帮我提一下行李吗？
- Va bene. Mi può aiutare con la famiglia? | 好吧。您能帮我处理一下家人吗？ | valigia 是行李箱，famiglia 是家人。读音有点像。
- Va bene. Può aiutare io con la valigia? | （代词错了的）能帮我提一下行李吗？ | “帮我”是 aiutarmi 或 mi può aiutare，不能用主格 io。
G dalle ... alle ... | 表示时间段：dalle sette alle dieci = 从七点到十点。da + le = dalle，a + le = alle。意大利的 secondo piano 是中国的三楼（地面层叫 pianterreno）。
== medio
N Buonasera, tutto bene in camera? | 晚上好，房间一切都好吗？
C
+ Veramente no: il riscaldamento non funziona e fa un freddo cane. | 说实话不太好：暖气坏了，冷得要命。
- Veramente no: il riscaldamento non lavora e fa un freddo gatto. | 说实话不太好：……冷得像猫。 | 机器“运转”用 funzionare；“冷得要命”固定说 un freddo cane，跟狗有关，跟猫无关。
- Veramente no: il riscaldamento non funziona e sono freddo cane. | 说实话不太好：……我是冷狗。 | 天气冷用 fa freddo，人觉得冷用 ho freddo。
N Oddio, mi dispiace tantissimo! Mando subito qualcuno a controllare. | 天哪，太抱歉了！我马上派人去看。
B Inoltre dal rubinetto esce solo acqua fredda. | 另外，水龙头只出冷水。
N Allora facciamo così: Le cambio la camera. Ne ho una libera con vista sul canale, allo stesso prezzo. | 那这样吧：我给您换房间。有一间能看到运河的空着，价格一样。
Q 前台提出了什么方案？ | 换到运河景观房，不加钱 | 退一半房费 | 送一台电暖器
F Magari! [Gliene] sarei molto grat{o/a}. | 那太好了！我会非常感激您的。 | Le ne, Lo | “为此感激您”是 grato di qualcosa a qualcuno，Le + ne 合并为 gliene。
N Si figuri, è il minimo. Mentre spostiamo i bagagli, Le offro uno spritz al bar. | 别客气，这是应该的。我们搬行李的时候，请您在吧台喝杯 spritz。
C
+ Molto gentile! Quasi quasi spero che si rompa qualcos'altro. | 您太客气了！我都有点希望再坏点什么了。
- Molto gentile! Quasi quasi spero che si rompe qualcos'altro. | （语气错了的）…… | sperare che 后面用虚拟式：si rompa。
- Molto gentile! Quasi quasi rompo lo spritz. | 您太客气了！我差点想把 spritz 打碎。 | rompere 是“打碎”。东西自己坏了用 rompersi。
N Non lo dica troppo forte: questo palazzo ha cinquecento anni e sente tutto! | 别说太大声：这栋楼五百岁了，什么都听得见！
S Allora gli chiedo scusa subito! | 那我马上向它道歉！
G 投诉的礼貌说法 | 先用 Veramente..., Purtroppo..., Scusi se La disturbo, ma... 开头，再说问题：non funziona（坏了）、manca（缺了）、è rumoroso（吵）。最后问：Sarebbe possibile cambiare camera?
== avanzato
N Mi scusi se La disturbo: domattina è prevista l'acqua alta. Le conviene partire prima delle otto o munirsi di stivali. | 抱歉打扰您：明早预计涨大水。您最好八点前出发，或者备一双雨靴。
C
+ Ma non avevano costruito le dighe proprio per evitarlo? | 不是专门修了水闸来防这个吗？
- Ma non avevano costruito i dighi proprio per evitarlo? | （性别错了的）不是修了水闸吗？ | diga 是阴性，复数 dighe（加 h 保持硬音 g）。
- Ma non avrebbero costruito le dita proprio per evitarlo? | 不是造了手指来防这个吗？ | diga / dighe 是水坝，dito / dita 是手指。
N Certo, il MOSE. Ma sotto una certa soglia non viene sollevato, quindi qualche centimetro ce lo becchiamo lo stesso. | 对，MOSE 防潮闸。但水位低于一定标准时不会升起来，所以几厘米的水还是免不了。
Q Perché l'acqua entra anche se c'è il MOSE? | Perché sotto una certa soglia non si alza | Perché è sempre in manutenzione | Perché non è mai stato finito
F Immagino che voi [ci abbiate] fatto l'abitudine. | 我想你们早就习惯了吧。 | ci avete, ci avreste | immaginare che 后面接虚拟式：ci abbiate fatto l'abitudine。
N:boh Ci si abitua a tutto, tranne che ai turisti che ci fanno il bagno. | 人什么都能习惯，除了在水里游泳的游客。
B Non oso immaginare le recensioni che ricevete. | 我都不敢想象你们会收到什么样的评论。
N Ah, guardi: una signora ci ha dato una stella perché, testuali parole, «la città era allagata». | 哎，您听听：有位女士给了我们一颗星，原话是“整座城市被水淹了”。
C
+ Non ci posso credere! E Lei che cosa le ha risposto? | 真不敢相信！您怎么回复她的？
- Non ci posso credere! E Lei che cosa la ha risposto? | （代词错了的）……怎么回复她的？ | rispondere a qualcuno 用间接宾语代词：le ha risposto。
- Non mi posso credere! E la stella dove l'ha messa? | 我不能相信我自己！星星放哪儿了？ | “不敢相信这件事”是 non ci posso credere。
N Che l'avevamo allagata apposta per lei, visto che aveva prenotato una camera con vista sull'acqua. | 我说，我们特地为她放的水，毕竟她订的是水景房。
S Se fossi in Lei, incornicerei quella recensione! | 我要是您，就把那条评论裱起来！
N:perfetto È già appesa dietro la porta. | 已经挂在门后面了。
G ci 的更多用法 | abituarsi a → ci si abitua（人会习惯它），credere a → ci credo，pensare a → ci penso。ci 可以代替 a + 事物。无人称句 si + 反身动词要变成 ci si。
`},
ve_maschere:{title:'Dietro la maschera', zh:'面具背后', text:`
== base
N Ciao! Entra! Ti piacciono le maschere? | 你好！进来吧！你喜欢面具吗？
C
+ Sì, sono bellissime! | 喜欢，太漂亮了！
- Sì, sono bellissimi! | （性别错了的）喜欢，太漂亮了！ | maschere 是阴性复数，形容词用 bellissime。
- Sì, sono bellissim{o/a}! | 是的，我美极了！ | 没有主语时，sono + 单数形容词是说自己。自信很好，但她问的是面具。
N Grazie! Questa è di carta, questa è d'oro. Quale vuoi provare? | 谢谢！这个是纸做的，这个是金的。想试哪个？
B Vorrei provare quella blu. | 我想试试那个蓝色的。
N Ecco! Hai gli occhi grandi: ti sta bene! | 给！你眼睛大，戴着很好看！
Q Fosca 说你哪里大？ | 眼睛 | 鼻子 | 耳朵
F Dov'è [lo] specchio? | 镜子在哪儿？ | il, l' | specchio 以 s+辅音开头，阳性单数用 lo。
N È lì, accanto alla porta. Allora? | 在那儿，门旁边。怎么样？
S Sembro un'altra persona! | 我看起来像另一个人！
N È questa la magia. Costa trenta euro. | 这就是魔力。三十欧元。
C
+ La prendo. Mi fa anche un pacchetto? | 我要了。能帮我包起来吗？
- La prendo. Mi fa anche un pacco di pasta? | 我要了。再给我来一包意面？ | pacchetto (regalo) 是“礼品包装”；un pacco di pasta 是一包意大利面。
- La prendi. Mi fai anche un pacchetto? | 你要了。…… | “我要了”用第一人称 la prendo。
G 定冠词 il / lo / l' | 阳性单数：一般用 il（il ponte），s+辅音、z、gn、ps 前用 lo（lo specchio, lo zucchero），元音前用 l'（l'albergo）。复数：il → i，lo / l' → gli。
== medio
N Shh! Non parlare forte, la colla si sta asciugando. | 嘘！别大声说话，胶水正在干。
C
+ Scusami, non volevo disturbarti. Che cosa stai facendo? | 对不起，我不是有意打扰你。你在做什么？
- Scusami, non volevo disturbarti. Che cosa stai fatto? | （动词形式错了的）你在做什么？ | “正在做”是 stare + gerundio：stai facendo。
- Scusami, non sapevo che la colla dormisse. | 对不起，我不知道胶水在睡觉。 | 这句语法其实很高级（虚拟式！），但 asciugarsi 是“变干”，不是睡觉。
N Una bauta: è la maschera che portavano i nobili per non farsi riconoscere. | 一个“包塔”面具：过去贵族戴它，好不让人认出来。
Q 贵族为什么戴 bauta？ | 为了不被认出 | 为了防瘟疫 | 为了演戏
B Anche i poveri potevano portarla? | 穷人也可以戴吗？
N Certo! Per sei mesi all'anno, a Venezia erano tutti uguali: ricchi, poveri, ladri e giudici. | 当然！一年里有六个月，威尼斯人人平等：富人、穷人、小偷和法官。
F Che bell[']idea! E la gente come si salutava? | 多好的主意！那大家怎么打招呼？ | a , o  | bello 放在名词前变化像定冠词：元音开头的单数名词用 bell'：bell'idea, bell'uomo。
N Tutti si dicevano: «Buongiorno, signora maschera!» | 大家都说：“您好，面具女士！”
C
+ Mi sarebbe piaciuto vivere in quel periodo. | 我真想生活在那个年代。
- Mi avrebbe piaciuto vivere in quel periodo. | （助动词错了的）我真想生活在那个年代。 | piacere 的复合时态用 essere：mi sarebbe piaciuto。
- Mi piacerebbe morire in quel periodo. | 我想死在那个年代。 | vivere 是“生活”，morire 是“死”。瘟疫年代确实不难做到。
N:boh Anche con la peste e senza acqua calda? | 哪怕有瘟疫、没热水？
S Forse solo per un fine settimana! | 也许只过一个周末就好！
G bello 放在名词前 | 变化和定冠词一样：un bel libro, un bello specchio, un bell'uomo, una bella donna, dei bei fiori, dei begli occhi。放在名词后则正常变化：un libro bello。
== avanzato
N Diceva Oscar Wilde: «Dai a un uomo una maschera e ti dirà la verità.» Tu che ne pensi? | 奥斯卡·王尔德说：“给一个人一张面具，他就会对你说真话。”你怎么看？
C
+ Che aveva ragione: è a volto scoperto che recitiamo di più. | 他说得对：我们不戴面具的时候反而演得最多。
- Che aveva la ragione: è al volto scoperto che recitiamo di più. | （冠词错了的）…… | “有道理”固定是 avere ragione，不加冠词；“露着脸”是 a volto scoperto。
- Che aveva torta: mi piace alle mele. | 他有蛋糕：我喜欢苹果味的。 | “说错了”是 avere torto；torta 是蛋糕。
N Mi rubi le parole di bocca. Ho visto gente timidissima mettersi una maschera e mettersi a ballare in mezzo al campo. | 你抢了我的台词。我见过极害羞的人戴上面具，就在广场中央跳起舞来。
F È come se, nascondendo il viso, [si togliesse] un peso. | 就好像藏起了脸，也就卸下了重担。 | si toglie, si toglierà | come se 后面只能用虚拟式的过去形式：si togliesse。
N Bravo... o brava, con questa luce non distinguo! Però adesso il centro è pieno di maschere di plastica a tre euro. | 说得好……这光线下我都看不清你！不过现在市中心全是三欧元一个的塑料面具。
Q Di che cosa si lamenta Fosca? | Delle maschere di plastica economiche | Della scarsità di turisti | Del prezzo della cartapesta
B La gente non sa più riconoscere le cose fatte a mano. | 人们已经分不出手工做的东西了。
N O forse non glielo insegna più nessuno. Prendi: senti quanto è leggera. | 也可能是没人再教他们了。拿着：感受一下它有多轻。
C
+ Sembra che respiri. Quanti strati di carta ci sono? | 它好像在呼吸。有多少层纸？
- Sembra che respira. Quanti strati di carta ci sono? | （语气错了的）它好像在呼吸。 | sembra che 后面用虚拟式：respiri。
- Sembra che respiri. Quanti strappi di carta ci sono? | 它好像在呼吸。有多少道纸的裂口？ | strato 是“层”，strappo 是“撕裂”。
N Sette. Mia nonna diceva: uno per ogni bugia che ti perdoni. | 七层。我外婆说：每一层代表一个你原谅自己的谎言。
S Allora per me ne serviranno almeno dieci. | 那我至少得要十层。
N:perfetto Ah! Con te la carta la compro all'ingrosso. | 哈！为了你，我得批发买纸。
G gerundio 的紧缩用法 | 副动词可以表示方式、原因、时间：Nascondendo il viso, ci si sente liberi.（把脸藏起来，人就自由了。）前提是主语相同。
`},
},
story:`
N Nino... Mia nonna ne parlava sempre: venne ad accordare il pianoforte del teatro e pagò una maschera con una canzone. | 尼诺……我外婆总提起他：他来给剧院的钢琴调音，用一首歌付了一张面具的钱。
N Dentro la maschera più vecchia della bottega c'era questa. Leggila tu: io mi commuovo ogni volta. | 店里最老的那张面具里藏着这个。你来读吧：我每次读都会掉眼泪。
`,
postcard:{date:'Venezia, 9 maggio 1967', text:`
Cara Lucia, | 亲爱的露琪亚：
a Venezia ho comprato una maschera, così posso dirti la verità. | 我在威尼斯买了一张面具，这样我就能对你说真话了。
Non sono partito per lavoro. Sono partito perché avevo paura. | 我离开不是为了工作。我离开，是因为害怕。
Quella sera, al ballo, hai detto: «Se resti, ti insegno a riconoscere le stelle». | 舞会那晚你说：“你要是留下，我就教你认星星。”
E io, che riconosco ogni nota, non ho saputo riconoscere la felicità. | 而我，每一个音都听得出来，却没能认出幸福。
La nebbia qui è gentile: nasconde le facce di chi si pente. | 这里的雾很温柔：它遮住后悔的人的脸。
Scendo a Napoli, dove dicono che il sole asciughi tutto. | 我要南下那不勒斯，听说那里的太阳能晒干一切。
Nino | 尼诺
`},
game:{kind:'gondola', title:'Il timone è tuo', zh:'听口令，在运河里掌舵', orders:`
== base
Gira a destra! | 向右转！ | R
Gira a sinistra! | 向左转！ | L
Vai sempre dritto! | 一直往前走！ | F
Adesso a sinistra! | 现在往左！ | L
Al ponte, gira a destra. | 到桥那儿右转。 | R
Avanti, dritto! | 往前，直走！ | F
== medio
Al prossimo canale svolta a sinistra. | 下一条运河左转。 | L
Non girare, continua dritto. | 别转弯，继续直走。 | F
Prendi il canale alla tua destra. | 走你右手边的运河。 | R
Tieni la destra e poi svolta. | 靠右，然后转弯。 | R
A sinistra c'è traffico: prosegui dritto. | 左边堵船了：继续往前。 | F
Lascia il canale grande e infilati a sinistra. | 离开大运河，从左边拐进去。 | L
== avanzato
A destra ci sono i lavori, quindi passiamo dalla parte opposta. | 右边在施工，所以我们走相反的那边。 | L
Stavo per dirti di girare, ma ripensandoci tira dritto. | 我正要叫你拐弯，不过转念一想，直走吧。 | F
Se svoltassi a sinistra finiremmo in un vicolo cieco: meglio l'altra. | 你要是左转我们就进死胡同了：走另一边更好。 | R
Dritto non si passa, il ponte è troppo basso. Destra no, c'è un matrimonio. Quindi... | 直走过不去，桥太矮。右边不行，有人办婚礼。所以…… | L
Ignora il cartello: tanto vale proseguire. | 别管那牌子：还不如接着往前。 | F
Vedi il gabbiano sul palo a sinistra? Ecco, vai dalla parte dove non c'è lui. Girando, eh! | 看见左边木桩上的海鸥了吗？去没有它的那边。要拐弯哦！ | R
`},
};
