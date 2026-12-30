'use strict'
// City centres are explicit landmarks, independent of the lodging and the map viewport.
const centres={
 paris:['圣母院前的零公里点',48.8534,2.3488],brussels:['大广场',50.84672,4.35247],pisa:['中桥',43.7159,10.4016],
 florence:['领主广场',43.7696,11.2558],rome:['威尼斯广场',41.8955,12.4825],milan:['大教堂广场',45.4642,9.1897],amsterdam:['水坝广场',52.37305,4.8924]
}
const extraSights=[
 ['parc','paris','王子公园球场','Parc des Princes · PSG',48.84139,2.25306,'从地铁 9 号线 Porte de Saint-Cloud 出站，跟着红蓝色围墙走。想看更衣室和球员通道就选球场参观，想听全场合唱则要单独找主场比赛。'],
 ['tinmur','brussels','丁丁历险记壁画','Les Aventures de Tintin · Rue de l’Étuve 37',50.845346,4.350261,'从大广场往撒尿小童走，抬头找一段黄底的消防梯。丁丁、白雪和阿道克船长正在沿梯而下。试试把真实的屋檐和画里的楼梯一起拍进去。'],
 ['sansiro','milan','圣西罗球场 · 梅阿查','San Siro · Stadio Giuseppe Meazza',45.47806,9.12389,'AC 米兰和国际米兰共用这一座球场。坐 M5 到 San Siro Stadio，先绕到螺旋塔楼下，再决定要不要进去看两队的球衣、通道和看台。'],
 ['tinbe','brussels','丁丁官方专卖店','La Boutique Tintin · Rue de la Colline 13',50.84679,4.35368,'从大广场东侧拐进上坡的小街，先看橱窗里的漫画场景。给朋友找明信片，给自己留一枚红白格登月火箭。'],
 ['roland','paris','罗兰·加洛斯网球场','Stade Roland-Garros',48.84722,2.24639,'从王子公园球场向北走，给足球和网球各留一张照片。想了解红土场的幕后故事，可以另留约 90 分钟参加导览。'],
 ['canal','paris','圣马丁运河铁桥','Canal Saint-Martin · Passerelle des Douanes',48.87062,2.36547,'从 République 步行到运河，沿 Quai de Valmy 往北找拱桥和船闸。买一块面包，挑一处能看见水面倒影的桥头慢慢吃。'],
 ['herge','brussels','埃尔热博物馆','Musée Hergé · Louvain-la-Neuve',50.6712,4.6130,'想知道丁丁如何从草稿变成整页漫画，可以专程来这里。馆舍在新鲁汶大学城，穿过架空步桥时，整栋建筑像一格立体漫画。'],
 ['comics','brussels','比利时漫画艺术中心','Musée de la Bande Dessinée · Rue des Sables 20',50.8511,4.36025,'先看霍塔设计的铁艺和采光天窗，再去展厅看看比利时漫画的不同画风。这里能接上布鲁塞尔的城市漫步路线。','wbrood'],
 ['fleab','brussels','马罗勒跳蚤市场','Place du Jeu de Balle',50.83729,4.34556,'去旧书箱里翻法语漫画、老明信片和球队徽章。逛完从 Rue Haute 或 Rue Blaes 一路看二手店，走回市中心。'],
 ['pisafoot','pisa','比萨竞技场','Arena Garibaldi · Pisa Sporting Club',43.72528,10.4000,'斜塔东北侧几条街就是比萨的足球场。赶火车前想多绕一小段，可以去找蓝黑色的主队标识，拍一张小城球场的外观。'],
 ['spina','pisa','荆棘圣母小教堂','Santa Maria della Spina',43.71528,10.39639,'沿阿尔诺河南岸走，看这座小得像模型的白色尖塔教堂。对岸更容易把河、教堂和成排的彩色房子放进同一张照片。'],
 ['cavalieri','pisa','骑士广场与高等师范学校','Piazza dei Cavalieri',43.71939,10.4000,'抬头找骑士宫外墙密密的刻纹。这里如今有大学生来往，从拱廊小巷穿到斜塔，比直接走大路更有意思。','wcavalieri'],
 ['calcio','florence','意大利足球博物馆','Museo del Calcio · Coverciano',43.77794,11.3031,'到意大利国家队训练基地旁看蓝衣军团的球衣、老照片与奖杯。喜欢世界杯历史的话，单独留半天会比抵达后匆忙往返更从容。'],
 ['rose','florence','玫瑰园观景坡','Giardino delle Rose',43.76306,11.26278,'去米开朗琪罗广场的路上拐进园子。冬天看雕塑和红瓦屋顶，试试把大教堂的穹顶框进雕塑的镂空里。'],
 ['signoria','florence','领主广场与露天雕塑廊','Piazza della Signoria · Loggia dei Lanzi',43.7696,11.2558,'从旧宫前绕向长廊，在拱门下看雕塑。这里的《大卫》是复制品，广场却正适合想象当年这座城市的公共生活。','wsignoria'],
 ['uffizi','florence','乌菲齐美术馆','Gallerie degli Uffizi',43.76783,11.25533,'把时间留给波提切利的几幅画，别漏了长廊尽头望向老桥的窗。闭馆时，沿两翼之间的庭院走向河边也很漂亮。','wuffizi'],
 ['olimp','rome','罗马奥林匹克球场','Stadio Olimpico · Foro Italico',41.93389,12.45472,'罗马和拉齐奥的主场。沿台伯河走到米尔维奥桥一带，再经体育建筑群靠近球场，想看更衣室可选场馆导览。'],
 ['keyhole','rome','阿文廷山钥匙孔','Buco della Serratura · Piazza dei Cavalieri di Malta',41.88293,12.4785,'从木门的钥匙孔望进去，树篱的尽头刚好框住圣彼得大教堂穹顶。先用眼睛看，比急着举起手机更容易对焦。'],
 ['orange','rome','橙园观景台','Giardino degli Aranci · Parco Savello',41.88441,12.48015,'从钥匙孔沿山脊走几分钟，穿过苦橙树，到尽头看台伯河和老城天际线。夕阳落下前的半小时尤其适合拍照。'],
 ['piramid','rome','罗马金字塔与城墙','Piramide Cestia',41.87639,12.4808,'坐地铁 B 线到 Piramide，出站就能看到白色金字塔嵌在城墙里。沿城墙往东走一段，再回 Testaccio 找午餐。'],
 ['acm','milan','AC 米兰之家博物馆','Casa Milan · Mondo Milan',45.4850,9.1431,'红黑球迷可以从 M5 Portello 步行过来，循着年代看奖杯、球星影像和队服变化。馆内和球场是两个不同地点。'],
 ['inter','milan','国际米兰球迷店','Inter Store San Babila · Galleria Passarella 2',45.46492,9.19651,'从大教堂沿 Corso Vittorio Emanuele II 往 San Babila 走，在市中心补一枚蓝黑钥匙扣。配图是国米经典球衣，款式以门店为准。'],
 ['navigli','milan','纳维利运河与洗衣巷','Naviglio Grande · Vicolo dei Lavandai',45.45175,9.17545,'傍晚坐 M2 到 Porta Genova，从老洗衣槽旁的小巷走向运河，等两岸的灯亮起来，再过桥拍倒影。'],
 ['arena','amsterdam','约翰·克鲁伊夫竞技场','Johan Cruijff ArenA · AFC Ajax',52.31417,4.94194,'在 Amsterdam Bijlmer ArenA 站下车，绕球场看阿贾克斯的红白色。转机这天可以在这里与老城二选一，别把两边都排满。'],
 ['ndsm','amsterdam','北岸旧船厂','NDSM-werf',52.40045,4.8935,'从中央车站背面的渡口坐船去北岸，看看巨型起重机、旧厂房和街头画。冬天风大，回程先看下一班船的时间。'],
 ['spui','amsterdam','斯普伊书店广场','Spui · Universiteit van Amsterdam',52.36879,4.88939,'沿运河转进大学附近的小广场，逛英文书店，找旧地图和插画册。还可以从广场绕向辛格运河，走回水坝广场。','wspui']
].map(([id,city,name,en,lat,lng,desc,pic=id])=>({id,city,name,en,p:[lat,lng],desc,pic,type:'place',extra:true}))
PLACES.push(...extraSights)
LIB.splice(0,0,...extraSights)
for(const r of extraSights)ITEM[r.id]=r

