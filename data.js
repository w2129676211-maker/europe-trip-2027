const CITIES=[
 ['kul','吉隆坡','Kuala Lumpur','my','马来西亚',3.15785,101.71169,'kul',24],
 ['doh','多哈','Doha','qa','卡塔尔',25.3217,51.533,'doh',52],
 ['paris','巴黎','Paris','fr','法国',48.8588,2.341,'eiffel',23],
 ['brussels','布鲁塞尔','Brussels','be','比利时',50.84672,4.3525,'brussels',60],
 ['pisa','比萨','Pisa','it','意大利',43.7168,10.4,'pisa',87],
 ['florence','佛罗伦萨','Florence','it','意大利',43.7721,11.255,'florence',81],
 ['rome','罗马','Rome','it','意大利',41.8951,12.481,'rome',42],
 ['milan','米兰','Milan','it','意大利',45.4641,9.1908,'milan',50],
 ['amsterdam','阿姆斯特丹','Amsterdam','nl','荷兰',52.37305,4.8924,'amsterdam',48],
 ['xiamen','厦门','Xiamen','cn','中国',24.47983,118.08942,'xiamen',70]
].map(([id,name,en,flag,country,lat,lng,pic,pos])=>({id,name,en,flag,country,p:[lat,lng],pic,pos}))
const CITY=Object.fromEntries(CITIES.map(c=>[c.id,c]))
const PLACES=[
 ['kul','kul','双子塔','Petronas Twin Towers',3.15785,101.71169,'从城中城公园望向双塔，水池把夜色和灯光收进同一个画面。出发前有空再去。'],
 ['doh','doh','西湾天际线','West Bay · Doha Corniche',25.29717,51.53982,'从滨海大道隔海看西湾的高楼。这次在多哈转机，是否进城要看中转时间和入境条件。'],
 ['montmartre','paris','蒙马特圣心大教堂','Basilique du Sacré-Cœur',48.88653,2.34305,'沿阶梯登上蒙马特高地，晴天能从教堂前的平台看见大半个巴黎。'],
 ['abbesses','paris','阿贝斯广场','Place des Abbesses',48.88437,2.33866,'从小丘广场沿石板路下山，找一找广场上那座新艺术风格的绿色地铁入口。'],
 ['louvre','paris','卢浮宫','Musée du Louvre',48.86061,2.33764,'从玻璃金字塔进入，留半天给最想看的展厅。黄昏回到广场，看看宫殿和金字塔的倒影。'],
 ['notredame','paris','巴黎圣母院','Notre-Dame de Paris',48.85307,2.34991,'沿塞纳河走上西岱岛，从广场看双塔，再从河对岸欣赏教堂的侧面。'],
 ['eiffel','paris','埃菲尔铁塔','Tour Eiffel',48.85827,2.29452,'从夏约宫平台望向铁塔，再过耶拿桥走到塔下。把日落前的时间留给塞纳河边。'],
 ['arc','paris','凯旋门','Arc de Triomphe',48.87379,2.29502,'从香榭丽舍大道步行至星形广场，经地下通道抵达凯旋门。'],
 ['brussels','brussels','布鲁塞尔大广场','Grand-Place',50.84672,4.35247,'在市政厅前慢慢绕上一圈，细看行会建筑上的金色装饰和山墙。'],
 ['manneken','brussels','撒尿小童','Manneken Pis',50.84498,4.34999,'从大广场穿过小巷，看看街角这座小巧的喷泉雕像今天穿了什么。'],
 ['atomium','brussels','原子球塔','Atomium',50.89494,4.34155,'九颗银色球体映着天空。这里离市中心较远，赶飞机当天建议先安排好去机场的时间。'],
 ['pisa','pisa','比萨斜塔','Torre di Pisa',43.72296,10.39662,'从草坪一侧看斜塔和主教座堂。午餐可以尝尝鹰嘴豆薄饼，再回比萨中央车站取行李、搭火车。'],
 ['florence','florence','圣母百花大教堂','Cattedrale di Santa Maria del Fiore',43.77323,11.25591,'从洗礼堂边看白、绿、粉三色大理石立面，绕到教堂后面仰望红砖穹顶。'],
 ['ponte','florence','老桥','Ponte Vecchio',43.76799,11.25314,'从乌菲齐旁的河岸走上老桥，看桥上并排的小店和阿尔诺河里的倒影。'],
 ['michelangelo','florence','米开朗琪罗广场','Piazzale Michelangelo',43.76294,11.26505,'沿南岸上坡，把老桥、教堂穹顶和整座老城都放进金色的傍晚。'],
 ['rome','rome','罗马斗兽场','Colosseo',41.89029,12.49139,'从外墙的层层拱券开始，走进古罗马的圆形剧场。入内参观前先核对预约时段。'],
 ['trevi','rome','特雷维喷泉','Fontana di Trevi',41.90091,12.48331,'清晨穿过老城的小街，听到水声再拐个弯，眼前就是许愿池。'],
 ['pantheon','rome','万神殿','Pantheon',41.89904,12.47688,'站在古老的穹顶下，看圆形天窗投下的光落在石墙上。'],
 ['navona','rome','纳沃纳广场','Piazza Navona',41.89891,12.47309,'在巴洛克式的广场边歇歇脚，从四河喷泉沿着长长的椭圆广场散步。'],
 ['vatican','rome','圣彼得广场','Piazza San Pietro · Vaticano',41.90221,12.45727,'从协和大道步入梵蒂冈的圣彼得广场，沿弧形柱廊走一圈。入堂另留排队时间。'],
 ['milan','milan','米兰大教堂','Duomo di Milano',45.46407,9.19074,'抵达米兰后，可以从教堂广场出发。天气晴朗时，登上屋顶近看哥特式尖塔。'],
 ['galleria','milan','埃马努埃莱二世长廊','Galleria Vittorio Emanuele II',45.46586,9.18996,'从教堂广场走进玻璃拱廊，抬头看穹顶交会处，低头找地面的马赛克图案。'],
 ['sforza','milan','斯福尔扎城堡','Castello Sforzesco',45.46958,9.18022,'穿过红砖门楼和庭院，另一头便是森皮奥内公园。'],
 ['centraal','amsterdam','阿姆斯特丹中央车站','Amsterdam Centraal',52.37844,4.8999,'从史基浦机场搭荷兰国铁进城，在中央车站南侧看红砖钟楼。返程也从这里乘车，提前查看前往 Schiphol Airport 的站台和班次。'],
 ['dam','amsterdam','水坝广场','De Dam',52.37305,4.8924,'从中央车站沿 Damrak 大街向南走到广场。站在国家纪念碑旁，正对面就是阿姆斯特丹王宫。'],
 ['amsterdam','amsterdam','绅士运河','Herengracht',52.37368,4.88679,'从水坝广场向西，在巴托洛蒂宅邸附近沿河散步，看看运河屋的山墙和倒影。有时间再绕到下一座桥。'],
 ['xiamen','xiamen','演武大桥滨海风光','Yanwu Bridge',24.43561,118.08551,'抵达厦门后如有余暇，可从演武路一侧走上观景步道，回望双子塔，远眺鼓浪屿。']
].map(([id,city,name,en,lat,lng,desc])=>({id,pic:id,city,name,en,p:[lat,lng],desc,type:'place'}))
// Dish, map search area, typical per-person planning range (EUR) and serving notes.
const FOODS=[
 ['pho','paris','越南牛肉河粉','Phở bò','面饭',12,17,'卢浮宫北侧','Opéra','逛完卢浮宫想喝点热汤，可以往歌剧院方向走。点一碗牛肉粉，先尝原汤，再挤青柠、加香草。'],
 ['durum','brussels','土耳其烤肉卷','Dürüm kebab','街头',9,15,'大广场南侧','Rue du Midi','在撒尿小童附近想快点吃饱，就选这卷。薄饼包现切烤肉和生菜，点蒜酱或微辣酱，带走也方便。'],
 ['dumpling','milan','中式饺子','Ravioli cinesi','街头',5,10,'米兰唐人街','Via Paolo Sarpi','从城堡逛到森皮奥内公园后，想念中餐可以去保罗萨尔皮街。先点一份热饺子，蘸醋吃。'],
 ['satay','amsterdam','印尼沙爹鸡串','Saté ayam','正餐',12,19,'中央车站附近','Amsterdam Centraal','烤鸡串配花生酱，想吃饱就找带米饭的套餐。转机时间短，先问餐厅出餐要多久。'],
 ['falafel','paris','炸豆丸子口袋饼','Falafel pita','街头',8,12,'玛黑区','Rue des Rosiers','香脆的鹰嘴豆丸子塞进皮塔饼，加酸黄瓜、卷心菜和芝麻酱。逛玛黑区小店时可以买一份边走边吃。'],
 ['jambon','paris','黄油火腿法棍','Jambon-beurre','街头',5,9,'巴黎北站附近','Gare du Nord','去布鲁塞尔前，如果想把午餐带上火车，找面包店买一根夹法式火腿和黄油的法棍。'],
 ['ramen','paris','日式酱油拉面','Shoyu ramen','面饭',12,18,'圣安娜街','Rue Sainte-Anne','看完展览后，来一碗热面配溏心蛋和叉烧。搜日文菜单上的「醤油」就能找到酱油汤底。'],
 ['croissant','paris','黄油可颂','Croissant au beurre','甜点',1.5,3,'蒙马特','Abbesses','早上在面包店点一只黄油可颂，掰开酥脆的外壳，趁热配一杯咖啡。'],
 ['waffle','brussels','布鲁塞尔华夫饼','Gaufre de Bruxelles','甜点',4,9,'大广场','Grand Place','长方形的华夫饼外脆内软。喜欢清淡的撒糖粉就好，也可以加鲜奶油和草莓。'],
 ['fries','brussels','比利时薯条','Frites belges','街头',4,7,'证券交易所广场','Bourse','挑一家现炸薯条摊，先点小份，加一勺当地常见的微辣安达卢西亚酱。菜单上找 sauce andalouse。'],
 ['mussels','brussels','青口配薯条','Moules-frites','正餐',22,32,'圣卡特琳广场','Sainte-Catherine','想认真吃一顿时，点一锅白葡萄酒或芹菜洋葱煮青口。面包蘸锅底的汤汁也好吃。'],
 ['banh','brussels','越南法棍','Bánh mì','街头',7,11,'市中心步行区','Bourse','酥脆面包夹烤肉、腌萝卜和香菜。离开市区去坐机场大巴之前，适合带走做午餐。'],
 ['cecina','pisa','鹰嘴豆薄饼','Cecina','街头',3,6,'比萨老城','Borgo Stretto','切片趁热撒黑胡椒，也可以夹进扁面包。午饭后要去佛罗伦萨，可以把它当作散步时的小点心。'],
 ['kebab','pisa','旋转烤肉夹饼','Döner kebab','街头',6,10,'比萨中央车站','Pisa Centrale','晚上从机场到中央车站时，搜一下还在营业的 kebab 店。想吃面包夹肉选 panino，想吃薄饼卷选 piadina。'],
 ['biryani','pisa','南亚香料炖饭','Chicken biryani','面饭',8,14,'车站北侧','Piazza Vittorio Emanuele II','长粒米配香料和鸡肉，适合赶了一天路后想吃米饭的时候。怕辣可以要一份酸奶酱 raita。'],
 ['focaccia','pisa','橄榄油佛卡夏','Focaccia','街头',3,7,'老城步行街','Corso Italia','在面包房找刚出炉、表面带橄榄油和粗盐的切块。带一片上去佛罗伦萨的火车也很方便。'],
 ['vongole','pisa','蛤蜊意面','Spaghetti alle vongole','正餐',13,20,'阿尔诺河畔','Lungarno Pacinotti','喜欢海鲜可以把这道留给午餐。蒜香、橄榄油和蛤蜊汁裹着面条，记得给回车站取行李留点时间。'],
 ['lampredotto','florence','托斯卡纳牛肚包','Panino al lampredotto','街头',5,9,'中央市场','Mercato Centrale Firenze','软炖牛肚切碎后夹进面包，配欧芹青酱。吃得惯内脏的话，可以请店员把面包稍稍蘸一下肉汤。'],
 ['tagliatelle','florence','慢炖肉酱宽面','Tagliatelle al ragù','正餐',11,17,'圣洛伦佐街区','San Lorenzo Firenze','宽面裹着浓稠肉酱。只在佛罗伦萨住一晚，又想把晚餐控制在十几欧元，可以考虑它。'],
 ['tiramisu','florence','提拉米苏','Tiramisù','甜点',4,8,'老桥北侧','Ponte Vecchio','看完老桥夜景找杯装提拉米苏。两人吃一杯也够尝到咖啡、可可和马斯卡彭的层次。'],
 ['steak','florence','佛罗伦萨牛排','Bistecca alla fiorentina','正餐',30,50,'市中心','Mercato Centrale Firenze','想和旅伴合点一道大菜再选它。价格按两人分食粗估，点菜前问清整块重量、总价和熟度。'],
 ['suppli','rome','拉丝炸饭团','Supplì','街头',2,5,'特拉斯提弗列','Trastevere Roma','掰开金黄的脆壳，里面是番茄烩饭和融化的马苏里拉。饿得不多时，一颗就很适合垫肚子。'],
 ['pizza','rome','罗马切片披萨','Pizza al taglio','街头',5,10,'罗马特米尼站','Roma Termini','柜台前比划想要的大小，通常按重量算钱。可以各切一小块土豆迷迭香和番茄口味。'],
 ['butter','rome','黄油咖喱鸡配烤饼','Butter chicken & naan','正餐',12,19,'埃斯奎利诺区','Piazza Vittorio Emanuele II Roma','连续吃了几顿面包和意面，换成番茄奶油咖喱鸡。烤饼撕开蘸酱，点单时确认米饭或饼是否另算。'],
 ['carbonara','rome','罗马蛋奶意面','Pasta alla carbonara','正餐',11,17,'万神殿一带','Pantheon Roma','蛋黄、佩科里诺奶酪、黑胡椒和腌猪颊肉拌成浓郁的酱汁。逛完万神殿后可以找附近的家常菜馆。'],
 ['gelato','rome','意式冰淇淋','Gelato artigianale','甜点',3,6,'纳沃纳广场','Piazza Navona','散步时选两种口味，试试开心果配榛子，或柠檬配草莓。'],
 ['panzerotti','milan','番茄芝士炸馅饼','Panzerotto','街头',3,6,'米兰大教堂旁','Duomo Milano','逛完长廊想吃点热的，可以试试这只半月形馅饼。里面的芝士很烫，先撕开一个小口。'],
 ['poke','milan','夏威夷拌饭碗','Poké bowl','面饭',10,15,'米兰中央车站','Milano Centrale','想吃米饭和蔬菜，可以自选米饭底、鱼肉或豆腐，再加毛豆和黄瓜。点单前看看哪些配料需要加价。'],
 ['katsu','milan','日式炸猪排咖喱饭','Katsu curry','面饭',12,18,'布雷拉附近','Brera Milano','外壳酥脆的炸猪排配热咖喱饭，适合冬天走累了坐下来吃。菜单也可以找カツカレー。'],
 ['cutlet','milan','米兰炸肉排','Cotoletta alla milanese','正餐',16,26,'运河区','Navigli Milano','柠檬挤在面包糠外壳上，切开再蘸一点盘里的肉汁。看到大份可以先问是否适合两人分享。'],
 ['risotto','milan','藏红花烩饭','Risotto alla milanese','正餐',13,20,'布雷拉街区','Brera Milano','藏红花给米粒染上金黄色，配上浓郁的奶酪香。适合留给米兰的晚餐。'],
 ['roti','amsterdam','苏里南咖喱卷饼','Surinaamse roti rol','街头',8,13,'中央车站周边','Amsterdam Centraal','用薄饼卷住咖喱鸡、土豆和长豆。转机时间有限，想边走边吃可以搜 roti rol 这个卷饼版本。'],
 ['herring','amsterdam','荷兰鲱鱼三明治','Broodje haring','街头',5,9,'辛格运河','Singel Amsterdam','喜欢鱼鲜味的话可以点夹洋葱和酸黄瓜的鲱鱼面包。第一次尝试，和旅伴买一个分着吃。'],
 ['bitter','amsterdam','荷兰炸肉丸','Bitterballen','街头',7,12,'水坝广场附近','Dam Amsterdam','炸得焦脆的小球藏着滚烫的浓肉馅，通常配芥末。按一小份估价，坐下来和旅伴一起分。'],
 ['padthai','amsterdam','泰式炒河粉','Pad Thai','面饭',12,18,'中央车站东侧','Zeedijk Amsterdam','酸甜的炒河粉加豆芽和花生，挤点青柠。去车站前想吃一顿热饭，可以选这条街附近的泰餐。'],
 ['stroop','amsterdam','荷兰焦糖华夫饼','Stroopwafel','甜点',3,9,'斯普伊街','Spuistraat','两层薄脆夹着焦糖糖浆，把饼搁在热咖啡杯口一会儿，夹心就会变软。也可以带几包给家人。']
].map(([id,city,name,en,meal,low,high,zone,near,desc])=>({id,city,name,en,meal,low,high,zone,near,desc,pic:id,type:'food'}))
const DINING={
 cecina:['Il Montino','Via del Monte 1, Pisa','https://www.pizzeriailmontino.it/'],
 pho:['Phở 14 · Opéra','17 Rue Molière, Paris','https://www.pho14paris.fr/fr/contact'],
 durum:['Kebap House','Rue du Midi 124, Bruxelles','https://kebaphouse.be/'],
 lampredotto:['Famiglia Bambi','Mercato Centrale, Firenze','https://www.mercatocentrale.it/firenze/artigiani/il-lampredotto-famiglia-bambi/'],
 suppli:['Supplì Roma','Trastevere, Roma','https://www.suppliroma.it/'],
 dumpling:['La Ravioleria Sarpi','Via Paolo Sarpi 27, Milano','https://www.laravioleriasarpi.com/'],
 panzerotti:['Luini','Via Santa Radegonda 16, Milano','https://www.luini.it/homepage.htm'],
 stroop:['Hans Egstorf','Spuistraat 274, Amsterdam','https://stroopwafel.com/pages/store-locations']
}
const LIB=[...PLACES,...FOODS]
const ITEM=Object.fromEntries(LIB.map(x=>[x.id,x]))
const HUB={
 kul:['吉隆坡国际机场 KUL',2.74558,101.70998],doh:['哈马德国际机场 DOH',25.26058,51.61389],cdg:['戴高乐机场 CDG',49.00972,2.54778],
 nord:['巴黎北站 Gare du Nord',48.88093,2.35532],midi:['布鲁塞尔南站 Bruxelles-Midi',50.83563,4.33654],
 crl:['沙勒罗瓦机场 CRL',50.45921,4.45375],psa:['比萨机场 PSA',43.69814,10.39964],pc:['比萨中央车站',43.70892,10.3986],
 smn:['佛罗伦萨新圣母车站',43.77664,11.24799],term:['罗马特米尼站',41.90093,12.50215],
 roma:['罗马 · 车站待定',41.8951,12.481],milan:['米兰 · 车站待定',45.4641,9.1908],
 lin:['米兰利纳特机场 LIN',45.46134,9.27949],ams:['阿姆斯特丹史基浦机场 AMS',52.30916,4.76221],xmn:['厦门机场 XMN',24.54417,118.12778],
 sq:['Saint-Quentin',49.839,3.297],aa:['Aulnoye-Aymeries',50.197,3.844],mons:['Mons',50.454,3.94],emp:['Empoli',43.7156,10.9465]
}
const TRAIN='https://www.trenitalia.com/en.html', BUS='https://www.flixbus.com/bus-routes/bus-rome-milan'
const BASELEGS=[
 ['fly1','kul','doh','plane','wing',19,19,'时间待定','MH160','吉隆坡 — 多哈','kul','doh','出发前补上起飞时间和航站楼。',''],
 ['fly2','doh','paris','plane','qatar2',20,20,'06:35 抵达','QR41','多哈 — 巴黎','doh','cdg','卡塔尔航空 · 抵达巴黎戴高乐机场。转机和到达航站楼请以机票为准。','https://www.qatarairways.com/en/flight-status.html'],
 ['ouigo','paris','brussels','train-front','ouigo',23,23,'时间待定','OUIGO Train Classique','巴黎北站 — 布鲁塞尔南站','nord','midi','乘坐 OUIGO 普速列车，从 Paris Gare du Nord 出发，到 Bruxelles-Midi 下车。','https://www.ouigo.com/trajets/paris-bruxelles',['sq','aa','mons']],
 ['crl','brussels','brussels','bus-front','flibco',24,24,'白天','建议接驳','布鲁塞尔南站 — 沙勒罗瓦机场','midi','crl','可乘机场大巴，预留路上、值机和安检时间。班次待选。','https://www.flibco.com/en'],
 ['fly3','brussels','pisa','plane','ryanair',24,24,'17:45 – 19:25','FR3745','沙勒罗瓦 — 比萨','crl','psa','瑞安航空 · 从布鲁塞尔南沙勒罗瓦机场飞往比萨伽利略机场。','https://www.ryanair.com/gb/en/trip/manage'],
 ['mover','pisa','pisa','train-front','pisamover',24,24,'落地后','PisaMover 接驳','比萨机场 — 比萨中央车站','psa','pc','取完行李后乘 PisaMover 到 Pisa Centrale，班次待查。当晚住比萨。','https://www.trenitalia.com/en/connections/pisa-airport.html'],
 ['pisa','pisa','florence','train-front','freccia',25,25,'午餐后','区间列车待选','比萨 — 佛罗伦萨','pc','smn','从 Pisa Centrale 搭火车去 Firenze S. M. Novella，具体车次和出发时间待定。',TRAIN,['emp']],
 ['italia','florence','rome','train-front','freccia',26,26,'一早','建议乘火车','佛罗伦萨 — 罗马','smn','term','出发时间和车次待选。地图暂按 Firenze S. M. Novella 至 Roma Termini 标示。',TRAIN],
 ['bus','rome','milan','bus-front','coach',29,30,'下午或晚上','夜巴待订','罗马 — 米兰','roma','milan','预计次日抵达，待确认。订票时请核对上下车点与抵达日期，再确定米兰入住时间。',BUS],
 ['linams','milan','amsterdam','plane','wing',32,32,'09:00 – 11:00','AZ120','米兰 — 阿姆斯特丹','lin','ams','从米兰利纳特机场飞往阿姆斯特丹史基浦机场。进城前先确认返程航班、行李安排和机场列车班次。','https://www.ns.nl/en/travel/destinations/taking-the-train-to-the-airport'],
 ['mf812','amsterdam','xiamen','plane','mf812',32,33,'20:00 起飞','MF812','阿姆斯特丹 — 厦门','ams','xmn','厦门航空。史基浦机场公布的班表未列出 2 月 1 日的 MF812，请先核对机票上的起飞日期与时间。暂按次日抵达厦门安排，落地时间待确认。','https://www.schiphol.nl/en/departures/MF0812/']
].map(([id,from,to,mode,pic,start,end,time,code,title,a,b,note,url,via=[]])=>({id,from,to,mode,pic,start,end,time,code,title,a,b,note,url,via,conflict:id==='mf812'}))
const HOTELS=[
 ['paris',20,23,'ibis budget Paris Porte de Montmartre','45 Rue du Docteur Babinski, 75018 Paris','已安排','按酒店简称匹配，请与订单核对。',[48.901021,2.334104]],
 ['brussels',23,24],['pisa',24,25],['florence',25,26],['rome',26,29],['milan',30,32,'','','待预订','暂按夜巴次日抵达安排，入住日期视车票调整。']
].map(([city,start,end,name='',address='',status='待预订',note='',p=null])=>({city,start,end,name,address,status,note,p}))
const BASEEVENTS=[
 [20,'上午','paris','酒店寄存行李','先联络前台确认寄存服务和入住时间。',null,'hotel'],
 [20,'14:00','paris','蒙马特圣心大教堂','从山顶俯瞰巴黎，再沿石板路下山。','montmartre'],
 [20,'16:00','paris','阿贝斯广场','找间咖啡馆，慢慢适应时差。','abbesses'],
 [21,'09:30','paris','卢浮宫','选好想看的展厅，提前核对预约。','louvre'],
 [21,'15:00','paris','巴黎圣母院','沿塞纳河步行到西岱岛。','notredame'],
 [22,'10:00','paris','凯旋门','从星形广场眺望香榭丽舍大道。','arc'],
 [22,'15:30','paris','埃菲尔铁塔','途经夏约宫，在塞纳河畔看日落。','eiffel'],
 [23,'抵达后','brussels','布鲁塞尔大广场','从大广场开始，逛逛老城。','brussels'],
 [23,'傍晚','brussels','撒尿小童','街角拍照，顺路吃一份华夫饼。','manneken'],
 [25,'14:30','florence','圣母百花大教堂','穿过老城，走近红砖穹顶。','florence'],
 [25,'15:30','florence','老桥','沿阿尔诺河漫步。','ponte'],
 [25,'16:30','florence','米开朗琪罗广场','时间充裕再上山看日落，晚到就留在河边。','michelangelo'],
 [26,'下午','rome','罗马斗兽场','抵达后视时间安排，门票需另订。','rome'],
 [27,'08:30','rome','特雷维喷泉','早点出门，去看清晨的许愿池。','trevi'],
 [27,'10:30','rome','万神殿','在老城小巷里散步。','pantheon'],
 [27,'13:00','rome','纳沃纳广场','在喷泉旁休息，附近找间餐厅。','navona'],
 [28,'上午','rome','圣彼得广场','为入堂安检多留一些时间。','vatican'],
 [29,'上午','rome','自由活动','打包行李，确认去米兰的车站和发车时间。',null,'other'],
 [25,'上午','pisa','比萨斜塔与奇迹广场','在斜塔旁散步，附近吃过午餐后回车站。','pisa'],
 [30,'下午','milan','米兰大教堂','放好行李，休息后再去教堂广场。','milan'],
 [30,'傍晚','milan','埃马努埃莱二世长廊','穿过玻璃穹顶下的拱廊，在附近吃晚餐。','galleria'],
 [31,'上午','milan','斯福尔扎城堡','从城堡庭院散步到森皮奥内公园，下午留给收拾行李和确认机场交通。','sforza'],
 [32,'12:00','amsterdam','搭火车到阿姆斯特丹中央车站','取妥或寄存行李后，搭 NS 列车进城。若航班延误或行李手续耗时，可取消进城。','centraal'],
 [32,'13:00','amsterdam','水坝广场','沿 Damrak 走到王宫前，找间小店吃午餐。','dam'],
 [32,'14:15','amsterdam','绅士运河散步','看运河屋与水中倒影，途中试试焦糖华夫饼。','amsterdam'],
 [32,'15:30','amsterdam','从中央车站返回机场','搭 NS 列车回史基浦，计划 17:00 前到机场。按机票和航司要求提前返程。','centraal']
].map(([date,time,city,title,note,ref,kind='place'],i)=>({id:'ev'+i,date,time,city,title,note,ref,kind,suggested:true,done:false,p:null}))
