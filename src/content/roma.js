// 内容格式说明见 src/content/parse.js
export default {
id:'roma', name:'Roma', zh:'罗马', tag:'Colazione, treni e una stanza con vista', tagZh:'早餐、火车和一间看得见风景的房间',
words:`
fontana | la fontana | 喷泉 | Butto una moneta nella fontana. | 我往喷泉里扔一枚硬币。
obelisco | l'obelisco | 方尖碑 | L'obelisco è più antico della piazza. | 方尖碑比广场还古老。
colosseo | il Colosseo | 斗兽场 | Dal balcone si vede il Colosseo. | 从阳台能看到斗兽场。
bar | il bar | 咖啡馆 | Al bar si beve il caffè in piedi. | 在咖啡馆，人们站着喝咖啡。
tavolino | il tavolino | 小桌子 | C'è un tavolino libero fuori? | 外面有空桌吗？
ombrellone | l'ombrellone | 遮阳大伞 | Sediamoci sotto l'ombrellone. | 我们坐到遮阳伞下吧。
edicola | l'edicola | 报刊亭 | Compro il giornale in edicola. | 我在报刊亭买报纸。
vespa | la Vespa | 韦士柏摩托车 | La Vespa rossa è di mio nonno. | 那辆红色韦士柏是我爷爷的。
pino | il pino | 松树 | I pini di Roma sembrano ombrelli. | 罗马的松树像一把把伞。
lampione | il lampione | 路灯 | La sera si accendono i lampioni. | 傍晚路灯亮起来。
piccione | il piccione | 鸽子 | Il piccione ha rubato il mio cornetto! | 鸽子偷了我的牛角包！
balcone | il balcone | 阳台 | Sul balcone ci sono dei gerani rossi. | 阳台上有红色的天竺葵。
panchina | la panchina | 长椅 | Ti aspetto sulla panchina. | 我在长椅上等你。
biglietteria | la biglietteria | 售票处 | La biglietteria chiude alle otto. | 售票处八点关门。
`,
npcs:{
 sofia:{name:'Sofia', role:'Barista', zh:'咖啡师', d:'roma_bar'},
 renato:{name:'Renato', role:'Bigliettaio', zh:'火车票售票员', d:'roma_treno'},
 carla:{name:'Signora Carla', role:'Padrona di casa', zh:'房东', d:'roma_casa', story:true},
},
dialogs:{
roma_bar:{title:'Colazione al bar', zh:'在吧台吃早餐', text:`
== base
N Buongiorno! Cosa prende? | 早上好！您要点什么？
C
+ Un cappuccino e un cornetto, per favore. | 请给我一杯卡布奇诺和一个牛角包。
- Una cappuccino e una cornetto, per favore. | （冠词用错了的）一杯卡布奇诺和一个牛角包。 | cappuccino 和 cornetto 以 -o 结尾，是阳性名词，前面用 un，不用 una。
- Sono un cappuccino e un cornetto. | 我是一杯卡布奇诺和一个牛角包。 | sono 是“我是”。您刚刚宣布自己是一份早餐。
N Il cornetto lo vuole vuoto, alla crema o al cioccolato? | 牛角包您要原味的、奶油馅的，还是巧克力馅的？
B Alla crema, grazie. | 奶油馅的，谢谢。
N Subito! Da bere vuole anche un po' d'acqua? | 马上来！要不要再来点水？
F Sì, [un] bicchiere d'acqua, per favore. | 好的，请给我一杯水。 | una, uno | bicchiere 是阳性名词，以普通辅音开头，用 un。
N Ecco a Lei. Sono tre euro e cinquanta. | 给您。一共三欧元五十分。
Q 一共多少钱？ | 3.50 欧元 | 13.50 欧元 | 3.15 欧元
S Posso pagare con la carta? | 我可以刷卡吗？
N:perfetto Certo! Grazie e buona giornata! | 当然！谢谢，祝您今天愉快！
C
+ Grazie, anche a Lei! | 谢谢，您也是！
- Grazie, buonanotte! | 谢谢，晚安！ | buonanotte 只在睡前说。早上道别可以说 buona giornata。
- Prego, sono cinese. | 不客气，我是中国人。 | 对方祝您愉快，回一句 anche a Lei（您也是）就好。
G un / uno / una / un' | 不定冠词看后面的词：阳性一般用 un（un caffè），阳性词以 z、s+辅音开头用 uno（uno zucchero），阴性用 una（una pasta），阴性元音开头用 un'（un'acqua）。
== medio
N Buongiorno, dimmi pure! Il solito cappuccino o oggi cambiamo? | 早上好，说吧！还是老样子卡布奇诺，还是今天换一换？
C
+ Oggi vorrei provare qualcosa di diverso. Cosa mi consigli? | 今天想试点不一样的。你推荐什么？
- Oggi voglio provato qualcosa di diverso. Cosa mi consigli? | （动词形式错了的）今天想试点不一样的。 | 情态动词 volere、potere、dovere 后面跟动词原形：voglio provare。
- Oggi vorrei provare qualcosa diverso. Cosa mi consiglia tu? | （搭配错了的）今天想试点不一样的。 | qualcosa 后接形容词要加 di：qualcosa di diverso；而且 tu 对应的变位是 consigli。
N:buono Ti faccio un marocchino: caffè, cacao e schiuma di latte. È buonissimo! | 我给你做杯“摩洛哥咖啡”：咖啡、可可粉加奶泡。好喝极了！
B Va bene, ma senza zucchero, per piacere. | 好的，不过请不要加糖。
N E da mangiare? I cornetti sono finiti, però sono rimasti due maritozzi con la panna. | 吃的呢？牛角包卖完了，不过还剩两个奶油面包。
F Allora [ne] prendo uno. | 那我拿一个。 | lo, ci | 说“其中的一个”要用 ne：ne prendo uno / due / molti。
N Ottima scelta! Lo mangi qui o te lo porto al tavolo? | 选得好！你在这儿吃，还是我给你端到桌上？
C
+ Lo mangio qui al banco, così faccio prima. | 就在吧台吃，这样快一点。
- La mangio qui al banco, così faccio prima. | （代词错了的）就在吧台吃，这样快一点。 | maritozzo 是阳性名词，代词用 lo。
- Lo porto via il banco. | 我把吧台搬走。 | portare via 是“带走”。吧台有点重，Sofia 也不会同意。
N Ah, furbo! Al tavolo costa di più, lo sai? | 啊，机灵！坐下来吃更贵，你知道吧？
S Sì, l'ho imparato la settimana scorsa: tre euro per un caffè! | 知道，我上周才学到教训：一杯咖啡三欧元！
N:chevuoi Tre euro? Ma dove sei andato, in piazza Navona? | 三欧元？你去哪儿喝的，纳沃纳广场？
G ne：其中的一部分 | 说到数量时，用 ne 代替前面提过的东西：Quanti cornetti vuoi? Ne voglio due. 数量词要留在后面，不能省。
== avanzato
N Eccoti! Hai una faccia... Non dirmi che hai fatto di nuovo le ore piccole. | 你来啦！瞧你这脸色……别告诉我你又熬夜了。
C
+ Magari! È che i vicini hanno litigato fino alle tre. | 要真是那样就好了！是邻居吵架吵到三点。
- Magari i vicini litigano, forse le tre. | 也许邻居吵架，可能三点。 | 单独用的 Magari! 表示“要是就好了”。这里前后逻辑断开了，听的人会一头雾水。
- Sì, ho fatto le ore più piccole possibili. | 是的，我把钟头做到了最小。 | fare le ore piccole 是固定说法，意思是“熬到凌晨”，中间不能改。
N Poveraccio! Allora ti ci vuole un caffè doppio. Offro io, e non accetto un no. | 可怜！那你需要一杯双份咖啡。我请，不许说不。
B Se insisti, non mi resta che accettare. | 你要是坚持，我只好恭敬不如从命了。
N:boh Senti, tu che vieni qui ogni mattina: secondo te dovrei alzare i prezzi? Il caffè è aumentato tantissimo. | 哎，你天天早上来：你觉得我该不该涨价？咖啡豆涨得太厉害了。
C
+ Se lo facessi, rischieresti di perdere i clienti abituali. | 如果你涨价，可能会失去熟客。
- Se lo faresti, rischiassi di perdere i clienti abituali. | （时态放反了的）如果你涨价，可能会失去熟客。 | 假设句中 se 后面用虚拟式未完成过去时，主句用条件式：se facessi, rischieresti。
- Se lo fai, hai rischiato i clienti abituali. | 你要是这么做，你就冒险了熟客。 | 时态不搭，而且要说 rischiare di perdere qualcuno。
N Appunto. Mio padre diceva sempre che il caffè al banco è un diritto, mica un lusso. | 就是。我爸常说，吧台咖啡是一种权利，才不是什么奢侈品。
F Tuo padre aveva ragione: credo che [sia] l'ultima cosa davvero democratica. | 你爸说得对：我觉得那是最后一样真正人人平等的东西。 | è, sarà | credo che 后面要用虚拟式：essere 变成 sia。
N Bella, questa! La scrivo sulla lavagna. | 这话说得好！我要写到黑板上。
S Basta che poi non mi chieda i diritti d'autore! | 只要之后别跟我收版权费就行！
N:perfetto Affare fatto: ti pago in cornetti. | 成交：我用牛角包付你。
G 假设句的第二类型 | 说“如果……就会……”（不太可能或只是设想）：se + 虚拟式未完成过去时，主句用条件式现在时。Se avessi tempo, verrei. 口诀：se 的旁边不出现 -rei。
`},
roma_treno:{title:'Un biglietto per Firenze', zh:'买一张去佛罗伦萨的票', text:`
== base
N Buongiorno, mi dica. | 您好，请说。
C
+ Un biglietto per Firenze, per favore. | 请给我一张去佛罗伦萨的票。
- Un biglietto a Firenze, per favore. | （介词错了的）一张去佛罗伦萨的票。 | 表示目的地的车票用 per：un biglietto per Firenze。
- Una bistecca per Firenze, per favore. | 请给我一块去佛罗伦萨的牛排。 | biglietto 是票，bistecca 是牛排。虽然佛罗伦萨的牛排确实有名。
N Solo andata o andata e ritorno? | 单程还是往返？
B Solo andata, grazie. | 单程，谢谢。
N A che ora vuole partire? C'è un treno alle nove e uno alle dieci e mezza. | 您想几点出发？九点有一班，十点半有一班。
Q 第二班火车几点开？ | 10:30 | 10:15 | 12:30
F Vorrei partire [alle] dieci e mezza. | 我想十点半出发。 | a, le | 说“在几点”用 alle（a + le）：alle nove, alle dieci。只有一点钟用 all'una。
N Va bene. Sono ventidue euro. | 好的。二十二欧元。
S Da quale binario parte? | 从几号站台发车？
N Dal binario sette. Buon viaggio! | 七号站台。旅途愉快！
C
+ Grazie mille, arrivederci! | 非常感谢，再见！
- Grazie sette, arrivederci! | 谢谢七，再见！ | mille 是“一千”，grazie mille 就是“千谢万谢”。
- Mi dispiace, ciao bello! | 对不起，帅哥拜拜！ | mi dispiace 是“很抱歉/遗憾”。对陌生工作人员说 arrivederci 更得体。
G 时间怎么说 | 几点用复数：Sono le nove（九点了）；在九点：alle nove。半点说 e mezza，一刻说 e un quarto：alle dieci e un quarto = 10:15。
== medio
N Salve, come posso aiutarla? | 您好，有什么可以帮您？
C
+ Dovrei andare a Firenze domani mattina. Quanto ci mette il treno? | 我明早要去佛罗伦萨。火车要多久？
- Dovrei andare in Firenze domani mattina. Quanto si mette il treno? | （用词错了的）我明早要去佛罗伦萨。 | 城市前用 a：a Firenze。“花多长时间”是 metterci：quanto ci mette?
- Dovevo andare a Firenze domani mattina. Quanto pesa il treno? | 我明早本来要去佛罗伦萨。火车多重？ | pesare 是“有多重”。问时长用 quanto ci mette 或 quanto dura il viaggio。
N Dipende. L'alta velocità ci mette un'ora e mezza, il regionale quasi quattro ore, ma costa la metà. | 看情况。高铁一个半小时，慢车将近四小时，但价钱只要一半。
Q 慢车有什么优点？ | 便宜一半 | 风景更好 | 不用换乘
C
+ Non ho fretta: preferisco il regionale. | 我不赶时间，还是坐慢车吧。
- Non ho fretta: preferisco che il regionale. | （多了个 che 的）我不赶时间，还是坐慢车吧。 | preferire 后面直接接名词，不需要 che。
- Non sono fretta: preferisco il regionale. | （动词错了的）我不赶时间。 | 赶时间是 avere fretta，用 avere。同类的还有 avere fame、avere sonno。
N Perfetto. Si ricordi di convalidare il biglietto prima di salire, altrimenti le fanno la multa. | 好的。上车前记得打票，不然会被罚款。
B Dove si trovano le macchinette? | 打票机在哪里？
N All'inizio di ogni binario, sono verdi e grigie. Quando funzionano... | 每个站台的入口处，绿灰色的。能用的时候……
F E se non funziona[no], cosa devo fare? | 那如果机器坏了，我该怎么办？ | , mo | 主语是 le macchinette（复数），动词用 funzionano。
N:boh Cerchi subito il controllore e glielo dica. È importante che lo faccia prima Lei! | 马上去找检票员跟他说明。重要的是您要主动先说！
S Ho capito, glielo dirò subito. Grazie del consiglio! | 明白了，我会马上告诉他。谢谢您的建议！
N Si figuri. Buon viaggio! | 别客气。旅途愉快！
G metterci 和 volerci | 都表示“花时间”。有主语用 metterci：Il treno ci mette un'ora. 没有具体主语用 volerci：Ci vuole un'ora / Ci vogliono due ore（动词跟着时间变单复数）。
== avanzato
N Mi dispiace, ma oggi c'è sciopero. Circolano soltanto i treni delle fasce garantite. | 很抱歉，今天罢工。只有保障时段的火车运行。
C
+ Un'altra volta di venerdì? Che coincidenza! | 又是星期五？真巧啊！
- Un'altra volta sciopera i venerdì? Che incidente! | （句子不通的）又罢工星期五？真是事故！ | coincidenza 是“巧合”，也有“换乘”的意思；incidente 是“事故”。
- Finalmente lo sciopero, non vedevo l'ora! | 终于罢工了，我等不及了！ | non vedere l'ora 表示“迫不及待地盼望”。用在这里，售票员会以为您在反讽。
N:chevuoi Guardi, non lo dica a me. Se fosse per me, i treni partirebbero tutti in orario. | 您可别跟我说这个。要是由我做主，所有火车都准点发车。
B Non ce l'ho con Lei, ci mancherebbe altro! | 我不是冲您来的，那怎么会呢！
N La ringrazio. Comunque, qualora il suo treno venisse cancellato, avrebbe diritto al rimborso completo. | 谢谢您。总之，万一您的车次被取消，您有权获得全额退款。
Q In quale caso si ha diritto al rimborso completo? | Se il treno viene cancellato | Se il treno è in ritardo di dieci minuti | Se si perde il biglietto
C
+ E nel caso in cui arrivasse con due ore di ritardo? | 那万一晚点两小时呢？
- E nel caso in cui arriva con due ore di ritardo? | （语气不对的）那万一晚点两小时呢？ | nel caso in cui 后面要用虚拟式：arrivasse（或 arrivi）。
- E nel caso arrivava con due ore tardi? | （不通的）那万一晚点两小时呢？ | “晚点两小时”是 due ore di ritardo，动词也要用虚拟式。
N In quel caso le spetterebbe metà del prezzo. Basta compilare il modulo sul sito. | 那样的话您可以拿回一半票价。在网站上填表就行。
F Speriamo [che] il sito non sia in sciopero anche lui. | 但愿网站别也跟着罢工。 | di, se | sperare 后接从句，主语不同时用 che + 虚拟式。
N:perfetto Questa me la segno! Senta, se corre, al binario sette c'è ancora l'ultimo treno garantito. | 这句我要记下来！听着，您要是跑着去，七号站台还有最后一班保障列车。
S Corro! Lei è l'unica cosa puntuale di questa stazione. | 我这就跑！您是这车站唯一准点的存在。
N Si sbrighi, che le chiudono le porte! | 快点吧，车门要关了！
G qualora / nel caso in cui | 都是“万一、假如”，书面和正式场合常用，后面必接虚拟式：Qualora avesse bisogno, mi chiami. 日常口语多用 se。
`},
roma_casa:{title:'La stanza con vista', zh:'看得见风景的房间', text:`
== base
N Ciao! Tu sei il nuovo inquilino, vero? Io sono Carla. | 你好！你就是新租客吧？我是卡拉。
C
+ Sì, piacere! Mi chiamo Li. | 是的，很高兴认识您！我叫李。
- Sì, piacere! Mi chiama Li. | （变位错了的）我叫李。 | “我叫”是 mi chiamo，动词用第一人称 -o 结尾。
- Sì, per piacere! Li. | 是，劳驾！李。 | piacere 是“幸会”，per piacere 是“劳驾、请”。只差一个词。
N Benvenut{o/a}! Di dove sei? | 欢迎！你是哪里人？
B Sono cinese, di Shanghai. | 我是中国人，上海来的。
N Che bello! Questa è la tua camera. C'è un letto, un armadio e una scrivania. | 真好！这是你的房间。有一张床、一个衣柜和一张书桌。
Q 房间里没有提到哪样东西？ | 电视 | 衣柜 | 书桌
F È molto bell[a]! C'è anche il bagno? | 真漂亮！也有卫生间吗？ | o, i | camera 是阴性单数，形容词跟着变成 bella。
N Sì, il bagno è a destra e la cucina è a sinistra. | 有，卫生间在右边，厨房在左边。
S Quanto costa al mese? | 每个月多少钱？
N Quattrocentocinquanta euro. E il caffè della domenica è gratis! | 四百五十欧元。星期天的咖啡免费！
C
+ Perfetto, la prendo! | 太好了，我租了！
- Perfetto, la perdo! | 太好了，我弄丢了！ | prendere 是“拿、要”，perdere 是“丢失、输”。房间还没住就丢了。
- Perfetto, sono la camera! | 太好了，我就是房间！ | 想说“我要这间”用 la prendo，la 代替 la camera。
G 形容词的性数配合 | 形容词跟着名词变：un letto comodo, una camera comoda, due letti comodi, due camere comode。以 -e 结尾的（grande）只分单复数：grande / grandi。
== medio
N Prego, entra, entra! Scusa il disordine: stavo pulendo la stanza. | 请进请进！不好意思有点乱：我刚才正在打扫房间。
C
+ Si figuri! Anzi, è più luminosa di come me l'aspettavo. | 没关系！反而比我想的还要亮堂。
- Si figuri! Anzi, è più luminosa che me l'aspettavo. | （比较级错了的）比我想的还亮堂。 | 和一个句子比较时用 di come 或 di quanto：più luminosa di come me l'aspettavo。
- Figurati Lei! È luminosa come il disordine. | 您别客气你！亮得像这堆杂物。 | figurati 对 tu 用，si figuri 对 Lei 用，不能混在一起。
N La finestra dà sulla piazza. Prima ci dormiva mio figlio, ma si è trasferito a Torino. | 窗户朝着广场。以前我儿子住这儿，不过他搬去都灵了。
Q 这间房以前谁住？ | 卡拉的儿子 | 卡拉的丈夫 | 一个都灵学生
B Le spese sono comprese nell'affitto? | 房租包含杂费吗？
N L'acqua e il riscaldamento sì, la luce no. La dividiamo per tre. | 水和暖气包括，电费不含。我们三个人平摊。
F Va bene. Ci [sono] delle regole da rispettare? | 好的。有什么规矩要遵守吗？ | è, hanno | “有”+ 复数名词用 ci sono：ci sono delle regole。
N Solo due: niente feste dopo mezzanotte e niente ketchup sulla pasta. | 只有两条：午夜后不许开派对，意面上不许放番茄酱。
C
+ Sulla seconda sono completamente d'accordo! | 第二条我完全同意！
- Sulla seconda sono completamente accordo! | （漏了 d' 的）第二条我完全同意！ | 固定搭配是 essere d'accordo。
- Sulla seconda ho mangiato d'accordo! | 第二条我吃得很同意！ | 表示同意是 essere d'accordo，不是 mangiare。
N:perfetto Allora andremo d'accordo! Quando vorresti trasferirti? | 那咱们肯定处得来！你想什么时候搬进来？
S Se per Lei va bene, anche domani. | 如果您方便的话，明天就行。
N Domani è perfetto. Ti preparo una carbonara di benvenuto! | 明天正好。我给你做一份欢迎培根蛋面！
G 过去进行时 stavo + gerundio | 说“当时正在做”：stavo pulendo, stavi dormendo。-are 变 -ando，-ere/-ire 变 -endo。它和 imperfetto 很接近，但更强调那一刻。
== avanzato
N Prima di firmare il contratto vorrei essere sincera: l'ascensore è rotto da marzo e, conoscendo l'amministratore, lo resterà. | 签合同之前我想坦白：电梯从三月就坏了，以我对物业的了解，它还会一直坏下去。
C
+ Apprezzo la franchezza. Vorrà dire che risparmierò sulla palestra. | 感谢您的坦率。那我就当省下健身房的钱了。
- Apprezzo la franchigia. Vorrà dire che risparmierò sulla palestra. | 感谢您的免赔额。…… | franchezza 是“坦率”，franchigia 是保险里的“免赔额”。长得像，差得远。
- Apprezzo la franchezza. Vorrebbe dire che ho risparmiato la palestra. | （时态混乱的）……意味着我放过了健身房。 | 这里要用将来时表示推断的结果：vorrà dire che... risparmierò。
N Mi piaci già! Il deposito è di due mensilità, che ti verranno restituite alla fine, a meno che tu non faccia danni. | 我已经喜欢上你了！押金两个月，到期退还，除非你弄坏东西。
Q Quando non viene restituito il deposito? | Se l'inquilino fa dei danni | Se l'inquilino resta più di un anno | Se l'ascensore resta rotto
B Il contratto è registrato regolarmente, immagino? | 合同是正规登记的吧，我想？
N:chevuoi Per chi mi hai presa? Certo che lo è! Mia madre affittava stanze già negli anni Sessanta, tutto alla luce del sole. | 你把我当什么人了？当然！我妈六十年代就开始出租房间，全都光明正大。
C
+ Non volevo offenderla. Me l'hanno consigliato, visto quello che si sente in giro. | 我没有冒犯的意思。别人建议我问问，毕竟外面什么事都有。
- Non volevo offenderla. Me l'hanno consigliato, visto quello si sente in giro. | （漏了 che 的）没有冒犯的意思…… | 关系代词 che 不能省：quello che si sente in giro。
- Non volevo difenderla. Gliel'ho consigliato io. | 我没想替您辩护。是我建议您的。 | offendere 是“冒犯”，difendere 是“保护、辩护”。
N Hai fatto bene a chiedere. Ah, se trovassi qualcosa di vecchio nei cassetti, non buttarlo via. | 你问得对。对了，抽屉里要是翻出什么旧东西，别扔。
F Stia tranquilla: qualunque cosa [trovi], gliela porterò subito. | 您放心：不管找到什么，我都会马上拿给您。 | trovo, trovare | qualunque cosa（无论什么）后面用虚拟式：qualunque cosa trovi。
N Bravo ragazzo... o brava ragazza! Insomma, hai capito. Le chiavi sono tue. | 好小伙……或者好姑娘！总之，你懂的。钥匙归你了。
S Non so come ringraziarla. Mi sento già a casa. | 真不知该怎么谢您。我已经觉得像在家里一样了。
N E allora smettila di darmi del Lei! | 那就别再跟我用“您”啦！
G a meno che (non) | “除非”，后面用虚拟式，常带一个不表否定的 non：Vengo, a meno che non piova.（我会来，除非下雨。）类似的还有 finché non。
`},
},
story:`
N Aspetta. Nel cassetto della tua stanza c'era questa. | 等等。你房间的抽屉里有这个。
N È una cartolina del 1967. L'ha scritta un certo Nino, un accordatore di pianoforti che affittava la stanza da mia madre. | 一张 1967 年的明信片，一个叫尼诺的人写的。他是钢琴调音师，当年向我母亲租过这间房。
N È per una ragazza, Lucia. Ma guarda: niente francobollo. Non l'ha mai spedita. | 写给一个叫露琪亚的姑娘。可你看：没有邮票。他从来没寄出去。
`,
postcard:{date:'Roma, 3 aprile 1967', text:`
Cara Lucia, | 亲爱的露琪亚：
sono arrivato a Roma ieri sera, con una valigia e sei diapason. | 我昨晚到了罗马，带着一只箱子和六把音叉。
La mia stanza è piccola, ma dalla finestra si vede tutta la piazza. | 我的房间很小，但从窗口能看到整个广场。
Ogni mattina la fontana suona un la perfetto. | 每天早晨，喷泉都会奏出一个完美的 la 音。
Volevo dirtelo alla stazione, ma il treno è partito prima del mio coraggio. | 我本想在车站就告诉你，可火车开得比我的勇气还快。
Ti scrivo da Firenze. | 到了佛罗伦萨再给你写信。
Nino | 尼诺
`},
game:{kind:'assemble', station:'bar', title:'Dietro il bancone', zh:'吧台后面：听点单，端出早餐', items:{
 caffe:'il caffè|浓缩咖啡', cappuccino:'il cappuccino|卡布奇诺', cornetto:'il cornetto|牛角包', spremuta:'la spremuta|鲜榨橙汁', acqua:"l'acqua|水", panino:'il panino|帕尼尼', te:'il tè|茶', zucchero:'lo zucchero|糖'},
orders:`
== base
Un caffè e un cornetto, per favore. | 请给我一杯咖啡和一个牛角包。 | caffe cornetto
Vorrei una spremuta e un panino. | 我想要一杯橙汁和一个帕尼尼。 | spremuta panino
Due cappuccini e un cornetto, grazie. | 两杯卡布奇诺和一个牛角包，谢谢。 | cappuccino cappuccino cornetto
Un tè con lo zucchero, per favore. | 请给我一杯加糖的茶。 | te zucchero
== medio
Per me un caffè, e per mia moglie una spremuta e un cornetto. | 我要一杯咖啡，我太太要一杯橙汁和一个牛角包。 | caffe spremuta cornetto
Prendo un panino e un bicchiere d'acqua. Il caffè lo prendo dopo. | 我要一个帕尼尼和一杯水。咖啡等会儿再要。 | panino acqua
Volevo un cappuccino, anzi no, un tè. E due cornetti. | 我想要卡布奇诺，哦不，还是茶吧。再来两个牛角包。 | te cornetto cornetto
Due caffè, di cui uno con lo zucchero. | 两杯咖啡，其中一杯加糖。 | caffe caffe zucchero
== avanzato
Mi faccia il solito, un cappuccino, ma stavolta niente cornetto: sono a dieta. Un bicchiere d'acqua, piuttosto. | 照旧，一杯卡布奇诺，不过这次不要牛角包，我在减肥。还是来杯水吧。 | cappuccino acqua
Il mio amico voleva un panino, ma ha cambiato idea: basta una spremuta. Per me un caffè, e il cornetto non lo nomini neanche! | 我朋友本来要帕尼尼，又改主意了：一杯橙汁就行。我要咖啡，牛角包提都别提！ | spremuta caffe
Se non fosse mattina prenderei un tè. Facciamo un caffè, un cornetto e un altro cornetto per il viaggio. | 要不是早上，我就喝茶了。来杯咖啡、一个牛角包，再来一个路上吃。 | caffe cornetto cornetto
Dunque: tre caffè... no, aspetti, Marta non lo beve. Per lei un tè senza zucchero. | 这样：三杯咖啡……不，等等，玛尔塔不喝。给她一杯不加糖的茶。 | caffe caffe te
`},
};
