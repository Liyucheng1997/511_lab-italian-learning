export default {
id:'firenze', name:'Firenze', zh:'佛罗伦萨', tag:'Mercato, arte e profumo di cuoio', tagZh:'集市、艺术和皮革的气味',
words:`
cupola | la cupola | 穹顶 | La cupola è di Brunelleschi. | 这座穹顶出自布鲁内莱斯基之手。
campanile | il campanile | 钟楼 | Saliamo sul campanile di Giotto! | 我们登上乔托钟楼吧！
bancarella | la bancarella | 货摊 | Questa bancarella vende frutta fresca. | 这个货摊卖新鲜水果。
pomodoro | il pomodoro | 番茄 | I pomodori sono maturi. | 番茄熟了。
limone | il limone | 柠檬 | Il limone è giallo e profumato. | 柠檬黄黄的，很香。
borsa | la borsa | 包 | Cerco una borsa di pelle. | 我在找一个皮包。
statua | la statua | 雕像 | La statua è di marmo bianco. | 这座雕像是白色大理石的。
quadro | il quadro | 画 | Il quadro è appeso alla parete. | 画挂在墙上。
bicicletta | la bicicletta | 自行车 | Giro la città in bicicletta. | 我骑自行车逛城市。
ponte | il ponte | 桥 | Sul Ponte Vecchio ci sono le gioiellerie. | 老桥上有许多首饰店。
arco | l'arco | 拱 | Passiamo sotto l'arco. | 我们从拱门下走过去。
cesto | il cesto | 篮子 | Il cesto è pieno di uva. | 篮子里装满了葡萄。
cavalletto | il cavalletto | 画架 | Il pittore ha lasciato il cavalletto in piazza. | 画家把画架留在了广场上。
`,
npcs:{
 beppe:{name:'Beppe', role:'Fruttivendolo', zh:'水果摊主', d:'fi_mercato'},
 giulia:{name:'Giulia', role:'Guida', zh:'美术馆讲解员', d:'fi_museo'},
 vasco:{name:'Vasco', role:'Artigiano del cuoio', zh:'皮匠', d:'fi_cuoio', story:true},
},
dialogs:{
fi_mercato:{title:'Al mercato', zh:'逛集市', text:`
== base
N Buongiorno! Frutta fresca! Che cosa desidera? | 早上好！新鲜水果！您想要什么？
C
+ Vorrei un chilo di mele, per favore. | 我想要一公斤苹果。
- Vorrei un chilo mele, per favore. | （漏了 di 的）我想要一公斤苹果。 | 数量和名词之间要用 di：un chilo di mele。
- Vorrei un chilometro di mele, per favore. | 我想要一公里苹果。 | chilo 是公斤，chilometro 是公里。一公里苹果，要用卡车拉。
N Ecco le mele. Altro? | 苹果给您。还要别的吗？
B Sì, anche due limoni. | 要，再来两个柠檬。
N I pomodori oggi sono buonissimi. Due euro al chilo! | 今天的番茄特别好。两欧元一公斤！
Q 番茄多少钱一公斤？ | 2 欧元 | 12 欧元 | 10 欧元
F Allora prendo [mezzo] chilo di pomodori. | 那我来半公斤番茄。 | mezza, metà | chilo 是阳性，用 mezzo：mezzo chilo。阴性用 mezza：mezza bottiglia。
N Benissimo. In tutto sono cinque euro. | 好嘞。一共五欧元。
S Ecco cinque euro. Grazie! | 给您五欧元。谢谢！
N:buono Grazie a Lei! Assaggi questa pesca: gliela regalo io! | 谢谢您！尝尝这个桃子：我送您的！
C
+ Che buona! È dolcissima! | 真好吃！太甜了！
- Che buono! È dolcissimo pesca! | （性别错了的）真好吃！ | pesca 是阴性：che buona, dolcissima。
- Che bravo! La pesca è simpatica! | 真棒！这桃子很友善！ | 说食物好吃用 buono / buona；bravo 和 simpatico 用来形容人。
G 数量 + di | un chilo di mele, un litro di latte, una bottiglia di vino, un etto di prosciutto（一百克火腿）。etto 是买奶酪火腿时最常听到的单位。
== medio
N Dica, signore! Oggi ho dei fichi che sono la fine del mondo. | 您说！今天我的无花果好吃得没边儿了。
C
+ Sembrano ottimi! Li posso assaggiare? | 看起来很棒！我可以尝尝吗？
- Sembrano ottimi! Lo posso assaggiare i? | （代词错了的）看起来很棒！ | fichi 是阳性复数，代词用 li，放在变位动词前：li posso assaggiare。
- Se è la fine del mondo, scappo! | 既然是世界末日，那我先跑了！ | essere la fine del mondo 是口语里的“好得不得了”，可以放心留下。
N:perfetto Ci mancherebbe! Allora, come sono? | 那还用说！怎么样，味道如何？
B Sono i più dolci che abbia mai mangiato. | 这是我吃过最甜的。
N Quanti gliene do? Una decina? | 给您来多少？十来个？
F Me ne [dia] una decina, sì. | 好，给我来十来个。 | dai, dà | 对 Lei 的命令式用虚拟式形式：dare 变 dia，prendere 变 prenda。
N Ecco fatto. Se li mangia con il prosciutto, mi raccomando, li tenga fuori dal frigo. | 好了。要是配火腿吃，千万记得别放冰箱。
Q 摊主建议怎么保存？ | 不要放冰箱 | 放冷冻室 | 用盐腌起来
C
+ Grazie del consiglio. Mi fa un piccolo sconto? | 谢谢您的建议。能给我便宜一点吗？
- Grazie al consiglio. Mi fa un piccolo sconto? | （意思变了的）多亏了这个建议。 | “感谢某事”用 grazie di / per；grazie a 是“多亏了”。
- Grazie del consiglio. Mi fa un piccolo scontro? | 谢谢您的建议。能跟我小小地撞一下吗？ | sconto 是折扣，scontro 是碰撞。一个 r 的代价。
N:chevuoi Lo sconto? Ma se sono già regalati! E va bene, dai, le aggiungo due limoni. | 便宜？这都等于白送了！行吧行吧，再送您两个柠檬。
S Lei è un vero signore. Ci vediamo sabato prossimo! | 您真够意思。下周六见！
N L'aspetto! E porti anche gli amici! | 等您来！把朋友也带上！
G 双代词 me ne, gliene | ne 和间接代词一起用时：mi → me ne，ti → te ne，gli/le → gliene（写成一个词）。Quanti gliene do? = 给您多少个？
== avanzato
N Lei fotografa, tocca, annusa... Ma compra, o è qui per un documentario? | 您又拍照、又摸、又闻……是要买，还是来拍纪录片的？
C
+ Mi ha scoperto! Il fatto è che non saprei proprio da dove cominciare. | 被您发现了！其实我是真不知道从哪儿下手。
- Mi ha coperto! Il fatto è che non saprei proprio da dove cominciare. | 您给我盖上了！…… | scoprire 是“发现”，coprire 是“盖住”。
- Mi ha scoperto! Il fatto è che non saprei da dove cominciassi. | （从句错了的）……不知道从哪儿下手。 | 主语相同时，疑问词后用动词原形：non so da dove cominciare。
N:chevuoi Cominci dal naso! Un pomodoro che non profuma è un pomodoro che mente. | 从鼻子开始！不香的番茄就是在撒谎的番茄。
B Mai sentita una verità più profonda. | 从没听过比这更深刻的真理。
N Mio nonno vendeva qui già nel dopoguerra. Allora la gente comprava poco, ma sceglieva bene; oggi succede il contrario. | 我爷爷战后就在这儿摆摊了。那时候人们买得少，但会挑；现在正好反过来。
Q Secondo Beppe, com'è la gente oggi? | Compra molto ma sceglie male | Compra poco ma sceglie bene | Non va più al mercato
F Peccato che i supermercati ci [abbiano] abituati alla fretta. | 可惜超市让我们习惯了匆忙。 | hanno, avranno | peccato che 表达情感评价，后面用虚拟式：abbiano abituati。
N Parole sante. E pensi che vogliono spostare il mercato in periferia, per fare posto a un parcheggio! | 说得太对了。您想想，他们还要把集市搬到郊外，腾地方建停车场！
C
+ Sarebbe un peccato: è il mercato a tenere vivo il quartiere. | 那太可惜了：是集市让这一片有生气。
- Sarebbe un peccato: è il mercato a tiene vivo il quartiere. | （强调句错了的）那太可惜了…… | 强调句型是 è + 名词 + a + 动词原形（或 che + 变位）：è il mercato a tenere / che tiene。
- Sarebbe un peccatore: il mercato è vivo di quartiere. | 他会是个罪人：…… | peccato 是“可惜”（也是“罪过”），peccatore 是“罪人”。
N:perfetto Lei sì che ha capito! Tenga, questi li offre la ditta. | 您才是真懂的人！拿着，这些本店请客。
S Non doveva! Così mi costringe a tornare tutti i giorni. | 您太客气了！这样我可就不得不天天来了。
N Era esattamente il mio piano. | 正合我意。
G 强调句 è ... a / che ... | 想突出“是谁做的”：È stato lui a chiamare = È lui che ha chiamato（打电话的是他）。用 a 时后面跟动词原形，更紧凑。
`},
fi_museo:{title:'Un museo per amico', zh:'美术馆里的朋友', text:`
== base
N Buongiorno e benvenut{o/a} al museo! Ha il biglietto? | 早上好，欢迎来到美术馆！您有票吗？
C
+ No, non ancora. Quanto costa? | 还没有。多少钱？
- No, non ancora. Quanto costano il biglietto? | （变位错了的）还没有。多少钱？ | il biglietto 是单数，用 costa；复数 i biglietti 才用 costano。
- No, ma ho un gatto. | 没有，但我有一只猫。 | 可爱，但不能抵门票。
N Il biglietto costa dodici euro. È uno studente? | 门票十二欧元。您是学生吗？
B Sì, sono studente. | 是的，我是学生。
N Allora paga solo sei euro. Il museo chiude alle sette. | 那只要六欧元。美术馆七点关门。
Q 学生票多少钱？ | 6 欧元 | 7 欧元 | 12 欧元
F Dov'è la statu[a] di marmo? | 大理石雕像在哪里？ | o, e | statua 是阴性单数，以 -a 结尾。
N È al primo piano, in fondo al corridoio. | 在二楼，走廊尽头。
S Posso fare una foto? | 我可以拍照吗？
N Sì, ma senza flash, per favore. Le piace l'arte? | 可以，但请不要开闪光灯。您喜欢艺术吗？
C
+ Sì, mi piace molto! | 喜欢，非常喜欢！
- Sì, io piaccio molto! | 是的，我很招人喜欢！ | piacere 的主语是被喜欢的东西：mi piace l'arte。io piaccio 是“我招人喜欢”。
- Sì, mi piacciono molto l'arte! | （单复数错了的）喜欢，非常喜欢！ | arte 是单数，用 piace；复数的东西才用 piacciono：mi piacciono i quadri。
G mi piace / mi piacciono | “我喜欢”字面上是“它让我喜欢”：单数或动词用 mi piace（mi piace leggere），复数用 mi piacciono（mi piacciono i musei）。另外，意大利的 primo piano 是中国的二楼。
== medio
N Vedo che è ferm{o/a} davanti a questo quadro da dieci minuti. La colpisce? | 我看您在这幅画前站了十分钟了。它打动您了？
C
+ Sì, moltissimo. Non riesco a smettere di guardarlo. | 是的，非常。我没法把眼睛移开。
- Sì, moltissimo. Non riesco di smettere guardarlo. | （介词错了的）我没法把眼睛移开。 | 两个搭配要记住：riuscire a + 原形，smettere di + 原形。
- No, mi ha colpito la guardia. | 不，是保安打了我。 | colpire 有“打动”和“击打”两个意思。希望您只是被画打动了。
N È stato dipinto nel Quattrocento. All'inizio nessuno lo voleva: dicevano che la donna era troppo malinconica. | 它画于十五世纪。起初没人要：都说画里的女人太忧郁。
Q 当时人们为什么不要这幅画？ | 女人看起来太忧郁 | 价格太高 | 颜料褪色了
B Da chi è stato dipinto? | 是谁画的？
N Non si sa con certezza. Forse da un allievo di Botticelli. | 不能确定。可能是波提切利的一位学生。
F Che mistero! È [come] se volesse dirci qualcosa. | 真神秘！她好像想对我们说些什么。 | che, quando | come se（好像）后面用虚拟式未完成过去时：come se volesse。
N Lo dicono in tanti. Secondo Lei, a che cosa sta pensando? | 很多人都这么说。您觉得她在想什么？
C
+ Secondo me sta pensando a qualcuno che è partito. | 我觉得她在想一个已经离开的人。
- Secondo me sta pensando di qualcuno che è partito. | （介词错了的）她在想一个离开的人。 | “想念、想着某人”是 pensare a；pensare di 用来说“打算做”或“对……的看法”。
- Secondo me sta pensando a cosa mangiare a pranzo. | 我觉得她在想午饭吃什么。 | 语法完全正确，也很有可能。不过讲解员期待更浪漫一点的答案。
N Che bella risposta! Lei ha l'occhio di un artista. | 多美的回答！您有艺术家的眼睛。
S Magari! So disegnare solo le patate. | 要真是就好了！我只会画土豆。
N Anche Van Gogh ha cominciato con le patate, sa? | 梵高也是从土豆开始的，您知道吗？
G 被动语态 | essere + 过去分词，分词和主语性数一致：Il quadro è stato dipinto da un allievo. / La statua è stata scolpita nel 1500. 施动者用 da。
== avanzato
N Mi permetta una domanda provocatoria: secondo Lei, un'opera restaurata è ancora autentica? | 请允许我问个尖锐的问题：在您看来，修复过的作品还算真迹吗？
C
+ Dipende da quanto il restauro rispetti l'intenzione originale. | 这取决于修复在多大程度上尊重了原意。
- Dipende di quanto il restauro rispetta l'intenzione originale. | （介词错了的）这取决于…… | “取决于”是 dipendere da，不用 di。
- Dipende dal ristorante: alcuni sono autentici. | 看餐馆：有些很正宗。 | restauro 是“修复”，ristorante 是“餐馆”。词源相同，场合不同。
N Osservazione acuta. C'è chi sostiene che ogni intervento sia, in fondo, un tradimento. | 观察很敏锐。有人主张，任何干预说到底都是一种背叛。
F Eppure, se nessuno [fosse] intervenuto, oggi non vedremmo che una macchia scura. | 可是，如果当年没人动手，我们今天看到的只会是一团黑影。 | sarebbe, era | 混合假设句：过去的条件用虚拟式愈过去时（fosse intervenuto），现在的结果用条件式现在时（vedremmo）。
N Touché! Dopo l'alluvione del 1966, centinaia di giovani arrivarono da tutto il mondo per salvare libri e dipinti dal fango. | 说得好！1966 年洪水之后，几百个年轻人从世界各地赶来，把书和画从泥里抢救出来。
Q Perché arrivarono tanti giovani a Firenze? | Per salvare le opere d'arte dopo l'alluvione | Per studiare pittura all'università | Per protestare contro i restauri
B Li chiamavano gli angeli del fango, se non sbaglio. | 如果我没记错，人们叫他们“泥泞天使”。
N Esatto! Mia madre era una di loro. Diceva che non aveva mai avuto le mani così sporche e la coscienza così pulita. | 没错！我母亲就是其中之一。她说自己的手从没那么脏过，良心也从没那么干净过。
C
+ Che frase meravigliosa. Meriterebbe di stare in una di queste sale. | 多美的一句话。它配得上挂在这些展厅里。
- Che frase meravigliosa. Meriterebbe che stare in una di queste sale. | （多了 che 的）多美的一句话…… | meritare di + 原形；不用 che。
- Che frase mirabolante. Si meriterebbe una doccia. | 多么天花乱坠的一句话。她该洗个澡。 | mirabolante 带夸张不可信的味道，用来回应别人的家事很失礼。
N Glielo riferirò, ne sarà felicissima. Vuole vedere una sala che di solito è chiusa al pubblico? | 我会转告她，她一定特别高兴。想看一间平时不对外开放的展厅吗？
S E me lo chiede? Non aspettavo altro! | 这还用问？我等的就是这个！
N:perfetto Mi segua, ma faccia piano: i capolavori hanno il sonno leggero. | 跟我来，不过轻一点：杰作们睡得很浅。
G 混合型假设句 | 过去的假设影响到现在：se + 虚拟式愈过去时，主句用条件式现在时。Se avessi studiato, ora saprei la risposta.（要是当时学了，现在就知道答案了。）
`},
fi_cuoio:{title:'La bottega di Vasco', zh:'瓦斯科的皮具作坊', text:`
== base
N Buonasera! Cerca qualcosa? | 下午好！您在找什么吗？
C
+ Sì, cerco una borsa di pelle. | 是的，我在找一个皮包。
- Sì, cerco per una borsa di pelle. | （多了介词的）我在找一个皮包。 | cercare 直接接宾语，不加 per。这和英语的 look for 不一样。
- Sì, cerco una borsa di pesce. | 是的，我在找一个鱼包。 | pelle 是“皮、皮肤”，pesce 是“鱼”。
N Di che colore? Ho borse marroni, nere e rosse. | 要什么颜色？有棕色、黑色和红色的。
B Mi piace quella marrone. | 我喜欢那个棕色的。
N Questa? È fatta a mano. È un regalo? | 这个？是手工做的。是送人的吗？
F Sì, è un regalo per [mia] madre. | 是的，是送给我妈妈的礼物。 | la mia, mio | 单数的家庭成员前面不加冠词：mia madre, mio padre, mia sorella。
N Che bravo figlio! O brava figlia! Costa ottanta euro. | 真是孝顺的孩子！八十欧元。
Q 这个包多少钱？ | 80 欧元 | 18 欧元 | 180 欧元
S È un po' cara. C'è uno sconto? | 有点贵。有折扣吗？
N:boh Mah... per la mamma, settanta euro! | 嗯……看在妈妈的份上，七十欧！
C
+ D'accordo, la compro! | 好，我买了！
- D'accordo, lo compro! | （代词错了的）好，我买了！ | borsa 是阴性，代词用 la。
- D'accordo, vendo la mamma! | 好，我把妈妈卖了！ | comprare 是买，vendere 是卖。妈妈听了会伤心的。
G 物主形容词和家人 | 一般要加冠词：il mio libro, la mia borsa。单数家庭成员不加：mio fratello, mia nonna。但复数要加：i miei fratelli。loro 永远要加：la loro madre。
== medio
N Entri, entri. Sto finendo una cintura. Non le dà fastidio l'odore della colla? | 请进请进。我正在收尾一条皮带。胶水的味道不碍事吧？
C
+ Per niente! Anzi, mi ricorda la bottega di mio nonno. | 一点也不！反而让我想起爷爷的作坊。
- Per niente! Anzi, mi ricordo la bottega di mio nonno. | （意思不对的）反而，我记得爷爷的作坊。 | “使我想起”是 mi ricorda（主语是气味）；mi ricordo 是“我记得”。
- Per niente! Anzi, il nonno odora di fastidio. | 一点也不！爷爷有股讨厌的味道。 | dare fastidio 是“打扰、让人不舒服”，整体使用。
N Davvero? E che mestiere faceva? | 真的吗？他是做什么的？
F Faceva il falegname. Da piccol{o/a} [passavo] ore a guardarlo. | 他是木匠。我小时候常常一看他就是几个钟头。 | ho passato, passerò | 过去反复发生的习惯用未完成过去时：passavo。
N Allora Lei capisce. Io ho cominciato a quattordici anni e da allora non ho mai smesso. | 那您就明白了。我十四岁开始干，从那以后就没停过。
Q Vasco 从几岁开始做这一行？ | 14 岁 | 4 岁 | 40 岁
B Quanto tempo ci vuole per fare una borsa? | 做一个包需要多长时间？
N Tre giorni, se le mani obbediscono. Vuole che ci incida le iniziali? | 三天，如果双手听话的话。要不要我刻上姓名首字母？
C
+ Volentieri! Potrebbe farlo entro venerdì? | 太好了！您能在周五之前完成吗？
- Volentieri! Potrebbe farlo fra venerdì? | （介词错了的）您能在周五之前完成吗？ | “在……之前（截止）”用 entro；fra 后面接一段时间：fra tre giorni = 三天后。
- Volentieri! Venerdì mi incida Lei! | 太好了！周五请把我刻上！ | incidere 是“刻”。刻在包上就好，别刻在人身上。
N Per venerdì sarà pronta, parola mia. | 周五一定好，我说话算话。
S Le lascio il mio numero, così mi avvisa. | 我把电话留给您，好了您通知我。
N Il numero lo scriva qui, sul cuoio. La carta si perde. | 号码写在这儿，写皮子上。纸会丢。
G 未完成过去时 imperfetto | 用来说过去的习惯、背景和状态：Da bambino giocavo sempre qui. 一次性的、完成的动作用 passato prossimo：Ieri ho giocato a calcio。
== avanzato
N Lo sente? Questo cuoio canta. Quello industriale, invece, sta zitto. | 听见了吗？这块皮子会唱歌。工业皮革可是哑巴。
C
+ Confesso di non avere un orecchio così fine, ma al tatto la differenza si avverte eccome. | 我承认耳朵没那么灵，不过摸起来差别可太明显了。
- Confesso che non avere un orecchio così fine, ma al tatto la differenza si avverte eccome. | （从句错了的）…… | 主语相同时用 confessare di + 原形；用 che 就要接变位动词。
- Confesso: sono stat{o/a} io a rubare il cuoio. | 我坦白：皮子是我偷的。 | 语法无懈可击，但没人问您这个。
N Mi hanno offerto un sacco di soldi per usare il mio nome su borse fatte chissà dove. Li ho mandati a quel paese. | 有人出一大笔钱，要把我的名字印在不知哪儿做的包上。我让他们滚蛋了。
Q Come ha reagito Vasco all'offerta? | L'ha rifiutata con decisione | L'ha accettata a malincuore | Ha chiesto più tempo
B Al posto suo avrei fatto lo stesso. | 换作是我，我也会这么做。
N Il guaio è che non ho a chi lasciare la bottega. I giovani vogliono tutto e subito. | 麻烦的是，我这铺子没人可传。年轻人什么都要，还要马上。
C
+ Non tutti. Forse basterebbe che qualcuno gliela facesse conoscere. | 也不是所有人。也许只要有人让他们了解这一行就够了。
- Non tutti. Forse basterebbe che qualcuno gliela fa conoscere. | （语气错了的）…… | basterebbe che 后面要用虚拟式未完成过去时：facesse。
- Tutti no. Forse la bottega è troppo giovane. | 都不。也许是铺子太年轻。 | 逻辑没接上。他说的是没有接班人。
N Ci ho pensato, sa? Un corso, la sera. Ma chi vuole che venga a sentire un vecchio brontolone? | 我想过，您知道吗？晚上开个班。可谁会来听一个爱唠叨的老头子？
F Ci verrei io, per esempio. A patto che non mi [faccia] cominciare dalla colla. | 比如我就会来。前提是别让我从胶水开始。 | fa, farebbe | a patto che（前提是）后面接虚拟式。
N:chevuoi E da dove vuole cominciare, dal Rinascimento? | 那您想从哪儿开始，从文艺复兴？
S Mi metta alla prova: imparo in fretta e brontolo poco. | 考考我吧：我学得快，抱怨得少。
N Ah! Lunedì alle sette. E non faccia tardi. | 哈！周一晚上七点。别迟到。
G al posto suo + condizionale | “换作是您/他”：al posto tuo / suo 后面用条件式。说现在：Al posto tuo accetterei. 说过去：Al posto tuo avrei accettato.
`},
},
story:`
N Nino? L'accordatore! Certo che me lo ricordo. | 尼诺？那个调音师！我当然记得。
N Gli ho fatto io la borsa per i diapason. In cambio mi ha lasciato questa cartolina: «La spedisca Lei», mi ha detto, «io non ho il coraggio». | 装音叉的皮包就是我给他做的。他把这张明信片留给了我，说：“您帮我寄吧，我没这个勇气。”
N Ma l'indirizzo non c'era. Così l'ho tenuta. Per tutti questi anni. | 可是上面没写地址。我就一直留着。留了这么多年。
`,
postcard:{date:'Firenze, 21 aprile 1967', text:`
Cara Lucia, | 亲爱的露琪亚：
qui tutti parlano ancora dell'alluvione, ma le botteghe hanno riaperto. | 这里人人还在谈那场洪水，不过作坊都重新开门了。
Ho accordato un pianoforte pieno di fango: ha pianto un po', poi ha cantato. | 我给一架灌满泥浆的钢琴调了音：它先哭了一会儿，然后唱了起来。
Ho visto un quadro di una donna che guarda lontano, e ti somigliava. | 我看到一幅画，画里的女人望着远方，她很像你。
Sono rimasto lì finché non hanno spento le luci. | 我一直站在那里，直到他们关了灯。
Domani parto per Venezia, dove le strade sono d'acqua e forse le parole scorrono meglio. | 明天我去威尼斯，那里的街道是水做的，也许话语会流得更顺。
Nino | 尼诺
`},
game:{kind:'assemble', station:'mercato', title:'La bancarella di Beppe', zh:'贝佩的水果摊：听数量，装篮子', items:{
 mela:'la mela|苹果', limone:'il limone|柠檬', pomodoro:'il pomodoro|番茄', uva:"l'uva|葡萄", pesca:'la pesca|桃子', melanzana:'la melanzana|茄子', fragola:'la fragola|草莓', carciofo:'il carciofo|洋蓟'},
orders:`
== base
Tre mele e un limone, per favore. | 请给我三个苹果和一个柠檬。 | mela mela mela limone
Vorrei due pomodori e una melanzana. | 我想要两个番茄和一个茄子。 | pomodoro pomodoro melanzana
Quattro pesche, grazie. | 四个桃子，谢谢。 | pesca pesca pesca pesca
Un carciofo, due limoni e una mela. | 一个洋蓟、两个柠檬和一个苹果。 | carciofo limone limone mela
== medio
Mi dia un paio di melanzane e dell'uva, per favore. | 请给我两个茄子和一些葡萄。 | melanzana melanzana uva
Vorrei tre pesche. Anzi, facciamo due, e un limone. | 我想要三个桃子。算了，两个吧，再加一个柠檬。 | pesca pesca limone
Devo fare un sugo: mi servono quattro pomodori. Nient'altro. | 我要做酱汁：需要四个番茄。别的不要。 | pomodoro pomodoro pomodoro pomodoro
Le fragole sono fresche? Allora ne prendo tre, e due carciofi. | 草莓新鲜吗？那我来三颗，再来两个洋蓟。 | fragola fragola fragola carciofo carciofo
== avanzato
Di mele ne ho già troppe. Piuttosto mi dia tre limoni e quelle due melanzane laggiù. | 苹果我已经太多了。还是给我三个柠檬，和那边那两个茄子吧。 | limone limone limone melanzana melanzana
Una pesca a testa: siamo in quattro, ma mio figlio è allergico. A lui dia una mela. | 一人一个桃子：我们四个人，不过我儿子过敏。给他一个苹果。 | pesca pesca pesca mela
Avevo pensato ai carciofi, ma se costano così tanto ripiego sui pomodori. Tre basteranno. | 我本来想买洋蓟，这么贵的话就退而求其次买番茄吧。三个就够了。 | pomodoro pomodoro pomodoro
Mi raddoppi l'ordine di ieri: era un limone e un grappolo d'uva. | 把我昨天的订单翻倍：昨天是一个柠檬和一串葡萄。 | limone limone uva uva
`},
};
