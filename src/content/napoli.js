export default {
id:'napoli', name:'Napoli', zh:'那不勒斯', tag:'Pizza, panni stesi e un cuore grande', tagZh:'披萨、晾晒的衣服和热心肠',
words:`
vesuvio | il Vesuvio | 维苏威火山 | Il Vesuvio dorme, per ora. | 维苏威火山在睡觉，暂时。
forno | il forno | 烤炉 | La pizza cuoce nel forno a legna. | 披萨在柴火炉里烤。
pizza | la pizza | 披萨 | La pizza è nata a Napoli. | 披萨诞生在那不勒斯。
bucato | il bucato | 洗好的衣物 | Il bucato si asciuga al sole. | 洗好的衣服在太阳下晾干。
motorino | il motorino | 小摩托 | In tre sul motorino? Non si può! | 三个人骑一辆小摩托？不行！
farmacia | la farmacia | 药店 | La farmacia ha una croce verde. | 药店有绿色的十字。
sedia | la sedia | 椅子 | La nonna mette la sedia in strada. | 奶奶把椅子搬到街上。
pallone | il pallone | 足球 | I bambini giocano a pallone nel vicolo. | 孩子们在小巷里踢球。
gatto | il gatto | 猫 | Il gatto dorme sul motorino. | 猫睡在小摩托上。
peperoncino | il peperoncino | 辣椒 | Il peperoncino porta fortuna. | 辣椒带来好运。
mare | il mare | 大海 | Dalla strada si vede il mare. | 从街上能看到大海。
scala | la scala | 楼梯 | La scala scende verso il porto. | 楼梯通向港口。
altarino | l'altarino | 街头小神龛 | L'altarino ha sempre fiori freschi. | 小神龛前总有鲜花。
`,
npcs:{
 gennaro:{name:'Gennaro', role:'Pizzaiolo', zh:'披萨师傅', d:'na_pizza'},
 imma:{name:'Dottoressa Imma', role:'Farmacista', zh:'药剂师', d:'na_farmacia'},
 titina:{name:'Nonna Titina', role:'La nonna del vicolo', zh:'巷子里的奶奶', d:'na_nonna', story:true},
},
dialogs:{
na_pizza:{title:'La pizza vera', zh:'正宗披萨', text:`
== base
N Ciao, benvenut{o/a}! Quanti siete? | 你好，欢迎！几位？
C
+ Siamo in due. | 我们两位。
- Siamo due anni. | 我们是两年。 | “我们有几个人”说 siamo in + 数字：siamo in due, in tre。
- Abbiamo due. | （动词错了的）我们有二。 | 说人数用 essere：siamo in due。
N Prego, sedetevi qui. Ecco il menù. | 请坐这儿。这是菜单。
B Io prendo una margherita. | 我要一份玛格丽特披萨。
N Ottimo! E da bere? | 很好！喝什么？
F Una bottiglia [d']acqua naturale, per favore. | 请来一瓶不带气的水。 | dell', a | 瓶装的“一瓶水”是 una bottiglia d'acqua，di 遇元音缩写为 d'。naturale 是无气，frizzante 是带气。
N Arriva subito! La pizza è pronta fra cinque minuti. | 马上来！披萨五分钟就好。
Q 披萨要等多久？ | 5 分钟 | 15 分钟 | 50 分钟
S È molto buona! Il conto, per favore. | 非常好吃！请结账。
N:buono Sono contento! Vuoi anche un caffè? | 我真高兴！要不要再来杯咖啡？
C
+ Sì, un caffè, grazie. | 好，来杯咖啡，谢谢。
- Sì, un cappuccino con la pizza! | 好，来杯卡布奇诺配披萨！ | 语法没问题，但意大利人基本只在早上喝卡布奇诺。饭后点一杯，Gennaro 会受到惊吓。
- Sì, sono un caffè, grazie. | 好，我是一杯咖啡，谢谢。 | 点东西用 prendo 或 vorrei，不用 sono。
G 点餐动词 | 点菜可以说 prendo..., vorrei..., per me...。结账说 il conto, per favore。coperto 是每人的餐位费，在意大利很常见，不是被宰。
== medio
N Allora, avete deciso? Oppure vi serve ancora un minuto? | 怎么样，决定了吗？还是再给你们一分钟？
C
+ Siamo indecisi. Che differenza c'è tra la marinara e la margherita? | 我们还在犹豫。水手披萨和玛格丽特有什么区别？
- Siamo indecisi. Che differenza è tra la marinara e la margherita? | （动词错了的）……有什么区别？ | “有什么区别”是 che differenza c'è，用 c'è 表示存在。
- Siamo incisi. Quale marinaio è la margherita? | 我们被刻上了。哪个水手是玛格丽特？ | indeciso 是“犹豫的”，inciso 是“刻上的”。
N La marinara è senza mozzarella: solo pomodoro, aglio, origano e olio. È la più antica. | 水手披萨不放马苏里拉：只有番茄、大蒜、牛至和油。它是最古老的。
Q 水手披萨里没有什么？ | 奶酪 | 大蒜 | 番茄
B Allora provo quella, sono curios{o/a}. | 那我试试那个，我很好奇。
N Bravissim{o/a}! E tu lo sai come si mangia? Si piega in quattro, a portafoglio! | 太棒了！你知道怎么吃吗？对折两次，像钱包一样！
F Ah, quindi non [si] usano forchetta e coltello? | 啊，所以不用刀叉？ | ci, se | si + 动词表示“人们一般怎么做”；复数宾语用复数动词：si usano。
N:chevuoi Forchetta e coltello? E perché, devi operare la pizza? | 刀叉？怎么，你要给披萨动手术？
C
+ Hai ragione, la mangio con le mani! | 你说得对，我用手吃！
- Hai ragione, la mangio con i mani! | （冠词错了的）我用手吃！ | mano 虽然以 -o 结尾却是阴性：la mano, le mani。
- Sei ragione, le mani mangiano me! | 你是道理，手吃我！ | “你说得对”是 hai ragione，用 avere。
N:buono Così mi piaci! E poi mi dici se a casa tua ne fanno di migliori. | 这才对嘛！吃完告诉我，你们那儿有没有更好吃的。
S Impossibile! È la pizza più buona della mia vita. | 不可能！这是我这辈子吃过最好吃的披萨。
G si impersonale / passivante | 说“一般都这么做”：Come si dice? Come si mangia? 后面有复数名词时动词用复数：Si usano le mani. / Qui si parlano molte lingue。
== avanzato
N Guarda questo cornicione: gonfio, leggero, macchiato come un leopardo. Trentasei ore di lievitazione, mica chiacchiere! | 看这个饼边：鼓鼓的、轻盈、带着豹纹斑点。发酵三十六小时，可不是吹的！
C
+ Si vede che c'è dietro un lavoro enorme. Chi ti ha insegnato? | 看得出背后下了大功夫。谁教你的？
- Si vede che c'è dietro un lavoro enorme. Chi ti ha imparato? | （动词错了的）……谁教你的？ | 教是 insegnare，学是 imparare。imparare qualcuno 是方言里才有的说法，标准语不用。
- Si vede che c'è un leopardo dietro. Chi l'ha invitato? | 看得出后面有只豹子。谁请它来的？ | “豹纹”说的是饼边上的焦斑，叫 leopardatura。
N Mio zio. Mi faceva lavare i piatti e basta; l'impasto me lo dovevo guadagnare con gli occhi. | 我叔叔。他只让我洗碗；揉面的手艺，得靠我自己用眼睛偷学。
Q Come ha imparato Gennaro a fare l'impasto? | Osservando lo zio | Leggendo un libro | Frequentando una scuola
F Quindi, [pur] lavando i piatti, non gli staccavi gli occhi di dosso. | 所以你虽然在洗碗，眼睛却一刻没离开他。 | anche, sebbene | pur + gerundio 表示“虽然、尽管”：pur lavando i piatti。sebbene 后面要接虚拟式。
N Precisamente! Poi un giorno si ammalò, e io, senza chiedere il permesso a nessuno, accesi il forno. | 正是！后来有一天他病了，我没问任何人，就把炉子点着了。
B E com'è andata a finire? | 结果怎么样？
N:perfetto La fila arrivava fino a via Toledo. Lui l'ha saputo in ospedale, e pare che abbia pianto. | 队伍一直排到托莱多街。他在医院里听说了，据说还哭了。
C
+ Di gioia, spero, e non perché gli avevi finito la farina! | 希望是喜极而泣，而不是因为你把他的面粉用光了！
- Di gioia, spero, e non perché gli avessi finito la farina la gioia! | （不通的）…… | 句尾多余的 la gioia 让句子断掉了。Di gioia（因高兴）放在前面一次就够。
- Di cipolla, immagino. | 我猜是因为洋葱。 | 有趣，不过人家正讲到感人处呢。Di gioia（喜极而泣）更合适。
N Tutt'e due le cose! E ora mangia, che la pizza non aspetta neanche i parenti. | 两样都有！快吃吧，披萨可是连亲戚都不等的。
S Non me lo faccio ripetere due volte! | 这话不用你说第二遍！
G passato remoto | 远过去时说已经结束、和现在没关系的事：si ammalò（病了）、accesi（我点燃了）。小说和历史里常见；南方口语里也常用，北方多用 passato prossimo。
`},
na_farmacia:{title:'In farmacia', zh:'在药店', text:`
== base
N Buongiorno! Come sta? | 您好！您怎么样？
C
+ Non sto bene. Ho mal di testa. | 我不舒服。我头疼。
- Non sto bene. Sono mal di testa. | （动词错了的）我头疼。 | 哪里疼用 avere：ho mal di testa, ho mal di pancia。
- Non sto bene. Ho mal di festa. | 我不舒服。我派对疼。 | testa 是头，festa 是派对。不过派对第二天，这两样常常一起来。
N Mi dispiace. Ha anche la febbre? | 真遗憾。也发烧吗？
B Sì, un po'. E ho la tosse. | 有一点。还咳嗽。
N Allora prenda questo sciroppo: tre volte al giorno, dopo i pasti. | 那您服用这个糖浆：一天三次，饭后。
Q 糖浆什么时候吃？ | 每天三次，饭后 | 每天三次，饭前 | 每三天一次
F Ho bisogno [della] ricetta? | 需要处方吗？ | la, dalla | “需要某物”是 avere bisogno di；di + la = della。
N No, per lo sciroppo non serve. Sono otto euro. | 不用，糖浆不需要处方。八欧元。
S Ha anche dei cerotti? | 您也有创可贴吗？
N Certo, ecco qui. E beva molta acqua! | 当然，给您。还有，多喝水！
C
+ Va bene, grazie dottoressa! | 好的，谢谢您，医生！
- Va bene, grazie ricetta! | 好的，谢谢你，处方！ | ricetta 是“处方”，也是“菜谱”。称呼药剂师用 dottoressa（女）/ dottore（男）。
- Va bene, bevo molto vino! | 好的，我多喝葡萄酒！ | acqua 是水。葡萄酒治不了感冒，尽管有些爷爷不同意。
G 身体不舒服怎么说 | avere mal di + 部位：mal di testa（头）、mal di gola（喉咙）、mal di pancia（肚子）、mal di denti（牙）。也可以说 mi fa male la schiena（我背疼），复数 mi fanno male i piedi。
== medio
N Buongiorno. Che cosa Le è successo? | 您好。您怎么了？
C
+ Sono scivolat{o/a} sulle scale e mi sono fatt{o/a} male alla caviglia. | 我在楼梯上滑了一跤，脚踝受伤了。
- Ho scivolato sulle scale e mi ho fatto male alla caviglia. | （助动词错了的）我滑了一跤，脚踝受伤了。 | 反身动词 farsi male 的复合时态用 essere：mi sono fatto male；scivolare 在这里也用 essere。
- Sono scivolat{o/a} e la caviglia si è messa a ridere. | 我滑了一跤，脚踝笑了起来。 | mettersi a + 原形是“开始做”。脚踝大概笑不出来。
N Riesce a muoverla? Si è gonfiata molto? | 能动吗？肿得厉害吗？
B Riesco a camminare, ma mi fa male. | 我能走路，但是疼。
N Per fortuna non sembra rotta. Ci metta del ghiaccio e tenga la gamba sollevata. | 幸好看起来没骨折。敷点冰，把腿抬高。
Q 药剂师建议什么？ | 冰敷并抬高腿 | 热敷并多走动 | 立刻打石膏
F Devo andare al pronto soccorso o [basta] una pomata? | 我要去急诊吗，还是抹点药膏就够了？ | bastano, basto | bastare 跟着后面的主语变：basta una pomata, bastano due giorni。
N Per ora basta la pomata. Se domani fosse ancora gonfia, però, faccia una radiografia. | 目前抹药膏就够了。不过明天要是还肿，就去拍个片子。
C
+ Quante volte al giorno devo metterla? | 每天要抹几次？
- Quante volte al giorno devo mettersi? | （代词错了的）每天要抹几次？ | 说的是药膏，用 metterla。反身的话第一人称是 mettermi。
- Quanti giorni ha una volta? | 一次有几天？ | 问频率用 quante volte al giorno / alla settimana。
N Mattina e sera, senza massaggiare troppo. E niente tacchi, niente calcio, niente tarantella! | 早晚各一次，别揉得太用力。不许穿高跟鞋、不许踢球、不许跳塔兰泰拉舞！
S Peccato, stasera avevo lezione di ballo! | 可惜，我今晚还有舞蹈课呢！
N:boh La tarantella aspetta. La caviglia no. | 塔兰泰拉可以等，脚踝可不行。
G 反身动词的过去时 | 一律用 essere，分词随主语变：mi sono fatto / fatta male, si è alzato / alzata, ci siamo svegliati。代词 mi, ti, si 放在 essere 前面。
== avanzato
N Mi dica la verità: ha cercato i sintomi su Internet, vero? | 跟我说实话：您上网查过症状了，对吧？
C
+ Lo ammetto. A quanto pare mi restano tre settimane di vita. | 我承认。看样子我只剩三周可活了。
- Lo ammetto. A quando pare mi restano tre settimane di vita. | （用词错了的）…… | “看起来、据说”是 a quanto pare；quando 是“什么时候”。
- Lo ammiro. Mi resta di vivere tre settimane. | 我钦佩它。…… | ammettere → ammetto（承认），ammirare → ammiro（钦佩）。
N:chevuoi E figuriamoci! Se dessi retta a Internet, avrei già chiuso la farmacia e aperto un'agenzia funebre. | 我就知道！要是听网上的，我早就关了药店改开殡仪馆了。
B In effetti è solo un raffreddore che non passa. | 其实只是一场拖着不好的感冒。
N Da quanto se lo trascina? E, soprattutto, sta prendendo antibiotici di testa Sua? | 拖了多久了？最要紧的是，您有没有自作主张吃抗生素？
Q Che cosa preoccupa di più la dottoressa? | L'uso di antibiotici senza prescrizione | La durata della febbre | Il costo delle medicine
F No, me ne guardo bene. Pare che [creino] resistenza se usati a sproposito. | 没有，我可不敢。据说乱用会产生耐药性。 | creano, creeranno | pare che（据说）后面接虚拟式：creino。
N Finalmente qualcuno che ragiona! Guardi, il corpo ha i suoi tempi: riposo, liquidi e un po' di pazienza. | 终于遇到一个讲道理的！您看，身体有它自己的节奏：休息、喝水，加一点耐心。
C
+ Riposo? Magari me lo prescrivesse per iscritto, da mostrare al mio capo! | 休息？您要是能写进处方就好了，我好拿给老板看！
- Riposo? Magari me lo prescrive per iscritto, da mostrare al mio capo! | 休息？也许您给我写进处方…… | 表达愿望的 magari（要是……就好了）后面用虚拟式未完成过去时：magari me lo prescrivesse。用直陈式就变成“也许”。
- Riposo? Il mio capo lo proscrive! | 休息？我老板把它放逐了！ | prescrivere 是“开处方”，proscrivere 是“放逐、禁止”。
N Per quello ci vuole il medico. Io, al massimo, posso prescriverle una passeggiata sul lungomare. | 那得找医生开。我呢，顶多给您开一剂海滨散步。
S È la medicina migliore che mi abbiano mai dato. | 这是别人给我开过的最好的药。
N:perfetto E senza effetti collaterali, a parte il gelato. | 而且没有副作用，除了冰淇淋。
G magari 的两副面孔 | magari + 直陈式 = 也许（Magari viene domani.）；magari + 虚拟式未完成过去时 = 要是……就好了（Magari venisse!）。单说 Magari! = 我倒是想！
`},
na_nonna:{title:'Mangia, mangia!', zh:'奶奶喊你吃饭', text:`
== base
N Ciao, bell{o/a}! Sei molto magr{o/a}. Hai fame? | 你好，漂亮的孩子！你太瘦了。饿不饿？
C
+ Sì, ho fame! | 饿，我饿了！
- Sì, sono fame! | （动词错了的）我是饥饿！ | 饿、渴、困都用 avere：ho fame, ho sete, ho sonno。
- Sì, ho fama! | 是的，我有名气！ | fame 是“饥饿”，fama 是“名声”。
N Allora vieni a pranzo da noi! Oggi è domenica: facciamo il ragù! | 那来我们家吃午饭！今天是星期天：我们做肉酱！
B Grazie mille! Che cosa posso portare? | 太感谢了！我可以带点什么？
N Niente! Solo la fame. Mangiamo all'una. | 什么都不用！带上肚子就行。我们一点吃饭。
Q 几点吃饭？ | 1 点 | 11 点 | 8 点
F Quanti siete [in] famiglia? | 你们家有几口人？ | a, di | “在家里、家里有”固定用 in famiglia。
N Siamo dodici: i miei figli, le nuore, i nipoti e il gatto. | 十二口：我的儿女、儿媳、孙子孙女，还有猫。
S Che bella famiglia grande! | 真是热闹的大家庭！
N:buono Ecco la pasta. Ti piace? Ne vuoi ancora? | 面来了。喜欢吗？再来点？
C
+ È buonissima, ma sono pien{o/a}! | 太好吃了，但我饱了！
- È buonissima, ma sono cretino! | 太好吃了，但我是笨蛋！ | “我饱了”说 sono pieno / piena 或 sono sazio / sazia。
- No, non mi piace niente. | 不，我什么都不喜欢。 | 语法对，但是对一位意大利奶奶说这句话，后果自负。
G avere 的固定搭配 | ho fame 饿，ho sete 渴，ho sonno 困，ho caldo 热，ho freddo 冷，ho paura 害怕，ho fretta 赶时间，ho ventidue anni 二十二岁。中文用形容词，意大利语用“有”。
== medio
N Siediti, siediti! Perché non mangi? Non ti piace la mia parmigiana? | 坐，坐！怎么不吃？不喜欢我做的茄子千层？
C
+ Al contrario, è squisita! Ne ho già mangiate due porzioni. | 恰恰相反，太美味了！我已经吃了两份了。
- Al contrario, è squisita! Ne ho già mangiato due porzioni. | （分词没配合的）……已经吃了两份了。 | ne 在前面时，过去分词要和数量配合：ne ho mangiate due (porzioni)。
- Al contrario, è schifosa! | 恰恰相反，太恶心了！ | squisito 是“美味”，schifoso 是“恶心”。这个错误可能会被逐出家门。
N Due? Ma due è come niente! Tuo cugino Peppino ne mangia quattro. | 两份？两份等于没吃！你表哥佩皮诺能吃四份。
B Ma io non ho un cugino di nome Peppino! | 可我没有叫佩皮诺的表哥啊！
N:chevuoi Adesso sì. Chi mangia a questa tavola è di famiglia. | 现在有了。坐在这张桌上吃饭的，都是一家人。
Q 奶奶这句话是什么意思？ | 把你当家人 | 要你付钱 | 认错了人
F Se me lo dice così, non [posso] dire di no. | 您都这么说了，我没法拒绝。 | potessi, potrei | 真实条件句（第一类型）：se + 直陈式，主句也用直陈式。
N Oh, finalmente! E dimmi, ce l'hai {una fidanzata/un fidanzato}? | 哎，这才对！说说看，你有对象了吗？
C
+ Per il momento no. Sto bene anche da sol{o/a}. | 暂时没有。我一个人也挺好。
- Per il monumento no. Sto bene anche da sol{o/a}. | 为了纪念碑没有。…… | momento 是“时刻”，monumento 是“纪念碑”。
- Per il momento no. Sto buono anche da sol{o/a}. | （副词错了的）……我一个人也很乖。 | 说状态用副词 bene：sto bene。
N Mh. Mia nipote Assunta è single, fa la dottoressa e cucina quasi come me. Io non ho detto niente. | 嗯。我孙女阿孙塔单身，当医生，做饭跟我差不多好。我可什么都没说啊。
S Nonna, passami il pane, per favore! | 奶奶，请把面包递给我！
N Ah, ah! Cambi discorso, eh? Tieni il pane, e fai la scarpetta! | 哈哈！转移话题是吧？面包给你，拿去蘸酱吃！
G fare la scarpetta | 用面包把盘子里剩的酱汁蘸着吃光，字面是“做小鞋子”。在家里这样做，是对厨师最高的赞美；在很正式的餐厅里就要看场合了。
== avanzato
N Quando ero ragazza io, in questo vicolo non si chiudeva mai la porta. Non perché ci fidassimo: è che non c'era niente da rubare! | 我年轻那会儿，这条巷子里从不锁门。倒不是因为互相信任，是压根没东西可偷！
C
+ Eppure, da come ne parla, sembra che non vi mancasse nulla. | 可是听您这么说，好像你们什么都不缺。
- Eppure, da come ne parla, sembra che non vi manca nulla. | （语气错了的）…… | sembra che 后用虚拟式；说的是过去，用未完成过去时：mancasse。
- Eppure mi manca la porta. | 可是我想念那扇门。 | mancare 有“缺少”和“想念”两个意思。这里接不上话。
N Ci mancava tutto, a mamma mia! Ma se una faceva il ragù, lo mangiava tutto il palazzo. | 我的妈呀，什么都缺！可谁家要是做了肉酱，整栋楼都有得吃。
B Oggi non conosciamo neanche il nome dei vicini. | 如今我们连邻居的名字都不知道。
N:boh E poi vi meravigliate che siete tristi. State sempre con quel telefono in mano, come se fosse un santino. | 然后你们还奇怪自己怎么不开心。整天手里捧着个手机，跟捧圣像似的。
Q A che cosa paragona il telefono Nonna Titina? | A un'immagine sacra | A una pentola di ragù | A un vicino di casa
C
+ Mi ha beccat{o/a}: stavo giusto per fotografare il piatto. | 被您逮到了：我刚要拍这盘菜。
- Mi ha baciat{o/a}: stavo giusto per fotografare il piatto. | 您吻了我：…… | beccare 口语里是“逮个正着”，baciare 是“亲吻”。
- Mi ha beccat{o/a}: stavo giusto di fotografare il piatto. | （介词错了的）…… | “正要做”是 stare per + 原形。
N E fotografalo, basta che poi lo mangi caldo. Il ragù deve «pippiare» sei ore, non può mica aspettare Instagram. | 拍吧拍吧，只要趁热吃就行。肉酱要小火“咕嘟”六个小时，可不会等什么 Instagram。
F Nonna, [mi insegnerebbe] a farlo, un giorno o l'altro? | 奶奶，哪天教我做好不好？ | mi insegnasse, mi insegni che | 委婉的请求用条件式：mi insegnerebbe a + 原形。
N La ricetta non esiste. Esiste la mano, e la mano si impara stando zitti accanto alla pentola. | 没有什么菜谱。只有手感，而手感要安安静静地站在锅边才学得会。
S Allora mi metto lì e non fiato. | 那我就站那儿，大气不出。
N:perfetto Vedremo quanto resisti. Intanto apparecchia, va'. | 看你能撑多久。先去摆桌子吧，去。
G non perché + congiuntivo | “不是因为……（而是……）”：否定一个原因时用虚拟式：Non perché ci fidassimo, ma perché non c'era niente da rubare. 真正的原因用直陈式。
`},
},
story:`
N Aspetta. Tu cerchi Nino? 'O professore d' 'e pianoforti! | 等等。你在找尼诺？那位钢琴教授！
N Dormiva di sopra. La notte suonava piano piano, e tutto il vicolo faceva finta di dormire per ascoltarlo. | 他就住楼上。夜里他轻轻地弹琴，整条巷子的人都装睡，就为了听他弹。
N Questa la tengo dietro la Madonna. È sua. Ora tocca a te portarla. | 这个我一直收在圣母像后面。是他的。现在轮到你带着它走了。
`,
postcard:{date:'Napoli, 2 giugno 1967', text:`
Cara Lucia, | 亲爱的露琪亚：
a Napoli non si può essere tristi in pace: appena ci provi, qualcuno ti porta un piatto di pasta. | 在那不勒斯，想安静地难过都不行：你刚要开始，就有人给你端来一盘面。
La signora Titina dice che parlo di te nel sonno. | 蒂蒂娜太太说，我说梦话时总提起你。
Le ho risposto che non è possibile, perché quando dormo sto zitto e ascolto la tua voce. | 我回答说不可能，因为我睡着时从不说话，只听你的声音。
Ha riso, poi ha pianto, poi mi ha dato altro ragù. | 她笑了，又哭了，然后又给我添了些肉酱。
Vado in Liguria, in un paese attaccato alla roccia. | 我要去利古里亚，一个贴在岩壁上的小镇。
Anche lui, come me, non sa se restare o buttarsi. | 它和我一样，不知道该留下，还是纵身一跃。
Nino | 尼诺
`},
game:{kind:'assemble', station:'pizza', title:'Al forno con Gennaro', zh:'听点单，往披萨上放料', items:{
 pomodoro:'il pomodoro|番茄酱', mozzarella:'la mozzarella|马苏里拉奶酪', basilico:'il basilico|罗勒', funghi:'i funghi|蘑菇', salame:'il salame|萨拉米香肠', olive:'le olive|橄榄', acciughe:'le acciughe|凤尾鱼', rucola:'la rucola|芝麻菜'},
orders:`
== base
Una margherita: pomodoro, mozzarella e basilico. | 一份玛格丽特：番茄、马苏里拉和罗勒。 | pomodoro mozzarella basilico
Una pizza con pomodoro, mozzarella e funghi. | 一份番茄、马苏里拉加蘑菇的披萨。 | pomodoro mozzarella funghi
Vorrei pomodoro, mozzarella, salame e olive. | 我想要番茄、马苏里拉、萨拉米和橄榄。 | pomodoro mozzarella salame olive
Solo pomodoro e acciughe, grazie. | 只要番茄和凤尾鱼，谢谢。 | pomodoro acciughe
== medio
Una margherita, ma con le olive al posto del basilico. | 一份玛格丽特，不过把罗勒换成橄榄。 | pomodoro mozzarella olive
Una pizza bianca, senza pomodoro: mozzarella, funghi e rucola. | 一份白披萨，不要番茄：马苏里拉、蘑菇和芝麻菜。 | mozzarella funghi rucola
Sono allergico al latte: pomodoro, funghi e basilico, niente formaggio! | 我对牛奶过敏：番茄、蘑菇和罗勒，不要奶酪！ | pomodoro funghi basilico
Pomodoro, mozzarella e salame. La rucola la metta alla fine. | 番茄、马苏里拉和萨拉米。芝麻菜最后放。 | pomodoro mozzarella salame rucola
== avanzato
Una margherita con tutto quello che ha, tranne il pesce e la carne. | 一份玛格丽特，把有的都放上，鱼和肉除外。 | pomodoro mozzarella basilico funghi olive rucola
Mia figlia non sopporta niente di verde, quindi una margherita... insomma, ha capito. | 我女儿受不了任何绿色的东西，所以来一份玛格丽特……总之，您懂的。 | pomodoro mozzarella
Fosse per me metterei anche le acciughe, ma mia moglie minaccia il divorzio: pomodoro, mozzarella e olive. | 要是依我，还会放凤尾鱼，可我太太威胁要离婚：番茄、马苏里拉和橄榄吧。 | pomodoro mozzarella olive
Una bianca con i funghi. Pensandoci bene, al salame non so rinunciare, ma guai a Lei se ci mette la rucola! | 一份蘑菇白披萨。仔细想想，萨拉米我还是舍不得，但您要是敢放芝麻菜可就惨了！ | mozzarella funghi salame
`},
};
