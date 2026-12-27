export default {
id:'toscana', name:'Toscana', zh:'托斯卡纳', tag:'Girasoli, vino e la settima cartolina', tagZh:'向日葵、葡萄酒和第七张明信片',
words:`
cipresso | il cipresso | 柏树 | I cipressi accompagnano la strada. | 柏树一路陪伴着小路。
girasole | il girasole | 向日葵 | Il girasole segue il sole. | 向日葵追随太阳。
vigna | la vigna | 葡萄园 | In autunno la vigna diventa rossa. | 秋天葡萄园变成红色。
collina | la collina | 山丘 | La casa è in cima alla collina. | 房子在山丘顶上。
casale | il casale | 农舍 | Il casale ha i muri di pietra. | 农舍的墙是石头砌的。
botte | la botte | 酒桶 | Il vino riposa nella botte. | 葡萄酒在桶里静静休息。
ulivo | l'ulivo | 橄榄树 | Questo ulivo ha trecento anni. | 这棵橄榄树三百岁了。
tavola | la tavola | 餐桌 | A tavola non si invecchia. | 餐桌旁，人不会老。
pianoforte | il pianoforte | 钢琴 | Il pianoforte è un po' scordato. | 钢琴有点走调了。
balla | la balla di fieno | 干草捆 | Le balle di fieno sembrano ruote. | 干草捆像一个个轮子。
gallina | la gallina | 母鸡 | La gallina attraversa la strada. | 母鸡过马路。
trattore | il trattore | 拖拉机 | Il trattore è vecchio ma forte. | 拖拉机老了，但很有劲。
`,
npcs:{
 dario:{name:'Dario', role:'Vignaiolo', zh:'酿酒师', d:'to_vino'},
 rosa:{name:'Rosa', role:'Cuoca', zh:'厨娘', d:'to_cucina'},
 lucia:{name:'Lucia', role:'La donna delle cartoline', zh:'明信片上的女人', d:'to_lucia', story:true},
},
dialogs:{
to_vino:{title:'In vino veritas', zh:'酒后吐真言', text:`
== base
N Benvenut{o/a} in cantina! Ti piace il vino? | 欢迎来酒窖！你喜欢葡萄酒吗？
C
+ Sì, ma non lo conosco bene. | 喜欢，但我不太懂。
- Sì, ma non lo so bene. | （动词错了的）喜欢，但我不太懂。 | “熟悉某物、某人”用 conoscere；sapere 是“知道（事实）、会（做）”。
- Sì, ma il vino non mi conosce. | 喜欢，但葡萄酒不认识我。 | 诗意十足，不过主语和宾语反了。
N Allora comincia da questo. È rosso, giovane e simpatico! | 那从这个开始。红的，年轻又讨喜！
B Che profumo! Sento la ciliegia. | 真香！我闻到了樱桃味。
N Bravissim{o/a}! La nostra uva si chiama Sangiovese. | 太棒了！我们的葡萄叫桑娇维塞。
F Quando si raccoglie [l']uva? | 葡萄什么时候采收？ | la, il | uva 是阴性，元音开头，冠词缩成 l'。
N A settembre. Lavoriamo tutti insieme: la famiglia, gli amici e i vicini. | 九月。大家一起干活：家人、朋友和邻居。
Q 葡萄什么时候采收？ | 9 月 | 7 月 | 11 月
S Posso comprare due bottiglie? | 我可以买两瓶吗？
N Certo! Una per te e una per chi? | 当然！一瓶给你，另一瓶给谁？
C
+ Una per me e una per i miei amici. | 一瓶给我，一瓶给我的朋友们。
- Una per io e una per i miei amici. | （代词错了的）…… | 介词后面用重读代词：per me, per te, con lui。
- Due per me. Oggi è lunedì. | 两瓶都给我。今天是星期一。 | 可以理解，但是问题里说了“另一瓶给谁”。
G 介词 + 代词 | 介词后用重读形式：me, te, lui, lei, noi, voi, loro。con te 和你，per me 给我、依我看，senza di lui 没有他，da noi 在我们家。
== medio
N Prima regola: si guarda, si annusa, e solo dopo si beve. La vita è uguale. | 第一条规矩：先看，再闻，最后才喝。人生也一样。
C
+ Allora finora ho sempre bevuto troppo in fretta. | 那我到现在为止一直喝得太急了。
- Allora finora ho sempre bevuta troppo in fretta. | （分词错了的）…… | 用 avere 作助动词、前面没有宾语代词时，分词不变：ho bevuto。
- Allora finora ho sempre bevuto troppa fretta. | 我一直喝了太多匆忙。 | “匆忙地”是 in fretta。
N Capita! Questo ha riposato due anni in botte. Che cosa ci senti? | 常有的事！这瓶在橡木桶里睡了两年。你尝出什么？
B Mi sembra di sentire vaniglia e tabacco. | 我好像尝到了香草和烟草。
N Hai un bel naso! È merito del legno. Purtroppo quest'anno la grandine ci ha portato via metà del raccolto. | 你鼻子真灵！那是木桶的功劳。可惜今年的冰雹毁了我们一半的收成。
Q 今年的葡萄怎么了？ | 冰雹毁了一半 | 大丰收 | 被野猪吃光了
F Mi dispiace! E come [ce la] fate ad andare avanti? | 真遗憾！你们是怎么撑下去的？ | ce lo, ci la | farcela（做得到、撑得住）里的 la 永远不变：ce la faccio, ce la fate。
N Si va avanti e basta. Mio nonno piantò questa vigna dopo la guerra, quando non c'era rimasto niente. | 就这么往前走呗。我爷爷战后种下这片葡萄园，那时候什么都没剩下。
C
+ Quindi in questo bicchiere c'è anche un po' di lui. | 所以这杯酒里也有他的一部分。
- Quindi in questo bicchiere c'è anche un po' di lui dentro il nonno. | （重复啰嗦的）…… | un po' di lui 已经说清楚了，后面不用再重复。
- Quindi tuo nonno è nel bicchiere? Aiuto! | 所以你爷爷在杯子里？救命！ | 感人的瞬间需要一点铺垫：c'è un po' di lui（有他的一部分）。
N È la cosa più bella che si possa dire a un vignaiolo. | 这是能对酿酒人说的最美的话。
S Brindiamo a lui, allora! | 那我们敬他一杯！
N:perfetto A lui, e alla prossima vendemmia! | 敬他，也敬下一次收获！
G farcela | “办得到、撑得住”：Ce la fai? 你行吗？Non ce la faccio più! 我受不了了！Ce l'abbiamo fatta! 我们做到了！la 固定用阴性，分词也是 fatta。
== avanzato
N Diffida di chi ti parla di sentori di sella bagnata e grafite. Il vino, prima di tutto, deve far venire voglia del secondo bicchiere. | 别信那些跟你大谈湿马鞍和石墨气息的人。葡萄酒嘛，首先得让人想喝第二杯。
C
+ E io che mi ero preparat{o/a} un discorso sul bouquet! | 亏我还准备了一套关于酒香的演讲呢！
- E io che mi preparassi un discorso sul bouquet! | （语气错了的）…… | “亏我还……”是 e io che + 直陈式：e io che mi ero preparato。
- E io che mi ero preparat{o/a} una sella bagnata! | 亏我还准备了一个湿马鞍！ | 这句语法全对，还很好笑。不过 discorso 才接得上话。
N Tienilo per i ristoranti stellati! Qui la terra parla da sé: argilla, galestro, e una sete che non ti dico. | 留着去星级餐厅说吧！这里土地自己会说话：黏土、页岩，还有说不出的干旱。
Q Che cosa consiglia Dario di tenere per i ristoranti? | Il discorso sul bouquet | Il vino migliore | La sella del cavallo
B Il clima vi sta mettendo in difficoltà? | 气候让你们很为难吗？
N Altroché. Vendemmiamo tre settimane prima rispetto a quando ero bambino. C'è chi pianta viti in Inghilterra, ti rendi conto? | 可不是。我们采收比我小时候早了三个星期。有人都在英国种葡萄了，你敢信？
F Di questo passo, il Chianti lo [berremo] con il fish and chips. | 照这样下去，我们要用炸鱼薯条配基安蒂了。 | berremmo, bevremo | bere 的将来时词干是 berr-：berrò, berremo。注意 berremmo（两个 m）是条件式。
N:chevuoi Non dirlo neanche per scherzo! Mio nonno si rivolta nella tomba, e quello quando si rivolta fa danni. | 开玩笑也别这么说！我爷爷会气得在坟里翻身，他老人家一翻身可是要出事的。
C
+ Forse, invece, sarebbe fiero di vedervi resistere. | 说不定他反而会为你们的坚持感到骄傲。
- Forse, invece, sarebbe fiero che vedervi resistere. | （从句错了的）…… | fiero di + 原形；fiero che + 变位的虚拟式。
- Forse, invece, sarebbe una fiera di vedervi resistere. | 说不定他是看你们坚持的集市。 | fiero 是“骄傲的”，fiera 作名词是“集市、展会”。
N Può darsi. Ogni volta che stappo una bottiglia della sua annata, ho l'impressione che voglia dire la sua. | 也许吧。每次打开他那个年份的酒，我都觉得他还想发表意见。
S E allora lasciamolo parlare: versa pure! | 那就让他说话吧：倒酒！
N Salute! Al nonno, che non ha mai avuto torto... secondo lui. | 干杯！敬爷爷，他从来没错过……据他自己说。
G e io che... | 表达“亏我还、没想到”的惊讶：E io che pensavo di conoscerti!（亏我还以为了解你！）用未完成过去时或愈过去时，说的是被现实推翻的想法。
`},
to_cucina:{title:'Le mani in pasta', zh:'动手揉面', text:`
== base
N Ciao! Vuoi cucinare con me? Oggi facciamo le tagliatelle! | 你好！想跟我一起做饭吗？今天做宽面条！
C
+ Sì! Che cosa devo fare? | 想！我要做什么？
- Sì! Che cosa devo faccio? | （动词形式错了的）我要做什么？ | devo 后面接动词原形：devo fare。
- Sì! Che cosa devo mangiare? | 想！我要吃什么？ | 还没开始做呢！fare 是“做”。
N Prendi la farina e tre uova. | 拿面粉和三个鸡蛋。
Q 需要几个鸡蛋？ | 3 个 | 2 个 | 6 个
B Dove sono le uova? | 鸡蛋在哪儿？
N Sono nel frigo, in alto. Adesso impasta con le mani! | 在冰箱里，上层。现在用手揉面！
F Quanto sale [metto]? | 我放多少盐？ | metti, mette | 说自己用第一人称：metto。
N Un pizzico! Ora aspettiamo mezz'ora. | 一小撮！现在等半个小时。
S Ho le mani piene di farina! | 我满手都是面粉！
N:buono Sei brav{o/a}! L'acqua bolle. Butta la pasta! | 你真棒！水开了，下面！
C
+ Fatto! Quanti minuti deve cuocere? | 下好了！要煮几分钟？
- Fatto! Quanti minuti deve correre? | 好了！它要跑几分钟？ | cuocere 是“煮”，correre 是“跑”。
- Fatto! L'ho buttata nel bidone. | 好了！我扔进垃圾桶了。 | buttare la pasta 是“下面条”，不是把面扔掉！
G uovo 的复数 | un uovo（阳性单数）→ due uova（阴性复数！）。这类“变性”名词还有：il dito → le dita（手指），il braccio → le braccia（手臂），il ginocchio → le ginocchia（膝盖）。
== medio
N Lavati le mani e mettiti il grembiule. Oggi si fa sul serio: i ravioli! | 洗手，系上围裙。今天来真的：做意式饺子！
C
+ Agli ordini! Da dove si comincia? | 遵命！从哪儿开始？
- Agli ordini! Da dove si cominciano? | （单复数错了的）从哪儿开始？ | 没有复数主语，无人称句用单数：si comincia。
- Agli ordini! Da dove si finisce? | 遵命！从哪儿结束？ | cominciare 是“开始”，finire 是“结束”。心急吃不了热饺子。
N Dal ripieno: mescola la ricotta con gli spinaci. Non dimenticare la noce moscata! | 从馅料开始：把里科塔奶酪和菠菜拌匀。别忘了肉豆蔻！
F Va bene. Devo strizzar[li] prima, gli spinaci? | 好。菠菜要先挤干吗？ | lo, le | spinaci 是阳性复数，代词用 li。
N Certo, altrimenti i ravioli si aprono in pentola. Poi stendi la pasta sottile sottile. | 当然，不然饺子下锅会散。然后把面皮擀得薄薄的。
Q 菠菜不挤干会怎样？ | 饺子会在锅里散开 | 味道会发苦 | 面皮会变绿
B Così va bene o è ancora troppo spessa? | 这样行吗，还是太厚了？
N Devi poterci leggere il giornale attraverso! | 要薄到能透过它看报纸！
C
+ In Cina facciamo una cosa simile: i jiaozi! | 我们在中国也做类似的东西：饺子！
- In Cina facciamo una cosa simile di i jiaozi! | （介词错了的）…… | “类似于”是 simile a：una cosa simile ai ravioli。单说 una cosa simile 就够了。
- In Cina leggiamo sempre i jiaozi! | 在中国我们总是读饺子！ | 看报纸用 leggere，做饺子用 fare。
N Davvero? Allora domani insegni tu a me! | 真的？那明天你来教我！
S Affare fatto! Ma il ripieno lo scelgo io. | 一言为定！不过馅料得我来选。
N:perfetto Va bene, chef! | 好的，大厨！
G 命令式 + 代词 | 对 tu 的肯定命令：代词接在后面：lavati, mettiti, dimmi, mescolali。否定命令用 non + 原形：non dimenticare!
== avanzato
N Le ricette, quelle scritte, sono come le mappe: utili finché non ti perdi, e a perderti ci guadagni. | 写下来的菜谱就像地图：在你迷路之前有用，而迷路反而是种收获。
C
+ Quindi il «quanto basta» non è pigrizia, è filosofia! | 所以“适量”不是偷懒，而是哲学！
- Quindi il «quanto basta» non è pizza, è filosofia! | 所以“适量”不是披萨，是哲学！ | pigrizia 是“懒惰”。
- Quindi il «quanto basta» non sia pigrizia, sia filosofia! | （语气错了的）…… | 陈述自己的结论用直陈式：non è... è...
N È fiducia! Io ti dico «quanto basta» perché mi fido della tua mano. Se te lo pesassi al grammo, ti starei trattando da macchina. | 是信任！我说“适量”，是因为相信你的手。要是给你精确到克，那就是把你当机器。
Q Perché Rosa dice «quanto basta»? | Perché si fida di chi cucina | Perché non ricorda le dosi | Perché ha rotto la bilancia
B E se la mano sbaglia? | 那手要是出错了呢？
N Si dice che il castagnaccio, la ribollita e mezza cucina toscana siano nati da un errore o dalla fame. | 据说栗子糕、回锅菜汤和半个托斯卡纳菜系，都诞生于失误或者饥饿。
F Benché la fame non [sia] più quella di una volta, mi pare. | 尽管如今的饥饿已经不是当年那种了，我想。 | è, fosse stata | benché（尽管）后面必用虚拟式：sia。
N Hai ragione: oggi abbiamo fame di tempo. La gente mi chiede piatti «veloci»; io rispondo che di veloce ho solo il conto. | 你说得对：今天我们饿的是时间。人家问我要“快手菜”，我说我这儿快的只有账单。
C
+ Mi piacerebbe che anche a casa mia si cucinasse ancora così. | 真希望在我家也还能这样做饭。
- Mi piacerebbe che anche a casa mia si cucini ancora così. | （时态不配的）…… | 主句是条件式（mi piacerebbe），从句用虚拟式未完成过去时：si cucinasse。
- Mi piacerebbe che anche la mia casa fosse cucinata così. | 真希望我的房子也被这样烹饪。 | a casa mia 是“在我家”。房子还是别下锅了。
N Comincia tu. Una pentola, una persona a cui vuoi bene, e il telefono in un'altra stanza. | 从你开始。一口锅，一个你爱的人，再把手机放到另一个房间。
S Quanto basta, insomma. | 总之，适量就好。
N:perfetto Ecco. Adesso puoi buttare via la ricetta. | 对了。现在你可以把菜谱扔掉了。
G q.b. = quanto basta | 意大利菜谱里到处都是的 q.b.，意思是“适量”。benché / sebbene / nonostante + 虚拟式 = 尽管；anche se + 直陈式意思相同，更口语。
`},
to_lucia:{title:'La collina dei girasoli', zh:'向日葵山丘', text:`
== base
N Buonasera. Cerchi qualcuno? | 傍晚好。你在找人吗？
C
+ Sì, cerco una signora. Si chiama Lucia. | 是的，我找一位女士。她叫露琪亚。
- Sì, cerco una signora. Mi chiamo Lucia. | 是的，我找一位女士。我叫露琪亚。 | “她叫”是 si chiama；mi chiamo 是“我叫”。
- Sì, cerco una lucertola. Si chiama Lucia. | 是的，我找一只蜥蜴。她叫露琪亚。 | signora 是“女士”，lucertola 是“蜥蜴”。
N Sono io. Ci conosciamo? | 我就是。我们认识吗？
B No, ma ho qualcosa per Lei. | 不认识，但我有东西要给您。
N Per me? Che cos'è? | 给我的？是什么？
F Sono sei cartoline. Le ha scritt[e] Nino. | 是六张明信片。尼诺写的。 | o, a | 前面有代词 le（阴性复数）时，过去分词要一致：le ha scritte。
N Nino... Era mio marito. È morto tre anni fa. | 尼诺……他是我丈夫。三年前去世了。
Q Nino 是 Lucia 的什么人？ | 丈夫 | 哥哥 | 邻居
S Mi dispiace molto, signora. | 我很遗憾，夫人。
N Grazie. Lui diceva sempre: «Ti ho scritto, sai?» E io non ci credevo! | 谢谢。他总是说：“我给你写过信，你知道吗？”我还不信呢！
C
+ Era vero. Le ha scritto da tutta l'Italia. | 是真的。他从意大利各地给您写信。
- Era vero. Le ha scritto da tutta l'insalata. | 是真的。他从整盘沙拉里给您写信。 | Italia 和 insalata……现在可不是饿的时候。
- È vero. Lei ha scritto da tutta l'Italia. | （意思变了的）是您从各地写的信。 | le ha scritto 是“他给您/她写了”；Lei ha scritto 是“您写了”。
N Vieni, siediti qui con me. Leggiamo insieme. | 来，坐到我身边。我们一起读。
G 直接代词 + 过去分词 | lo, la, li, le 放在 avere 前面时，分词要变化：L'ho visto / vista. Li ho comprati. Le ha scritte. 间接代词（gli, le）不影响分词：Le ho scritto（我给她写了信）。
== medio
N Ti sei pers{o/a}? Di qui non passa mai nessuno, a parte le galline. | 你迷路了吗？这儿从来没人经过，除了母鸡。
C
+ No, credo di essere arrivat{o/a} proprio dove dovevo. | 没有，我想我正好到了该来的地方。
- No, credo che essere arrivat{o/a} proprio dove dovevo. | （从句错了的）…… | 主语相同用 credere di + 原形：credo di essere arrivato。
- No, sono una gallina anch'io. | 没有，我也是一只母鸡。 | 欢迎。不过这位老太太等的不是母鸡。
N Che modo strano di parlare. Mi ricordi una persona. | 你说话真特别。你让我想起一个人。
B Forse un accordatore di pianoforti? | 也许是一位钢琴调音师？
N ...Come fai a saperlo? Mio marito Nino se n'è andato tre anni fa, d'estate, con i girasoli già alti. | ……你怎么知道的？我丈夫尼诺三年前走了，在夏天，向日葵已经长得很高。
Q Nino 是什么时候去世的？ | 三年前的夏天 | 三个月前 | 1967 年夏天
F Signora, prima di arrivare qui, Nino Le [aveva scritto] sei cartoline. | 夫人，在来到这里之前，尼诺给您写过六张明信片。 | scrive, scriveva | 过去之前更早完成的事，用愈过去时 trapassato prossimo：aveva scritto。
N Quel testone! Per tutta la vita mi ha ripetuto: «Ti ho scritto, sai?» E io ridevo. | 那个死脑筋！他念叨了一辈子：“我给你写过信，你知道吗？”我就笑他。
C
+ Non le ha mai spedite perché aveva paura della risposta. | 他一直没寄，因为害怕您的回答。
- Non le ha mai spedite perché aveva pausa della risposta. | …… | “害怕”是 avere paura di；pausa 是“暂停、休息”。
- Non le ha mai spedito perché aveva paura della risposta. | （分词没配合的）…… | 代词 le（阴性复数）在前，分词要用 spedite。
N La risposta! Ma se lo aspettavo ogni sera, seduta proprio su questo muretto! | 回答！可我每天傍晚都坐在这堵矮墙上等他啊！
S Alla fine, però, è arrivato. | 但最后，他还是来了。
N Con due mesi di ritardo e le scarpe bucate. E adesso, dammi quelle cartoline. | 晚了两个月，鞋子还破了洞。好了，把那些明信片给我吧。
G trapassato prossimo | “过去的过去”：avevo / ero + 过去分词。Quando sono arrivato, il treno era già partito.（我到的时候，火车已经开走了。）
== avanzato
N Se sei venut{o/a} per il pianoforte, ti avverto: è scordato da quando non c'è più chi lo sapeva ascoltare. | 你要是为钢琴来的，我先告诉你：自从那个懂得倾听它的人不在了，它就一直走着调。
C
+ Non è per il pianoforte che sono venut{o/a}, ma per chi lo accordava. | 我不是为钢琴来的，而是为给它调音的那个人。
- Non è per il pianoforte che sono venut{o/a}, ma per chi lo ricordava. | ……而是为记得它的人。 | accordare 是“调音”，ricordare 是“记得”。词根都是 cor（心），但这里说的是调音师。
- Non è il pianoforte che è venut{o/a}, sono io. | 来的不是钢琴，是我。 | 语法没错，只是老太太看得出来您不是钢琴。
N Nino? Sono tre anni che nessuno pronuncia quel nome quassù. Chi ti manda? | 尼诺？这山上已经三年没人说起这个名字了。谁派你来的？
B In un certo senso, mi manda lui. | 从某种意义上说，是他派我来的。
N Bada che non sono una donna a cui si racconta una favola. Che cosa vuoi dire? | 你可当心，我不是那种随便听人讲童话的女人。你这话什么意思？
F Che nell'estate del '67 Le scrisse sei cartoline, senza che mai [trovasse] il coraggio di spedirgliele. | 我是说，67 年夏天他给您写了六张明信片，却始终没有勇气寄给您。 | trovava, trovò | senza che 后面用虚拟式：senza che trovasse。
N Dio mio. Cinquant'anni e più a dirmi «ti ho scritto, sai?», e io a prenderlo in giro: «Sì, col pensiero!» | 我的天。五十多年来，他总跟我说“我给你写过信，你知道吗？”，我就取笑他：“是啊，用脑电波写的！”
Q Come reagiva Lucia quando Nino diceva di averle scritto? | Lo prendeva in giro | Si arrabbiava | Gli chiedeva le lettere
C
+ Forse gli bastava che Lei ridesse. Il resto l'aveva affidato agli altri. | 也许只要您笑，他就满足了。其余的，他托付给了别人。
- Forse gli bastava che Lei rida. Il resto l'aveva affidato agli altri. | （时态不配的）…… | 主句是过去时 bastava，从句用虚拟式未完成过去时：ridesse。
- Forse gli bastava che Lei ridesse. Il resto l'aveva affittato agli altri. | ……其余的，他租给了别人。 | affidare 是“托付”，affittare 是“出租”。
N Una barista, un pellaio, una nonna, un pescatore... Mezza Italia sapeva, e io no. | 一个咖啡师、一个皮匠、一位奶奶、一个渔夫……半个意大利都知道，就我不知道。
S Hanno custodito le Sue parole per tutto questo tempo. | 他们把他的话守护了这么多年。
N Siediti, che le gambe mi tremano. E leggimele tu, ad alta voce: voglio sentire se in bocca a te suonano ancora. | 坐下吧，我腿都在抖。你来读给我听，大声读：我想听听，这些话从你嘴里说出来，还响不响。
G senza che + congiuntivo | “没有……就……”，主语不同时：È uscito senza che nessuno lo vedesse. 主语相同时更常用 senza + 原形：È uscito senza salutare.
`},
},
story:`
N Sei cartoline. E la settima? «Te la dico di persona», ha scritto. | 六张明信片。那第七张呢？他写的是“当面说给你听”。
N Lo sai che cosa mi ha detto, quando è arrivato quassù, tutto sudato? Niente. Ha accordato il pianoforte. E poi mi ha chiesto da mangiare. | 你知道他满头大汗爬上来以后，对我说了什么吗？什么也没说。他给钢琴调了音，然后问我有没有吃的。
N La settima cartolina non l'ha mai scritta nessuno. Scriviamola noi, adesso. Tu mi presti le parole, io ti presto il cuore. | 第七张明信片从来没有人写过。现在我们来写吧。你把词句借给我，我把心借给你。
`,
postcard:{date:'Dalla collina, oggi', text:`
Caro Nino, | 亲爱的尼诺：
le tue parole ci hanno messo una vita ad arrivare. | 你的话走了整整一生才到。
Hanno viaggiato in un cassetto, in una bottega, dentro una maschera. | 它们藏在抽屉里、作坊里、一张面具里，一路旅行。
Qualcuno che non conoscevi ha imparato la nostra lingua per portarmele. | 一个你不认识的人，学会了我们的语言，把它们带给了我。
La risposta è sempre stata sì. | 我的回答，从来都是“愿意”。
Il pianoforte è scordato, ma i girasoli guardano ancora verso casa. | 钢琴走调了，可向日葵依然望着家的方向。
Ti aspetto dove le strade sono di musica. | 我在街道都是音乐的地方等你。
Lucia | 露琪亚
`},
game:{kind:'postcard', title:'La settima cartolina', zh:'和露琪亚一起写下第七张明信片'},
};
