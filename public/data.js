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
const FOODS=[
 ['nasi','kul','椰浆饭','Nasi lemak','椰奶饭配叁巴酱、花生和小鱼干，出发前再吃一顿熟悉的早餐。'],
 ['machboos','doh','香料焖饭','Machboos','慢炖的肉汁和香料渗入长粒米，转机时可以留意机场的阿拉伯餐厅。'],
 ['croissant','paris','黄油可颂','Croissant au beurre','早上在面包店点一只黄油可颂，掰开酥脆的外壳，趁热配一杯咖啡。'],
 ['waffle','brussels','布鲁塞尔华夫饼','Gaufre de Bruxelles','外脆内软的长方形华夫饼，配一层糖粉，或者再加鲜奶油和草莓。'],
 ['cecina','pisa','鹰嘴豆薄饼','Cecina','托斯卡纳街头的咸香薄饼。用鹰嘴豆粉和橄榄油烤成，热着吃最香。'],
 ['steak','florence','佛罗伦萨牛排','Bistecca alla fiorentina','厚切带骨牛排适合两人分享。点餐前先问清重量、计价单位和熟度。'],
 ['carbonara','rome','罗马蛋奶意面','Pasta alla carbonara','用蛋黄、佩科里诺奶酪、黑胡椒和腌猪颊肉拌成浓郁的酱汁。'],
 ['gelato','rome','意式冰淇淋','Gelato artigianale','散步时选两种口味，试试开心果配榛子，或柠檬配草莓。'],
 ['risotto','milan','藏红花烩饭','Risotto alla milanese','藏红花给米粒染上温暖的金黄色，浓郁的奶酪香很适合一月的米兰。'],
 ['stroop','amsterdam','荷兰焦糖华夫饼','Stroopwafel','两层薄脆夹着焦糖糖浆，把饼搁在热咖啡杯口一会儿，夹心就会变软。'],
 ['shacha','xiamen','厦门沙茶面','Shacha noodles','浓浓的沙茶汤裹着面条，按自己的口味加鲜虾、豆腐泡或瘦肉。']
].map(([id,city,name,en,desc])=>({id,city,name,en,desc,pic:id,type:'food'}))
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
 ['fly1','kul','doh','plane','wing',19,19,'时间待定','航班待补充','吉隆坡 — 多哈','kul','doh','出发前补上航班号、起飞时间和航站楼。',''],
 ['fly2','doh','paris','plane','qatar2',20,20,'06:35 抵达','QR41','多哈 — 巴黎','doh','cdg','卡塔尔航空 · 抵达巴黎戴高乐机场。转机和到达航站楼请以机票为准。','https://www.qatarairways.com/en/flight-status.html'],
 ['ouigo','paris','brussels','train-front','ouigo',23,23,'时间待定','OUIGO Train Classique','巴黎北站 — 布鲁塞尔南站','nord','midi','乘坐 OUIGO 普速列车，从 Paris Gare du Nord 出发，到 Bruxelles-Midi 下车。','https://www.ouigo.com/trajets/paris-bruxelles',['sq','aa','mons']],
 ['crl','brussels','brussels','bus-front','flibco',24,24,'白天','建议接驳','布鲁塞尔南站 — 沙勒罗瓦机场','midi','crl','可乘机场大巴，预留路上、值机和安检时间。班次待选。','https://www.flibco.com/en'],
 ['fly3','brussels','pisa','plane','ryanair',24,24,'17:45 – 19:25','FR3745','沙勒罗瓦 — 比萨','crl','psa','瑞安航空 · 从布鲁塞尔南沙勒罗瓦机场飞往比萨伽利略机场。','https://www.ryanair.com/gb/en/trip/manage'],
 ['mover','pisa','pisa','train-front','pisamover',24,24,'落地后','PisaMover 接驳','比萨机场 — 比萨中央车站','psa','pc','取完行李后乘 PisaMover 到 Pisa Centrale，班次待查。当晚住比萨。','https://www.trenitalia.com/en/connections/pisa-airport.html'],
 ['pisa','pisa','florence','train-front','freccia',25,25,'午餐后','区间列车待选','比萨 — 佛罗伦萨','pc','smn','从 Pisa Centrale 搭火车去 Firenze S. M. Novella，具体车次和出发时间待定。',TRAIN,['emp']],
 ['italia','florence','rome','train-front','freccia',26,26,'一早','建议乘火车','佛罗伦萨 — 罗马','smn','term','出发时间和车次待选。地图暂按 Firenze S. M. Novella 至 Roma Termini 标示。',TRAIN],
 ['bus','rome','milan','bus-front','coach',29,30,'下午或晚上','夜巴待订','罗马 — 米兰','roma','milan','预计次日抵达，待确认。订票时请核对上下车点与抵达日期，再确定米兰入住时间。',BUS],
 ['linams','milan','amsterdam','plane','wing',32,32,'09:00 – 11:00','航班号待补充','米兰 — 阿姆斯特丹','lin','ams','从米兰利纳特机场飞往阿姆斯特丹史基浦机场。航司与航班号待补充。进城前先确认返程航班、行李安排和机场列车班次。','https://www.ns.nl/en/travel/destinations/taking-the-train-to-the-airport'],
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
