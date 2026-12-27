export default {
id:'milano', name:'Milano', zh:'米兰', tag:'Moda, colloqui e aperitivo', tagZh:'时尚、面试与开胃酒',
words:`
duomo | il Duomo | 主教座堂 | Il Duomo ha più di cento guglie. | 大教堂有一百多座尖塔。
tram | il tram | 有轨电车 | Il tram numero uno passa in centro. | 一路电车经过市中心。
guglia | la guglia | 尖塔 | Sulla guglia più alta c'è la Madonnina. | 最高的尖塔上立着圣母像。
galleria | la galleria | 拱廊 | Facciamo due passi in galleria. | 我们去拱廊里走走。
manichino | il manichino | 人体模特 | Il manichino porta una giacca blu. | 模特穿着一件蓝色外套。
vetrina | la vetrina | 橱窗 | In vetrina ci sono i saldi. | 橱窗里写着打折。
semaforo | il semaforo | 红绿灯 | Il semaforo è rosso: fermati! | 红灯了：停下！
fermata | la fermata | 车站 | La fermata del tram è qui davanti. | 电车站就在前面。
aperitivo | l'aperitivo | 开胃酒 | L'aperitivo comincia alle sei. | 开胃酒六点开始。
ufficio | l'ufficio | 办公室 | L'ufficio è al dodicesimo piano. | 办公室在十三楼。
grattacielo | il grattacielo | 摩天大楼 | Il grattacielo è pieno di alberi. | 那栋摩天大楼上长满了树。
bidone | il bidone | 垃圾桶 | Butta la carta nel bidone giusto. | 把纸扔进正确的垃圾桶。
`,
npcs:{
 beatrice:{name:'Beatrice', role:'Commessa', zh:'时装店店员', d:'mi_moda'},
 ferri:{name:'Dottor Ferri', role:'Responsabile del personale', zh:'人事经理', d:'mi_lavoro'},
 elena:{name:'Elena', role:'Pianista', zh:'钢琴师', d:'mi_aperitivo', story:true},
},
dialogs:{
mi_moda:{title:'In camerino', zh:'试衣间里', text:`
== base
N Buongiorno, posso aiutarla? | 您好，需要帮忙吗？
C
+ Sì, vorrei provare questa giacca. | 是的，我想试试这件外套。
- Sì, vorrei provare questo giacca. | （指示词错了的）我想试试这件外套。 | giacca 是阴性：questa giacca。
- Sì, vorrei provare questa faccia. | 是的，我想试试这张脸。 | giacca 是外套，faccia 是脸。
N Certo! Che taglia porta? | 当然！您穿什么尺码？
B Porto la taglia quarantadue. | 我穿四十二码。
N Ecco la quarantadue. Il camerino è in fondo a destra. | 这是四十二码。试衣间在最里面右边。
Q 试衣间在哪里？ | 最里面右边 | 最里面左边 | 门口旁边
F È troppo [stretta]. Avete una taglia più grande? | 太紧了。有大一号的吗？ | stretto, larga | giacca 是阴性，“紧”是 stretta；larga 是“宽松”。
N Sì, ecco la quarantaquattro. Come Le sta? | 有，这是四十四码。合身吗？
S Mi sta benissimo! Quanto costa? | 太合身了！多少钱？
N Centoventi euro, ma oggi c'è lo sconto del cinquanta per cento. | 一百二十欧元，不过今天五折。
C
+ Allora sono sessanta euro. La prendo! | 那就是六十欧元。我要了！
- Allora sono seicento euro. La prendo! | 那就是六百欧元。我要了！ | sessanta 是 60，seicento 是 600。店员会非常高兴，您的银行卡不会。
- Allora ho sessanta euro. Mi prende! | 那我有六十欧元。您带我走吧！ | “一共是”用 sono；“我要这件”用 la prendo。
G 穿着合不合适 | Come mi sta? 我穿着怎么样？Ti sta bene. 你穿很合适。主语是衣服：Questi pantaloni mi stanno larghi.（这条裤子我穿着大。）taglia 是衣服的码，numero 是鞋码。
== medio
N Buongiorno! Cerca qualcosa in particolare o dà solo un'occhiata? | 您好！想找什么特定的，还是随便看看？
C
+ Mi hanno invitat{o/a} a un matrimonio e non so cosa mettermi. | 我受邀参加婚礼，不知道穿什么好。
- Mi hanno invitat{o/a} a un patrimonio e non so cosa mettermi. | 我受邀参加一笔遗产…… | matrimonio 是“婚礼”，patrimonio 是“财产、遗产”。有时候二者确有关联。
- Mi hanno invitat{o/a} a un matrimonio e non so cosa mettere mi. | （代词位置错了的）…… | 代词接在动词原形后面，写成一个词：mettermi。
N Che bello! È di giorno o di sera? E soprattutto: conosce la regola? Mai vestirsi di bianco! | 真好！白天还是晚上？最重要的是：您知道规矩吗？绝不能穿白色！
Q 参加婚礼不能穿什么颜色？ | 白色 | 黑色 | 红色
B È di sera, in una villa sul lago. | 晚上，在湖边的一座别墅。
N Allora Le consiglio qualcosa di elegante ma comodo. Questo completo blu, per esempio, è appena arrivato. | 那我推荐优雅又舒服的。比如这套蓝色套装，刚到的货。
F Mi piace, ma non è un po' [troppo] serio? | 我喜欢，不过是不是有点太严肃了？ | tanti, molta | “太”用副词 troppo，修饰形容词时不变化。
N Con una camicia chiara e un foulard colorato cambia tutto. Si fidi! | 配浅色衬衫和一条彩色丝巾就完全不一样了。相信我！
C
+ Ha ragione, mi dà un'aria più allegra. Si può accorciare? | 您说得对，看起来活泼多了。可以改短吗？
- Ha ragione, mi dà un'aria più allegra. Si può accordare? | ……可以调音吗？ | accorciare 是“改短”，accordare 是“调音”。那是 Nino 的工作。
- Ha ragione, mi dà un'aria più allergica. | 您说得对，让我看起来更过敏了。 | allegro 是“欢快的”，allergico 是“过敏的”。
N Certamente, la sartoria è inclusa. È pronto in tre giorni. | 当然，改衣服是免费的。三天就好。
S Se non dovesse andare bene, posso cambiarlo? | 万一不合适，可以换吗？
N Entro trenta giorni, con lo scontrino. Ma vedrà che gli sposi saranno gelosi! | 三十天内凭小票。不过您等着瞧，新人都会嫉妒的！
G scontrino, sconto, scontro | 购物三兄弟：scontrino 是小票，sconto 是折扣，scontro 是碰撞。试穿时说 Posso provarlo?，退换说 Vorrei cambiarlo / restituirlo。
== avanzato
N Se posso permettermi: quel cappotto è splendido, ma è lui che porta Lei, non il contrario. | 恕我直言：这件大衣很漂亮，但现在是它在穿您，不是您在穿它。
C
+ Ahia! Però ha colto nel segno: mi ci sento un po' mascherat{o/a}. | 哎哟！不过您说到点子上了：我穿着是有点像在化装。
- Ahia! Però ha colto nel sogno: mi ci sento un po' mascherat{o/a}. | ……您在梦里采到了…… | “正中要害”是 cogliere nel segno；sogno 是“梦”。
- Ahia! Però ha raccolto il segno: mi sento la maschera. | …… | 固定搭配是 cogliere nel segno，不能换成 raccogliere。
N L'eleganza, diceva Armani, non è farsi notare ma farsi ricordare. | 阿玛尼说过，优雅不是引人注目，而是让人难忘。
Q Secondo la citazione, che cos'è l'eleganza? | Lasciare un ricordo | Attirare l'attenzione | Spendere molto
B Allora mi aiuti a farmi ricordare senza rovinarmi. | 那就帮我做到让人难忘，又不至于破产。
N Punti su un capo solo, ma fatto come si deve. Il resto può anche venire dal mercato, basta che nessuno lo sappia. | 把钱花在一件上，但要做工地道。其余的从集市上淘也行，只要没人知道。
F E questa giacca? Mi sembra che [cada] bene sulle spalle. | 这件外套呢？我觉得肩膀很服帖。 | cade, cadesse | mi sembra che + 虚拟式现在时：cadere → cada。
N Oh, adesso sì. Si guardi: sta già in piedi in un altro modo. | 哦，这就对了。您看看自己：站姿都不一样了。
C
+ Il prezzo, però, mi fa venire voglia di sedermi. | 可这价格让我想坐下来缓缓。
- Il prezzo, però, mi fa venuta voglia di sedermi. | （动词形式错了的）…… | fare + 原形：mi fa venire voglia di。
- Il prezzo, però, mi fa venire voglia di sedurmi. | 可这价格让我想勾引我自己。 | sedersi 是“坐下”（sedermi），sedurre 是“引诱”（sedurmi）。
N:chevuoi Lo divida per vent'anni di utilizzo: Le costa meno di un caffè al mese. | 您把它除以二十年：每个月还不到一杯咖啡的钱。
S Con questa logica potrei comprarmi anche il Duomo! | 照这个逻辑，我连大教堂都买得起！
N Quello, purtroppo, non lo facciamo su misura. | 那个嘛，可惜我们不能量身定做。
G farsi + infinito | “让自己被……、使别人对自己……”：farsi notare 引人注意，farsi capire 让人听懂，farsi male 弄伤自己，farsi tagliare i capelli（让别人给自己）剪头发。
`},
mi_lavoro:{title:'Il colloquio', zh:'求职面试', text:`
== base
N Buongiorno, si accomodi. Lei come si chiama? | 您好，请坐。您叫什么名字？
C
+ Buongiorno. Mi chiamo Li, piacere. | 您好。我叫李，幸会。
- Ciao bello! Mi chiamo Li. | 帅哥你好！我叫李。 | 面试时用 buongiorno 和 Lei。Ciao bello 留给朋友。
- Buongiorno. Si chiama Li, piacere. | （人称错了的）他叫李，幸会。 | 说自己用第一人称 mi chiamo。
N Quanti anni ha? | 您多大年纪？
F [Ho] ventisei anni. | 我二十六岁。 | Sono, È | 说年龄用 avere：ho ventisei anni，不用 essere。
N Che lavoro fa adesso? | 您现在做什么工作？
B Lavoro in un ristorante e studio italiano. | 我在一家餐馆工作，同时学意大利语。
N Bene! Quali lingue parla? | 很好！您会说哪些语言？
C
+ Parlo cinese, inglese e un po' di italiano. | 我会说中文、英语和一点意大利语。
- Parlo la Cina, l'Inghilterra e un po' di Italia. | 我说中国、英国和一点点意大利。 | 语言是 cinese, inglese, italiano；国家是 Cina, Inghilterra, Italia。
- Parla cinese, inglese e un po' di italiano. | （变位错了的）他会说中文…… | “我说”是 parlo，第一人称词尾 -o。
N Il lavoro è dal lunedì al venerdì, dalle nove alle diciotto. | 工作时间是周一到周五，九点到十八点。
Q 几点下班？ | 18 点 | 17 点 | 16 点
S Va bene. Quando posso cominciare? | 好的。我什么时候可以开始？
N:perfetto Lunedì prossimo! Benvenut{o/a} nella squadra! | 下周一！欢迎加入团队！
G Lei 的用法 | 对陌生人、长辈、工作场合用 Lei（动词用第三人称单数）：Come si chiama? Quanti anni ha? 对朋友、同龄人、孩子用 tu：Come ti chiami? Quanti anni hai? 想改用 tu 可以说 Possiamo darci del tu?
== medio
N Ho letto il Suo curriculum. Mi parli un po' di Lei. | 我看过您的简历了。介绍一下您自己吧。
C
+ Mi sono laureat{o/a} due anni fa e da allora lavoro nel turismo. | 我两年前大学毕业，之后一直在旅游行业工作。
- Mi sono laureat{o/a} fa due anni e da allora lavoro nel turismo. | （语序错了的）…… | fa（……以前）放在时间后面：due anni fa。
- Mi sono lavat{o/a} due anni fa e da allora lavoro nel turismo. | 我两年前洗了个澡，之后一直…… | laurearsi 是“大学毕业”，lavarsi 是“洗漱”。面试官可能会把椅子往后挪一挪。
N Interessante. Perché vorrebbe lavorare con noi? | 有意思。您为什么想来我们这儿工作？
B Perché cerco un ambiente in cui crescere. | 因为我在寻找一个能让我成长的环境。
N E quali sono i Suoi punti deboli? Sia sincer{o/a}. | 那您的弱点是什么？请坦诚。
F Sono un po' [testard{o/a}], ma sto imparando ad ascoltare. | 我有点固执，但正在学着倾听。 | testa, testuale | testardo 是“固执的”，来自 testa（头）。
N Apprezzo la sincerità. Se un cliente si arrabbiasse, come reagirebbe? | 我欣赏您的坦诚。如果有客户发火，您会怎么处理？
C
+ Prima lo lascerei parlare, poi cercherei una soluzione insieme a lui. | 我会先让他把话说完，再和他一起找解决办法。
- Prima lo lasciassi parlare, poi cercassi una soluzione insieme a lui. | （语气错了的）…… | 回答“会怎么做”用条件式：lascerei, cercherei。虚拟式只放在 se 后面。
- Prima mi arrabbierei più forte io, poi vediamo. | 我会先比他更生气，然后再说。 | 语法不错，工作估计没了。
N Ottimo. Lo stipendio iniziale è di millecinquecento euro netti, con un contratto a tempo determinato. | 很好。起薪是税后一千五百欧元，合同是定期的。
Q 起薪是多少？ | 税后 1500 欧元 | 税前 1500 欧元 | 税后 500 欧元
S C'è la possibilità di un contratto a tempo indeterminato? | 有可能转为无固定期限合同吗？
N Dopo un anno, se tutto va bene. Le faremo sapere entro venerdì. | 一年之后，如果一切顺利的话。我们周五前给您答复。
G 工作词汇 | contratto a tempo determinato 定期合同，indeterminato 无固定期限合同（人人都想要），stipendio lordo 税前工资，netto 税后工资，ferie 带薪假，busta paga 工资单，tirocinio / stage 实习。
== avanzato
N Salterei i convenevoli, se non Le dispiace. Nel curriculum c'è un buco di otto mesi. Che cosa è successo? | 不介意的话，我就省去客套了。您的简历有八个月的空白。发生了什么？
C
+ Ho preferito fermarmi piuttosto che continuare per inerzia, e lo rifarei. | 我宁可停下来，也不愿靠惯性继续，换作现在我还会这么做。
- Ho preferito fermarmi piuttosto che continuassi per inerzia, e lo rifarei. | （动词形式错了的）…… | 主语相同时，piuttosto che 后面用动词原形：piuttosto che continuare。
- È caduto dal curriculum. Dovrebbe essere sotto il tavolo. | 从简历上掉下来了，应该在桌子底下。 | buco 在这里是“空白期”。这个玩笑在面试第一分钟有点冒险。
N Risposta coraggiosa. E in che modo quei mesi L'hanno resa più adatt{o/a} a questo ruolo? | 很有勇气的回答。那几个月怎样让您更适合这个岗位？
F Mi hanno insegnato a distinguere ciò che è urgente da [ciò che] è importante. | 它们教会我区分什么是紧急的，什么是重要的。 | quale, il quale | “……的东西”是 ciò che / quello che。
N Vedo. Mettiamo che il Suo progetto venga bocciato all'ultimo momento. Come si comporta? | 明白。假设您的项目在最后一刻被否决了，您会怎么做？
B Mi concedo dieci minuti di sconforto, poi chiedo il perché. | 我允许自己沮丧十分钟，然后去问原因。
N Dieci minuti: me ne ricorderò. Ha domande da farmi? | 十分钟，我记住了。您有什么要问我的吗？
C
+ Sì: che cosa La fa restare qui, dopo tanti anni? | 有：这么多年过去，是什么让您留在这里？
- Sì: che cosa La fa resta qui, dopo tanti anni? | （动词形式错了的）…… | fare + 原形：La fa restare。
- Sì: quando La licenziano? | 有：他们什么时候开除您？ | licenziare 是“解雇”。勇气可嘉，时机欠佳。
N:boh Mah. Nessuno me l'aveva mai chiesto. Direi... la possibilità di scommettere ancora sulle persone. | 嗯。从来没人问过我这个。我想……是还能在人身上下注的机会。
Q Perché Ferri continua a fare questo lavoro? | Perché crede nelle persone | Perché lo stipendio è alto | Perché non trova altro
S Allora spero che oggi si senta fortunato. | 那我希望您今天觉得手气不错。
N:perfetto Ha la parlantina, non c'è che dire. Lunedì, ore nove. Porti pure i Suoi dieci minuti. | 您口才真好，没话说。周一，九点。把您那十分钟也带上。
G mettiamo che | “假设……”，后面用虚拟式：Mettiamo che tu abbia ragione. 类似的还有 supponiamo che, ammesso che, poniamo che。
`},
mi_aperitivo:{title:"L'ora dell'aperitivo", zh:'开胃酒时间', text:`
== base
N Ciao! Finalmente! Cosa bevi? | 嗨！终于来了！你喝什么？
C
+ Prendo uno spritz, grazie! | 我来一杯 spritz，谢谢！
- Prendo un spritz, grazie! | （冠词错了的）我来一杯 spritz！ | 以 s+辅音开头的阳性名词用 uno：uno spritz, uno studente。
- Prendo uno spazzolino, grazie! | 我来一把牙刷，谢谢！ | spazzolino 是牙刷。酒保会想一想的。
N Ottimo! Allora, com'è andata la giornata? | 好嘞！今天过得怎么样？
B Ho lavorato molto e sono stanc{o/a}. | 我工作了很久，累了。
N Anch'io! Ieri sera ho suonato fino a mezzanotte. | 我也是！昨晚我弹琴弹到半夜。
Q Elena 昨晚做什么了？ | 弹琴到半夜 | 看电影 | 早早睡了
F Dove [hai] suonato? | 你在哪儿弹的？ | sei, ho | suonare 的近过去时用 avere，主语 tu：hai suonato。
N In un piccolo locale sui Navigli. Ti piace la musica? | 在运河区的一家小酒吧。你喜欢音乐吗？
S Sì, mi piace la musica italiana. | 喜欢，我喜欢意大利音乐。
N Allora sabato vieni al mio concerto! | 那星期六来听我的音乐会吧！
C
+ Certo! Vengo volentieri! | 当然！我很乐意去！
- Certo! Vado volentieri! | （动词错了的）我很乐意去！ | 去对方那里、和对方一起，用 venire：vengo。中文说“去”，意大利语说“来”。
- Certo! Vendo volentieri! | 当然！我很乐意卖！ | vengo 是“我来”，vendo 是“我卖”。
G passato prossimo | 说过去做完的事：avere / essere 的现在时 + 过去分词。大多数动词用 avere：ho mangiato, ho suonato。移动和状态变化用 essere，分词要变化：sono andato / andata, è arrivata。
== medio
N Scusa il ritardo! Il tram si è fermato in mezzo alla strada e nessuno capiva perché. | 对不起我迟到了！电车停在路中间，谁也不知道为什么。
C
+ Tranquilla, sono appena arrivat{o/a} anch'io. | 没事，我也刚到。
- Tranquilla, ho appena arrivat{o/a} anch'io. | （助动词错了的）我也刚到。 | arrivare 用 essere：sono appena arrivato / arrivata。
- Tranquilla, il tram è appena nato. | 没事，电车刚出生。 | essere appena arrivato 是“刚到”；nato 是“出生”。
N Senti, devo raccontarti una cosa: mi hanno offerto un lavoro a Berlino. | 听我说，有件事要告诉你：柏林有人给了我一份工作。
B Congratulazioni! E tu cosa hai deciso? | 恭喜！那你怎么决定的？
N È proprio questo il punto: non lo so. Qui ho la famiglia, là avrei più possibilità. | 问题就在这儿：我不知道。家人在这边，那边机会更多。
Q Elena 为什么犹豫？ | 家人在米兰，柏林机会更多 | 工资太低 | 不会说德语
C
+ Secondo me dovresti provarci. Puoi sempre tornare. | 我觉得你该试试。随时都能回来。
- Secondo me dovresti provarti. Puoi sempre tornare. | （代词错了的）…… | “试一试（某事）”是 provarci；provarti 是“试穿你”。
- Secondo me dovresti proibirci. Puoi sempre tornare. | 我觉得你该禁止我们。…… | provarci 是“尝试”，proibire 是“禁止”。
N:boh Lo dicono tutti... tranne mia madre, che ha già cominciato a piangere. | 大家都这么说……除了我妈，她已经开始哭了。
F Le mamme piangono [comunque], che tu parta o che tu resti. | 妈妈们反正都会哭，不管你走还是留。 | dovunque, qualunque | comunque 是“不管怎样、反正”，dovunque 是“无论在哪”。
N Ah ah, è vero! Brindiamo, va': a chi parte e a chi resta. | 哈哈，真的！来，干杯：敬离开的人，也敬留下的人。
S Cin cin! E guardami negli occhi, se no porta sfortuna! | 干杯！看着我的眼睛，不然会倒霉的！
N:perfetto Ormai sei più milanese di me! | 你现在比我还像米兰人！
G ci 在动词里 | 一些常用动词自带 ci，意思会变：provarci 试一试，farcela 做得到（Ce la faccio!），tenerci 在乎（Ci tengo molto），entrarci 有关系（Che c'entra? 这有什么关系？）。
== avanzato
N Ti vedo pensieros{o/a}. A cosa stai rimuginando? | 我看你心事重重的。在琢磨什么呢？
C
+ Mi chiedo se in questa città la gente viva davvero o faccia solo finta di essere occupata. | 我在想，这座城市里的人是真的在生活，还是只在假装很忙。
- Mi chiedo se in questa città la gente vive davvero o facciano solo finta di essere occupata. | （变位不一致的）…… | la gente 是单数，动词用单数；间接疑问句用虚拟式更讲究：viva... faccia。
- Mi chiedo se in questa città la gente viva davvero o faccia solo la fila di essere occupata. | ……还是只在排忙碌的队。 | “假装”是 fare finta di；fare la fila 是“排队”。
N Bella domanda. Io ho smesso di rispondere «tutto bene, sono di corsa»: mi sono accorta che non stavo andando da nessuna parte. | 问得好。我已经不再回答“挺好的，赶时间”了：我发现自己其实哪儿也没去。
Q Di che cosa si è resa conto Elena? | Che correva senza una meta | Che era sempre in ritardo | Che doveva cambiare città
B E come te ne sei accorta? | 你是怎么意识到的？
N Una sera ho suonato un notturno di Chopin talmente in fretta che il pubblico ha applaudito per sfinimento. | 有天晚上，我把肖邦的一首夜曲弹得太快，观众鼓掌纯粹是因为累坏了。
C
+ Meno male che non era la Marcia funebre: il morto si sarebbe alzato! | 幸亏不是《葬礼进行曲》：死人都要坐起来了！
- Meno male che non era la Marcia funebre: il morto si fosse alzato! | （语气错了的）…… | 主句表示“本来会”，用过去条件式：si sarebbe alzato。
- Meno male che non era marcia: il pubblico aveva fame. | 幸好没坏掉：观众饿了。 | marcia 作名词是“进行曲”，作形容词是“腐烂的”。
N Scemo... scema, anzi! Mi fai sputare lo spritz! Però vedi: è l'accordatura che conta. Se le corde sono troppo tese, si spezzano. | 讨厌！害我把酒都喷出来了！不过你看：关键在于调音。弦绷得太紧就会断。
F Vale anche per le persone, [a quanto] vedo. | 看来人也是一样。 | in quanto, per quanto che | a quanto vedo / sembra / pare = “依我看、看来”。
N Soprattutto per le persone. È per questo che amo l'ora dell'aperitivo: è l'unico momento in cui Milano allenta le corde. | 尤其是人。所以我喜欢开胃酒时间：这是米兰唯一松开琴弦的时刻。
S Allora ordiniamo un altro giro e stoniamo un po'. | 那咱们再来一轮，稍微跑跑调。
N:perfetto Questa te la rubo per il titolo del prossimo disco. | 这句我偷去当下一张唱片的标题了。
G talmente... che / così... che | “如此……以至于……”：Era talmente stanco che si è addormentato in tram. 说事实用直陈式。
`},
},
story:`
N Aspetta, fammi vedere quelle cartoline... Io questa firma la conosco. | 等等，让我看看那些明信片……这个签名我认得。
N È incisa dentro il mio pianoforte: «Nino, luglio 1967». E sotto il coperchio c'era una busta che non avevo mai aperto. | 它就刻在我的钢琴里面：“尼诺，1967 年 7 月”。琴盖底下还有个信封，我一直没拆开过。
N Aprila tu. Qualcosa mi dice che è l'ultima. | 你来打开吧。我有种感觉，这是最后一张了。
`,
postcard:{date:'Milano, 28 luglio 1967', text:`
Cara Lucia, | 亲爱的露琪亚：
questa è la sesta cartolina che non ti spedisco. | 这是我没有寄给你的第六张明信片。
Oggi ho accordato un pianoforte bellissimo, e per la prima volta non ho saputo dire se fosse lui stonato oppure io. | 今天我给一架极美的钢琴调音，第一次说不清走调的是它，还是我。
Ho capito una cosa: si può mettere a posto ogni corda del mondo e avere il cuore fuori tono. | 我明白了一件事：你可以把世上每根弦都调准，而自己的心却跑了调。
Domani prendo il treno per la Toscana. | 明天我坐火车去托斯卡纳。
La settima cartolina non la scrivo: te la dico di persona, sulla collina, dove fioriscono i girasoli. | 第七张明信片我不写了：我要当面说给你听，在那座山丘上，向日葵盛开的地方。
Se ci sei ancora. | 如果你还在的话。
Nino | 尼诺
`},
game:{kind:'assemble', station:'moda', title:'Vesti il manichino', zh:'听描述，给模特穿衣服', items:{
 cappello:'il cappello nero|黑帽子', camicia:'la camicia bianca|白衬衫', giacca:'la giacca blu|蓝外套', cappotto:'il cappotto rosso|红大衣', pantaloni:'i pantaloni grigi|灰裤子', gonna:'la gonna gialla|黄裙子', sciarpa:'la sciarpa verde|绿围巾', borsa:'la borsa marrone|棕色包'},
orders:`
== base
Vorrei la camicia bianca e i pantaloni grigi. | 我想要白衬衫和灰裤子。 | camicia pantaloni
Mi piace la giacca blu con la gonna gialla. | 我喜欢蓝外套配黄裙子。 | giacca gonna
Prendo il cappotto rosso e il cappello nero. | 我要红大衣和黑帽子。 | cappotto cappello
La camicia bianca, la gonna gialla e la sciarpa verde. | 白衬衫、黄裙子和绿围巾。 | camicia gonna sciarpa
== medio
Fuori fa freddo: mi serve qualcosa di pesante e caldo per il collo. | 外面冷：我需要厚的外衣，还有给脖子保暖的。 | cappotto sciarpa
È per un colloquio: camicia, giacca e pantaloni. Il cappello meglio di no. | 是面试穿的：衬衫、外套和裤子。帽子还是不要了。 | camicia giacca pantaloni
La gonna non fa per me. Mi dia i pantaloni e la camicia, e una borsa per il computer. | 裙子不适合我。给我裤子和衬衫，再来个装电脑的包。 | pantaloni camicia borsa
Voglio la giacca, ma invece dei pantaloni mi faccia vedere la gonna. | 我要外套，不过裤子换成裙子给我看看。 | giacca gonna
== avanzato
Il rosso mi sbatte, quindi il cappotto lo escluderei. Giacca, gonna e, per dare un tocco di verde, sa Lei cosa. | 红色衬得我气色差，所以大衣就排除吧。外套、裙子，再加一点绿色点缀，您懂的。 | giacca gonna sciarpa
Mio marito ha perso le valigie: gli serve tutto dalla vita in su, tranne ciò che va sulla testa o al collo. Niente cappotto, siamo a luglio. | 我先生行李丢了：腰以上的都要，头上和脖子上的除外。不要大衣，现在是七月。 | camicia giacca
Qualcosa di vistoso sopra, qualcosa di sobrio sotto, e un accessorio per nascondere questo taglio di capelli. | 上面要抢眼的，下面要素净的，再来个配饰遮住我这发型。 | cappotto pantaloni cappello
Come se dovessi andare a un funerale, ma di uno che mi stava antipatico: cappello nero e gonna gialla! | 就像要去参加葬礼，不过是我讨厌的人的葬礼：黑帽子配黄裙子！ | cappello gonna
`},
};