// Per venue: theme · ticket · opening · how to visit · caution · sources
const visitGuide={
 parc:['sport','经典参观 €25 起','按日放场次，参观预留 1–1.5 小时','PSG 官网选 Classic Tour、日期和人数。看比赛另买球票。','比赛日和布场会改变参观区域。有些场次起价 €28，请按选定日期核价。',['球场预约','https://stadiumtour.psg.fr/en/offres/classic-tour'],['交通与开放日','https://stadiumtour.psg.fr/en/practical-information/practical-information'],['PSG 球票','https://billetterie.psg.fr/fr/aide?question=sont-canaux-officiels-acheter-billets-un-match-parc-princes']],
 roland:['sport','成人 €19','仅按导览场次开放，约 90 分钟','官网选参观日期和讲解语言，按场次集合。','赛事和准备期间可能停开，场馆参观票不含法网比赛。',['网球场导览','https://www.rolandgarros.com/fr-fr/page/visite-du-stade-roland-garros-court-philippe-chatrier-infos-billets-tarifs']],
 canal:['street','免费','街道全天，建议白天','沿公共河岸步行，无需预约。','留意自行车道。桥面湿滑时沿河走，不用过桥。',['巴黎市运河指南','https://www.paris.fr/pages/tmp-canaux-7834']],
 montmartre:['classic','教堂免费','每天 06:30–22:30','直接排队安检，另登穹顶需购票。','弥撒时请保持安静。想省体力可从山脚乘缆车。',['教堂官网','https://www.sacre-coeur-montmartre.com/en/info-and-visits/practical-information/hours-and-directions/']],
 abbesses:['street','免费','广场全天，地铁按班次','看新艺术地铁入口不用进站。','车站很深，出站带行李优先找电梯。'],
 louvre:['classic','成人 €32','09:00–18:00，周三、五到 21:00，周二闭馆','在官网选入馆时段。优惠或免票也建议预约。','按非欧洲经济区公民且非常住者计。普通学生证不保证免票，提前选好展厅。',['票价与预约','https://www.louvre.fr/en/visit/tickets-and-prices']],
 notredame:['classic','主堂免费','平日 07:55–19:00，周四至 22:00，周六 08:25、周日 08:15 开至 19:30','可排队或于到访前几小时在官网免费预约。','礼拜期间有分区限制，主堂不需要付费代约。钟楼另计。',['免费预约','https://www.notredamedeparis.fr/en/visit/reservation.free/'],['开放时间','https://www.notredamedeparis.fr/en/faq/opening-hours/']],
 eiffel:['classic','二层楼梯 €15.20 · 电梯 €24.10','通常 09:30 起，楼梯、电梯按选定日期分别开放','官网选二层时段，12–24 岁楼梯票 €7.60，带年龄证明。','2027 年 1 月 4 日至 2 月 5 日顶层检修。1 月 22 日可选二层，河岸拍照免费。',['官网购票','https://www.toureiffel.paris/en/rates-opening-times'],['2027 票价','https://www.toureiffel.paris/sites/default/files/2026-10/tarifs_2027_en.pdf'],['顶层检修','https://www.toureiffel.paris/en/news/visit/everything-know-about-closing-top-january']],
 arc:['classic','登顶 €18','冬季 10:00–22:30，周二 11:00 起','官网选票或现场购票，街边远观免费。','提前 45 分钟停止入场，走地下通道到纪念碑，别穿越车流。',['购票与时段','https://www.paris-arc-de-triomphe.fr/en/visit/informations-pratiques']],
 tinmur:['comic','免费','街道全天，日间光线更好','直接走到 Rue de l’Étuve 37 号对面。','站在人行道拍照，留出商铺入口。在同一条街接着找撒尿小童。',['市区漫画墙地图','https://www.parcoursbd.brussels/fresques/les-aventures-de-tintin/']],
 tinbe:['comic','免费进店','周一 12:00–18:00，周二至周日 10:00–18:00','直接进店，纪念品单独结算。','1 月 23 日是周六，先逛店再拍壁画。遇节假日请复核营业时间。',['门店地址','https://boutique.tintin.com/en/magasins'],['店铺时间','https://www.tintin.com/fr/news/6074/decouvrez-les-nouvelles-vitrines-de-la-boutique-tintin-de-bruxelles']],
 comics:['comic','成人 €14 · 12–25 岁 €11','周二至周日 10:00–18:00，17:00 停售','官网预购或现场买，优惠票带年龄证明。','展览涵盖多部漫画，丁丁展品会变。只想找丁丁可先去壁画和专卖店。',['漫画馆票务','https://www.comicscenter.net/en/practical-information/opening-hours-and-admission-fees']],
 herge:['comic','成人 €12 · 学生 €7','周二至周五 10:30–17:30，周末至 18:00，周一闭馆','查看官网或现场购票，带学生证。到 Louvain-la-Neuve 站下车。','在新鲁汶，别坐到 Leuven。含往返宜留半天，1 月 24 日赶沙勒罗瓦航班要留足时间。',['票务与到达','https://museeherge.be/en/your-visit/']],
 fleab:['street','免费','工作日 09:00–14:00，周末 09:00–15:00','露天市集直接进入，带些零钱。','尽量早去，挑纸品留意受潮和缺页，拍摊位前先问摊主。',['市集时间','https://markets.brussels.be/markets/place-du-jeu-de-balle-market']],
 brussels:['classic','免费','广场全天','步行进入，市政厅等建筑内部另计。','雨天石板比较滑。抬头拍行会建筑时也留意来往人流。'],
 manneken:['classic','免费','街角全天','直接步行前往，无需预约。','雕像很小，定位街角铁栏即可。建议途中一起看丁丁壁画。'],
 atomium:['classic','成人 €17 · 学生 €9','每天 10:00–18:00，17:30 末入','官网选日期或现场购票，学生带有效证件。','乘地铁 6 号线至 Heysel。转机场前需另外算回城时间。',['门票','https://atomium.be/atomium-price?funnel_source=content_article&lang=en'],['开放时间','https://atomium.be/atomium-opening_hours']],
 pisafoot:['sport','街边外观免费','外围公共街道全天，入场按比赛时间','拍外观无需预约，进场观赛看比萨俱乐部售票页。','这里按绕场看外观规划，未确认有常设球场导览。',['主场球票','https://pisasportingclub.com/en/purchase-tickets/']],
 spina:['street','外观免费','河岸全天，内部按临展开放','沿河岸看立面即可，入内以展览公告为准。','河堤旁人行空间窄，拍全景建议过桥。',['市旅游局','https://www.turismo.pisa.it/index.php/eventi/Apertura-della-Chiesa-di-Santa-Maria-della-Spina']],
 cavalieri:['street','免费','广场全天','在公共广场看建筑外墙，无需预约。','校舍有教学活动，未获许可请勿进楼。'],
 pisa:['classic','登塔约 €20 · 广场免费','1 月 25 日 09:00–18:00，分时入塔','在大教堂管理处网站选择 Torre 时段或现场购票。','提前寄包，按预约时间排队，回火车站取行李也要留时间。',['官网购票','https://www.opapisa.it/en/tickets/buy/'],['开放日历','https://www.opapisa.it/en/opening-and-closing-time/']],
 calcio:['sport','成人 €12','每天 10:00–18:00','入口在 Piazza Fino Fini 1，散客到馆购票，团体提前联系。','行程只留一个下午，往返城东耗时。这里参观博物馆，不保证能看训练。',['意大利足协公告','https://www.figc.it/it/museo-del-calcio/news/scopri-la-storia-azzurra-il-museo-del-calcio-e-aperto-sempre-sabato-domenica-e-anche-l8-dicembre-txgkfvd0']],
 rose:['street','免费','日间开放，季节性调整，冬季建议 10:00–16:00 到访','从 Viale Giuseppe Poggi 一侧入园，无需购票。','冬季主要看雕塑和全景。闭园以门口告示为准，遇雨走铺装路。',['花园介绍','https://www.feelflorence.it/it/esperienze-itinerari/firenze-tre-parchi-da-scoprire']],
 signoria:['street','免费','广场全天，雕塑廊以现场开放为准','广场步行进入，旧宫室内另购票。','石阶不宜坐卧，警戒线内不可进入或触碰雕像。'],
 uffizi:['classic','现场 €26 · 提前购 €30','周二至周日 08:15–18:30，周一闭馆','官网按护照姓名选时段。16:00 后入场现场 €20、预购 €24。','1 月 25 日周一闭馆，你们次日一早去罗马，按现有行程建议只逛外廊。',['开放与购票','https://www.uffizi.it/en/the-uffizi'],['2027 票价','https://www.uffizi.it/en/notices/start-of-sales-for-2027-and-price-updates']],
 florence:['classic','主堂免费 · 穹顶通票约 €30','主堂周一至周六 10:15–15:45，周日及宗教节日暂停观光','主堂排队，登穹顶须购 Brunelleschi Pass 并选定时间。','午饭后才从比萨出发，若到得晚就绕外墙看穹顶。入堂需遮肩及膝。',['主堂时间','https://duomo.firenze.it/en/discover/cathedral'],['穹顶通票','https://duomo.firenze.it/en/720/brune']],
 ponte:['classic','免费','桥面全天，店铺各自营业','直接上桥，无需购票。','桥上人多，拍外观可走到西侧的圣三一桥。'],
 michelangelo:['classic','免费','露天平台全天','沿南岸步行上坡或乘公交，上平台无需门票。','日落前人多。穿防滑鞋，留好下坡时间。'],
 olimp:['sport','基础导览 €15 另加预售费','一般 10:00–18:00，比赛日暂停','从官网进入 Vivaticket 或到 Via dei Gladiatori 2 售票处。','参观票和罗马、拉齐奥比赛门票分开。演唱会和赛事布场可能临时调整。',['导览与购票','https://www.sportesalute.eu/stadioolimpicotour/info-e-biglietti.html']],
 keyhole:['street','免费','广场全天，建议白天','在门外排队观看，无需购票。','门后为非公共区域，拍完让下一位看，不要把镜头伸进锁孔。'],
 orange:['street','免费','10 月至次年 2 月 07:00–18:00','公园入口直接进入，无需预约。','观景台与钥匙孔可连走，冬天提早闭园，先逛公园。',['罗马旅游局','https://www.turismoroma.it/en/places/savello-park-or-orange-garden']],
 piramid:['street','外观免费','公共街道全天','在广场看外观即可，内部特殊参观另约。','车站路口车辆多，步行请走斑马线。'],
 rome:['classic','普通联票 €18','冬季 08:30–16:30，15:30 末入','官网实名购买 24 小时基础联票，预约斗兽场时段。','带同名身份证件。1 月 26 日下午到场注意末入时间，地下层等需专门票种。',['官方票务','https://colosseo.it/en/opening-times-and-tickets/']],
 trevi:['classic','外围免费 · 池边 €2','外围通常全天，池边收费时段一般 09:00–22:00','外围看喷泉不用票。靠近水池可按市政府指引购票。','清洁、取币和维护期间池边会限流。原行程 08:30 可先在外围看。',['分区与购票','https://www.turismoroma.it/en/places/trevi-fountain']],
 pantheon:['classic','成人 €7','一般 09:00–19:00，礼拜时调整','通过 Musei Italiani 选 Pantheon 或现场购票。','入场票和语音导览分开，请遮肩及膝，安检提前排队。',['文化部票价','https://direzionemuseiroma.cultura.gov.it/modifica-importo-del-titolo-di-accesso-al-pantheon-basilica-di-santa-maria-ad-martyres-dal-1-luglio-2026/'],['官方购票','https://museiitaliani.it/']],
 navona:['classic','免费','广场全天','公共广场直接步行进入。','摊位与咖啡馆另计消费，想拍完整喷泉可早点来。'],
 vatican:['classic','广场与主堂免费','广场通常全天，主堂一般 07:00–20:00','入堂走安检队伍，登穹顶与梵蒂冈博物馆另购票。','宗教活动期间广场会分区。安检队伍可能较长，着装需遮肩及膝。',['教堂时间','https://www.basilicasanpietro.va/en/news/new-opening-hours-for-st-peters-basilica']],
 sansiro:['sport','经典参观 €24.50 起','冬季通常 09:30–17:00，赛事日另查日历','博物馆和球场选 Classic。看球按当天主队分别去 AC 米兰或国米购票。','1 月 30–31 日是周末，先核对主场日历。比赛或布场可能封闭部分区域，别重复买两次参观票。',['球场预约','https://tickets.sansirostadium.com/en/?thm=13796'],['开放日历','https://sansirostadium.com/opening-calendar/?lang=en'],['AC 米兰球票','https://www.acmilan.com/en/tickets'],['国际米兰球票','https://www.inter.it/en/tickets']],
 acm:['sport','指定日 €20 起 · 开放票 €22','每天 10:00–18:30，18:00 末入','俱乐部官网选 Mondo Milan 博物馆。可买指定日期票或开放票。','比赛日和赛前后票价不同。地址是 Via Aldo Rossi 8，别导航到圣西罗。',['博物馆票务','https://www.acmilan.com/en/tickets/mondo-milan-museum?tabs=opening-hours-and-prices']],
 inter:['sport','免费进店','每天 10:00–20:00','到 San Babila 地铁站附近门店直接逛，周边另购。','商店在市区，球场在 M5 终点。印号前先确认尺码、交货时间和退换条件。',['国际米兰门店','https://store.inter.it/is/inter-store-san-babila']],
 navigli:['street','免费','沿河街道全天','沿河岸步行，无需预约。','洗衣巷附近有私人住宅，留在公共区域。河边餐馆先看菜单再坐下。'],
 milan:['classic','广场免费 · 主堂 €10','观光通常 09:00–19:00，18:00 末入','官网按主堂或屋顶组合选票，屋顶有楼梯和电梯两种。','周末礼拜可能限制参观。屋顶和主堂入口不同，冬季遇恶劣天气可关闭。',['官方购票','https://ticket.duomomilano.it/'],['参观票价','https://www.duomomilano.it/wp-content/uploads/2026/12/Duomo-Notizie-Dicembre-2026.pdf#page=8']],
 galleria:['classic','免费','公共长廊全天，店铺各自营业','从大教堂广场或斯卡拉广场直接进入。','参观玻璃穹顶无需消费，地面湿滑时小心脚下。'],
 sforza:['classic','庭院免费 · 博物馆另购','庭院 07:00–19:30，博物馆周二至周日 10:00–17:30','穿过庭院不用买票，入馆到官网或售票处购票。','馆售票处 16:30 关闭。只想散步可由后门走进森皮奥内公园。',['城堡参观信息','https://www.milanocastello.it/visita/orari-biglietti-abbonamenti-e-card']],
 arena:['sport','经典参观 €27.50','按日期分时，常见 09:30–16:30 场次','场馆官网选择 Classic Tour 的日期与入场时间。','赛事日可能停开。2 月 1 日转机时间有限，请先确认返程列车和行李安排。',['竞技场购票','https://tickets.johancruijffarena.nl/productDetail/22242?lang=en']],
 ndsm:['street','户外免费','户外全天，室内展馆和渡轮另查','从中央站背面的码头找 NDSM 方向渡轮，公共区不收门票。','大型活动可封闭部分场地。渡口有多条航线，留意返程目的地。',['船厂活动','https://www.ndsm.nl/en/locaties/ndsm-buitenterrein'],['渡轮班次','https://www.gvb.nl/en']],
 spui:['street','免费','广场全天，书店各自营业','直接步行前往，不用预约。','2 月 1 日周一，部分店可能午后开门，广场并非每天设书市。'],
 centraal:['classic','站外免费','站前全天，候车与乘车按班次','拍车站正面无需购票，进闸乘车另付费。','返程看站台屏幕并预留取行李和安检时间。自行车道不要久站。',['荷兰铁路','https://www.ns.nl/en']],
 dam:['classic','广场免费','广场全天','步行进入，王宫内部参观另购票。','注意电车和自行车。若遇活动，可从周边小巷绕行。'],
 amsterdam:['classic','河岸免费','公共河岸全天','沿河散步不收门票，游船另计。','拍照时别占自行车道或把相机伸进私人窗户，桥边当心湿滑。']
}
const placeHashes={all:'places',sport:'football',comic:'tintin',street:'streets',free:'free',extra:'optional'}
function placeHash(){return Object.keys(placeHashes).find(k=>placeHashes[k]===location.hash.slice(1))}
let placeKind=placeHash()||'all'
const placeLabels={all:'所有景点',sport:'足球与体育',comic:'丁丁与漫画',street:'街头小众',free:'免费可逛',extra:'行程之外'}
const inPlan=r=>trip.events.some(e=>e.ref===r.id)
function matchesPlace(r){
 const [tag,price]=visitGuide[r.id]
 return placeKind==='all'||tag===placeKind||(placeKind==='free'&&price.includes('免费'))||(placeKind==='extra'&&!inPlan(r))
}
function filterPlace(key){
 placeKind=key
 if(page()==='explore')history.replaceState(null,'','#'+placeHashes[key])
 render()
}
function centreDistance(r){
 const metres=L.latLng(r.p).distanceTo(centres[r.city].slice(1))
 return metres<80?'市中心':metres<1000?'约 '+Math.round(metres/10)*10+' 米':'约 '+(metres/1000).toFixed(1)+' 公里'
}
function sightLabel(r){
 const [tag,price]=visitGuide[r.id],free=price.split(' · ').find(x=>x.includes('免费'))
 const cost=free||price.split(' · ')[0]
 return `<span class="dish-price sight-tag${free?' costless':''}">${cost}</span>`
}
function placeTools(data){
 const keys=Object.keys(placeHashes)
 const note=placeKind==='comic'?'大广场 → 丁丁店 → 丁丁壁画 → 撒尿小童。埃尔热博物馆在城外，建议另留半天。':placeKind==='sport'?'参观和看球分开售票。米兰双雄共用同一座球场，详情里可以分开查两队球票。':'点开照片看开放时间、门票和到访提醒。收藏只在本机，加入行程后同行人可见。'
 return `<div class="meal-tools place-tools">${tabs(keys.map(k=>[k,placeLabels[k]]),placeKind,'placeKind')}</div>
 <div class="meal-note place-note"><b>${data.length} 处</b> · ${note}</div>`
}
function sightDetails(r){
 const [tag,price,opens,buy,note,...links]=visitGuide[r.id]
 const fees=[...price.matchAll(/€([\d.]+)/g)].map(m=>'¥'+Math.round(+m[1]*rate('EUR')))
 const row=(icon,name,txt)=>`<div><dt>${ico(icon,16)}${name}</dt><dd>${txt}</dd></div>`
 const origin=centres[r.city],distance=centreDistance(r)
 return `<div class="visit-summary"><div><small>门票</small><b>${price}</b>${fees.length?`<small>约 ${fees.join(' / ')}${price.includes('起')?' 起':''}</small>`:''}</div><div><small>距市中心 · 直线</small><b>${distance}</b><small>${origin[0]}</small></div></div>
 <dl class="visit-facts">${row('clock','开放时间',opens)}${row('ticket','购票方式',buy)}${row('info','注意事项',note)}</dl>
 <div class="visit-sources">${links.map(([label,url])=>ext(url,label+' ↗')).join('')}${ext(dirs(origin.slice(1),r.p,'transit'),'从市中心出发 ↗')}</div>
 <small class="visit-fine">当地时间和参考票价，出发前请复核当日安排。</small>
 <p>${r.desc}</p>${tag==='sport'||tag==='comic'?`<a class="visit-gift" data-gift-spot="${r.id}" href="#ideas">${ico('gift',16)}看看${tag==='comic'?'丁丁':'球迷'}伴手礼 ${ico('arrow-up-right',15)}</a>`:''}`
}
function sightPhotoButton(r){
 return ['sansiro','acm'].includes(r.id)?btn('secondPhoto:'+r.id,ico('images',15)+'看内景','sight-alt'):''
}
function secondPhoto(id,b){
 const r=ITEM[id],inside=b.dataset.inside!=='1',asset=inside?id+'inside':r.pic
 b.dataset.inside=inside?'1':'0'
 b.innerHTML=ico('images',15)+(inside?'看外观':'看内景')
 let modal=topDialog(),photoEl=$('.item-img>img',modal)
 photoEl.src=photo(asset);photoEl.alt=r.name+(inside?'内景':'外观')
 $('.credit',modal).outerHTML=creditLine(asset)
}
