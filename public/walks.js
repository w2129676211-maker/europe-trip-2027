'use strict'
const WALKS={
 paris:{
  title:'塞纳河左岸与拉丁区',cover:'wquartier',day:21,hours:'2–3 小时',street:'布舍里街 · 圣雅克街 · 苏夫洛街',
  intro:'从河畔的英文书店钻进大学街区。顺着坡道等先贤祠的圆顶越过屋檐，再坐下来吃一张热薄饼。',
  rail:'地铁 4 号线 Saint-Michel 出站，终点 Luxembourg 可乘 RER B。',short:'刚逛完巴黎圣母院，可以过桥直接从第 2 站开始。赶时间可从索邦广场去 Cluny–La Sorbonne 站乘 10 号线。',
  stops:[
   ['圣米歇尔广场','Place Saint-Michel','起点','wmichel','背对喷泉看塞纳河，往东沿左岸走，留意河堤边一排排绿色旧书箱。'],
   ['莎士比亚书店','Rue de la Bûcherie','书店','wbooks','沿布舍里街看木门、招牌和橱窗。若门口排长队，就从街对面取景，隔河也能看见巴黎圣母院。'],
   ['索邦广场','Place de la Sorbonne','大学','wquartier','从圣雅克街一带往南爬坡，再拐入广场。索邦的前身是罗贝尔·德·索邦在 13 世纪创办的学院。站在喷泉旁拍教堂正面。'],
   ['先贤祠前的坡顶','Place du Panthéon','历史','wparisdom','1791 年，革命时期的制宪议会决定将圣日内维耶教堂改作纪念国家伟人的场所。转身向西，苏夫洛街笔直伸向卢森堡公园。'],
   ['先贤祠薄饼店','La Crêperie du Panthéon','菜单','wbreton','顺着苏夫洛街下坡，找 12 号门牌。荞麦咸饼叫 galette，想吃甜口就找 crêpe。'],
   ['卢森堡公园东侧','Boulevard Saint-Michel','终点','wlux','在圣米歇尔大道和苏夫洛街交会处收尾。若公园还开放，往里走到水池边看卢森堡宫，闭园后可直接坐车。']
  ],
  menu:['12 Rue Soufflot, Paris','https://www.lacreperiedupantheon.fr/menu/','官网菜单',[['Beurre demi-sel','半盐黄油荞麦饼',4.9],['Duo','两种配料，可选鸡蛋和奶酪',9.1],['Complète','鸡蛋、火腿和埃曼塔奶酪',10.9]],'Je voudrais une complète, s’il vous plaît.','请给我一份火腿鸡蛋奶酪荞麦饼。'],
  links:[['索邦校史','https://www.sorbonne.fr/wp-content/uploads/livret_Prix_2024.pdf#page=8'],['先贤祠沿革','https://www.paris-pantheon.fr/var/cmn_inter/storage/original/application/f3d0175024ca9879253b4d90354c0807.pdf#page=12'],['圣米歇尔站','https://www.ratp.fr/vos-lignes/vos-stations/saint-michel']]
 },
 brussels:{
  title:'金色大广场和玻璃长廊',cover:'wgalerie',day:23,hours:'2.5–3.5 小时',street:'蒸汽街 · 米迪街 · 王后长廊 · 沙街',
  intro:'先到艺术山俯瞰老城，再沿小巷去找金色山墙、烤肉卷与漫画馆。下雨时，玻璃拱廊里也适合散步。',
  rail:'从南站 Bruxelles-Midi 转本地火车至 Bruxelles-Central，或从地铁 1、5 号线 Gare Centrale 起步。终点 Rogier 可搭 2、6 号线。',short:'只逛老城就走到第 6 站。从长廊南口折回中央站，适合抵达较晚的那天。',
  stops:[
   ['中央站前广场','Bruxelles-Central','起点',null,'先认清车站名。巴黎来的列车计划停靠南站，这条路线从中央站出发。沿皇后大道往艺术山的花园走。'],
   ['艺术山观景台','Mont des Arts','街景','warts','沿花园走到高处回望，站在中轴线上，把几何花坛和市政厅尖塔放在同一张照片里。'],
   ['布鲁塞尔大广场','Grand-Place','历史','brussels','1695 年炮击重创大广场，此后行会陆续重建会馆。找找屋顶金饰和门楣上的行业标志，再从市政厅一侧进入小巷。'],
   ['撒尿小童的街角','Rue de l’Étuve','街景','manneken','沿蒸汽街下行，拐角的雕像比照片里小得多。拍一张把路人也收进去的街景，更能看出它的尺寸。'],
   ['街角烤肉卷','Kebap House','菜单','durum','从小童喷泉沿大加尔默罗街向西，到米迪街找 124 号。选鸡肉或混合肉，想边走边吃就少放一些酱。'],
   ['圣于贝尔皇家长廊','Galerie de la Reine','街景','wgalerie','往大广场方向折返，穿过王后长廊，再到国王长廊。从入口向里拍玻璃拱顶，慢慢逛巧克力橱窗。'],
   ['漫画艺术中心','Rue des Sables','建筑','wbrood','往沙街的漫画馆走。先看临街大窗和铁艺细节，如果决定买票看展，给后半段多留一小时。'],
   ['圣路易校区','UCLouvain Saint-Louis Bruxelles','大学',null,'从沙街往植物园大道走，在 43 号看校区外观。这里是鲁汶天主教大学的布鲁塞尔圣路易校区，无需坐车去鲁汶。'],
   ['罗日耶广场','Place Charles Rogier','终点',null,'沿植物园大道向西走，街景逐渐变成玻璃办公楼和商业街。认准 Rogier 站入口，搭地铁返回住处。']
  ],
  menu:['Rue du Midi 124, Bruxelles','https://kebaphouse.be/#menu','官网菜单',[['Dürüm','薄饼烤肉卷，起价',9],['Dürüm XL','加大烤肉卷',15],['Döner Box · Medium','中份烤肉薯条盒',11]],'Un dürüm au poulet, à emporter, s’il vous plaît.','请给我一个鸡肉卷，打包。'],
  links:[['大广场重建史','https://whc.unesco.org/uploads/nominations/857.pdf#page=10'],['圣路易校区交通','https://uclouvain.be/fr/sites/saint-louis-bruxelles/contacts-acces-et-plans'],['布鲁塞尔地铁','https://www.stib-mivb.be/accueil/voyager/temps-reel/lignes?direction=f&line=6']]
 },
 pisa:{
  title:'从车站穿过阿尔诺河',cover:'warno',day:25,hours:'1.5–2.5 小时',street:'意大利大街 · 博尔戈拱廊 · 圣玛利亚街',
  intro:'把斜塔放在最后。途中有街头壁画、河岸彩色房子和骑士广场。早上先走到斜塔，回程再吃午饭也顺路。',
  rail:'从 Pisa Centrale 火车站出发。比萨没有地铁，返程可步行，或在奇迹广场附近查询开往 Stazione 的公交。',short:'还要回中央站去佛罗伦萨。下方里程为单程，步行折返另留约 35–45 分钟。午饭前店还没开，就把第 4 站放到回程。',
  stops:[
   ['比萨中央站','Pisa Centrale','起点',null,'出站先确认行李寄存和取件时间。沿车站前方大道走向维托里奥·埃马努埃莱二世广场。'],
   ['凯斯·哈林壁画','Largo Keith Haring','历史',null,'1989 年，凯斯·哈林在圣安东尼奥教堂旁的修道院外墙画下《Tuttomondo》。退到小广场另一边，看看人物如何彼此连接。'],
   ['中桥与彩色河岸','Corso Italia · Ponte di Mezzo','街景','warno','沿意大利大街向北到中桥。站在桥中间看两岸的暖色外墙，过桥后沿拱廊街 Borgo Stretto 转进小巷。'],
   ['老城薄饼店','Il Montino','菜单','cecina','在拱廊街以西找 Via del Monte 1 号。午餐先点一片热的鹰嘴豆饼，再决定要不要加一份披萨。'],
   ['骑士广场与高等师范学校','Piazza dei Cavalieri','大学','wcavalieri','穿过小巷走进开阔的骑士广场。卡罗瓦纳宫是比萨高等师范学校的主楼，站远一点才看得出整面墙上密密的装饰纹样。'],
   ['圣玛利亚街尽头的斜塔','Via Santa Maria · Piazza del Duomo','终点','pisa','沿圣玛利亚街走向奇迹广场。先拍屋檐之间露出的钟塔，再绕到草坪边把主教堂和斜塔一起收进画面。']
  ],
  menu:['Via del Monte 1, Pisa','https://www.pizzeriailmontino.it/il-menu','店家菜单',[['Cecina','鹰嘴豆薄饼',4],['Schiacciata farcita','夹馅扁面包',7],['Pizza','披萨',9]],'Una fetta di cecina, per favore.','请给我一片鹰嘴豆薄饼。'],
  links:[['市旅游局 · 壁画','https://www.turismo.pisa.it/cultura/dettaglio/Keith-Haring-murale-Tuttomondo?context=224'],['骑士广场与学校','https://turismo.pisa.it/luogo/piazza-dei-cavalieri-normale?context=6592'],['公交查询','https://www.at-bus.it/it']]
 },
 florence:{
  title:'市场、画院街和老桥',cover:'wponte',day:25,hours:'2–3 小时',street:'阿连托街 · 里卡索利街 · 卡尔扎约利街',
  intro:'午后从火车站出发，穿过市场和大学区，沿着教堂穹顶一路走到河边。把最好的光线留给老桥。',
  rail:'从 Firenze Santa Maria Novella 站出发，站外有城市电车。老城内全程步行，老桥北岸可沿原路返回。',short:'下午到得晚就从市场直奔主教堂，略过第 3 站。想上米开朗琪罗广场需另留上坡和返程时间。',
  stops:[
   ['新圣母玛利亚车站','Firenze SMN','起点',null,'先到住宿处放行李。从车站东侧往圣洛伦佐方向走，经 Via dell’Ariento 找市场。'],
   ['中央市场里的牛肚包','Famiglia Bambi','菜单','wmarket','在中央市场找 Bambi 柜台。如果刚在比萨吃完午饭，可以先逛一圈，和旅伴分一只牛肚包。'],
   ['圣马可广场与佛罗伦萨大学','Piazza San Marco','大学','wsanmarco','广场 4 号是大学校部，沿街看外观即可。离开广场沿 Via Ricasoli 向南，经过美术学院一带，前方就是主教堂。'],
   ['主教堂的彩色大理石','Piazza del Duomo','街景','florence','从北侧走近穹顶，绕到洗礼堂一侧看正立面。沿 Via dei Calzaiuoli 的橱窗往南走，留意突然出现的钟楼。'],
   ['领主广场的圆形铭牌','Piazza della Signoria','历史','wsignoria','在海神喷泉前的地面找一块圆形纪念牌。1498 年 5 月 23 日，萨伏那洛拉和两名同伴在这里被处决，遗体随后被焚。'],
   ['乌菲齐长廊','Piazzale degli Uffizi','建筑','wuffizi','从旧宫旁走进两列长廊之间的广场。用尽头的开口框住阿尔诺河，沿外侧公共通道走，不用进美术馆。'],
   ['老桥与河岸','Ponte Vecchio','终点','ponte','先在桥东侧的河岸拍桥上房屋，再走上桥。傍晚从桥中央开阔处向西看水面，光线好时能看见下一座桥的轮廓。']
  ],
  menu:['Mercato Centrale, Piazza del Mercato Centrale, Firenze','https://www.mercatocentrale.it/firenze/artigiani/il-lampredotto-famiglia-bambi/','市场档口介绍',[['Panino al lampredotto','托斯卡纳牛肚包',7],['Salsa verde','可询问是否加欧芹青酱',null],['Piccante','想吃辣可以问辣酱',null]],'Un panino al lampredotto con salsa verde, per favore.','请给我一个加青酱的牛肚包。'],
  links:[['大学校部','https://www.unifi.it/it/ateneo/chi-siamo/organi/rettrice-e-prorettori'],['领主广场的历史','https://www.feelflorence.it/fr/lieux-dinteret/piazza-della-signoria'],['电车线路','https://www.gestramvia.it/']]
 },
 rome:{
  title:'从喷泉走到台伯河对岸',cover:'wtrastevere',day:27,hours:'3–4 小时',street:'许愿池小巷 · 纳沃纳广场 · 莫罗街',
  intro:'从西班牙阶梯顺着水声找许愿池，在老大学外看螺旋塔顶，过桥后钻进特拉斯提弗列的石板路。',
  rail:'地铁 A 线 Spagna 出站，终点是 Piazza Sidney Sonnino，附近可查 Belli 等电车站及公交接驳。',short:'只想走老城，可在第 5 站结束，往南到 Largo di Torre Argentina 转公交。进入万神殿另留购票和排队时间。',
  stops:[
   ['西班牙广场','Piazza di Spagna','起点','wspagna','从地铁口走到阶梯下的破船喷泉。站在广场一侧，把喷泉、阶梯和顶上的双塔拍进一张照片。'],
   ['许愿池的窄巷','Via della Stamperia · Trevi','街景','trevi','沿 Via di Propaganda 一带向南，接近喷泉时，留意街巷里突然变大的水声。只从广场看景即可继续散步。'],
   ['万神殿前的圆形广场','Via dei Pastini','建筑','pantheon','从许愿池向西，循 Via di Pietra 和 Via dei Pastini 的小店走。宽阔的石柱门廊会在巷子尽头突然出现。'],
   ['罗马大学旧址','Sant’Ivo alla Sapienza','大学','wivo','在 Corso del Rinascimento 一侧看智慧宫。这座宫殿曾是罗马大学的校址，直到 1935 年。庭院开放时可入内寻找螺旋形的塔顶。'],
   ['藏在广场下的体育场','Piazza Navona','历史','navona','先走到广场北端，再沿长边往回看。纳沃纳广场保留了古罗马图密善体育场的轮廓，弧形的一端最容易看出看台的走向。'],
   ['鲜花广场到西斯托桥','Campo de’ Fiori · Ponte Sisto','街景','wsistobridge','经鲜花广场和小巷来到步行桥。停在桥中间看台伯河两岸，过桥走 Via del Moro，房子之间的距离会突然变窄。'],
   ['巷子里的炸饭团','Supplì Roma','菜单','suppli','穿过圣母广场一带，在圣方济各街 137 号找炸饭团。先买一颗热的，等里面的馅稍凉再掰开。'],
   ['松尼诺广场','Piazza Sidney Sonnino','终点',null,'回到电车经过的主干道。想继续逛就回到西侧的彩墙小街，准备回住处就用 ATAC 查询最近的可用车站。']
  ],
  menu:['Via di S. Francesco a Ripa 137, Roma','https://www.suppliroma.it/le-nostre-specialita/','店家菜单',[['Supplì','番茄炸饭团',3],['Marinara','番茄蒜香披萨，一份',5],['Amatriciana','番茄猪颊肉意面',10]],'Due supplì da portare via, per favore.','请给我两个炸饭团，打包。'],
  links:[['罗马旅游局 · 智慧宫','https://www.turismoroma.it/it/node/718'],['纳沃纳广场','https://www.turismoroma.it/en/places/navona-square'],['ATAC 交通','https://viaggiacon.atac.roma.it/']]
 },
 milan:{
  title:'玻璃穹顶、画院和老电车',cover:'wtram',day:30,hours:'2–3 小时',street:'长廊十字街 · 威尔第街 · 布雷拉街',
  intro:'从大教堂广场出发，经歌剧院走进布雷拉。路上试试用同一个角度，拍下玻璃穹顶、画院拱廊和穿过老城的电车。',
  rail:'Duomo 站可搭 M1、M3，终点 Cairoli 站可搭 M1。',short:'想把城堡留到 31 日，可以在第 5 站后去 Lanza 乘 M2。前一晚坐夜巴，早到米兰时先寄存行李。',
  stops:[
   ['大教堂广场','Piazza del Duomo','起点','milan','从地铁口出来先看白色尖塔。想拍全景，往广场西边退，让地面铺装成为引导线。'],
   ['老面包房的炸馅饼','Luini','菜单','panzerotti','往教堂北侧绕一点路，到 Via Santa Radegonda 16 号。刚炸好的半月形馅饼很烫，可以先掰开散热。'],
   ['长廊中央的十字路口','Galleria Vittorio Emanuele II','建筑','galleria','从侧面走进长廊，站到八角形中庭的边缘拍玻璃顶。沿北侧出口去斯卡拉广场。'],
   ['斯卡拉歌剧院与电车','Piazza della Scala','街景','wscala','在广场人行道等一班电车经过，试试把车身和剧院外墙叠在一起。之后从 Via Giuseppe Verdi 走向布雷拉。'],
   ['布雷拉美术学院','Via Brera 28','大学','wbrera','1776 年，布雷拉已开始为美术学院教学收藏作品。1809 年，画廊正式成立。在允许进入的区域看回廊，参观画廊则另行安排。'],
   ['布雷拉巷子到城堡','Piazza del Carmine · Foro Buonaparte','历史','sforza','沿街看小画廊、咖啡馆和阳台，从卡尔米内广场一带向西去城堡。留意红砖门楼怎样从街角慢慢露出来。'],
   ['开罗利地铁站','Cairoli · M1','终点',null,'从城堡门口沿 Via Luca Beltrami 走到圆形广场。转身再看一次门楼，想继续走还可以沿 Via Dante 返回大教堂。']
  ],
  menu:['Via Santa Radegonda 16, Milano','https://www.luini.it/luini_fritto.html','店家口味介绍',[['Mozzarella e pomodoro','马苏里拉番茄炸馅饼',4],['Specialità stagionali','季节限定口味，先问当天供应',5]],'Un panzerotto classico, per favore.','请给我一个经典口味的炸馅饼。'],
  links:[['布雷拉画廊历史','https://pinacotecabrera.org/en/about-us/history/'],['米兰公共交通','https://www.atm.it/']]
 },
 amsterdam:{
  title:'从中央站出发的运河环线',cover:'wdamrak',day:32,hours:'2–3 小时',street:'达姆拉克大街 · 卡尔弗街 · 绅士运河',
  intro:'把行李留在合适的寄存点，轻装看运河山墙、老广场和大学礼堂。最后沿水面走回车站，留出回机场的余量。',
  rail:'从 Schiphol Airport 搭火车到 Amsterdam Centraal，步行从车站南侧出发。市区可用 Rokin 和 Centraal Station 之间的 52 号地铁缩短回程。',short:'按 11:00 落地、20:00 起飞的计划，先确认值机、行李和返程列车，再决定能走多久。若时间紧，走到水坝广场就回站。路线时间不含出入机场。',
  stops:[
   ['中央车站南广场','Amsterdam Centraal','起点','centraal','出站先回头拍红砖立面，记住返程入口。面向市中心，沿 Damrak 大街往南走。'],
   ['水面上的山墙屋','Damrak','街景','wdamrak','沿游船码头边走，隔水看对面一排房子。手机镜头往下压一点，把屋顶和水里的倒影各留一半。'],
   ['水坝广场','Dam · Kalverstraat','建筑','dam','从达姆拉克大街走进广场，西边是阿姆斯特丹王宫。由卡尔弗街向南穿过购物街，往 Spui 方向走。'],
   ['斯普伊广场与大学礼堂','Spui · Singel 411','大学','wspui','留意广场和辛格运河交接处的老路德教堂。阿姆斯特丹大学把这里用作礼堂，散步时在外面看看即可。'],
   ['热焦糖饼','Hans Egstorf','菜单','stroop','从 Spui 往 Spuistraat 走，在 274 号买一张现烤的。时间紧时跳过排队，直接往北去运河。'],
   ['绅士运河的弯道','Herengracht','历史','amsterdam','17 世纪阿姆斯特丹扩建运河带。站在桥上观察弧形水道和横向小街交织的样子，再选一栋山墙拍近景。'],
   ['折返中央站','Nieuwendijk · Stationsplein','终点',null,'从绅士运河北段转向中央站。看车站屏幕确认去 Schiphol Airport 的列车和站台，避免按固定站台找车。']
  ],
  menu:['Spuistraat 274, Amsterdam','https://stroopwafel.com/pages/store-locations','店铺与营业时间',[['Verse stroopwafel','现烤焦糖饼，一张',5],['Classic stroopwafels','原味包装饼，伴手礼参考',10]],'Eén verse stroopwafel, alstublieft.','请给我一张现烤的焦糖饼。'],
  links:[['大学礼堂','https://www.uva.nl/contact/locaties/aula-oude-lutherse-kerk'],['运河带历史','https://whc.unesco.org/en/urban-heritage-atlas/Amsterdam/'],['机场列车','https://www.ns.nl/en/travel/destinations/taking-the-train-to-the-airport']]
 }
}
const walkKeys=Object.keys(WALKS)
const currentWalk=()=>walkKeys.find(k=>location.hash==='#walk-'+k)
for(const [k,w] of Object.entries(WALKS)){
 const {pts,legs}=WALK_PATHS[k]
 w.distance=(legs.reduce((t,a)=>t+a[0],0)/1000).toFixed(1)
 w.photos=[...new Set([w.cover,...w.stops.map(s=>s[3]).filter(Boolean)])]
 w.ref='walk'+k
 ITEM[w.ref]={id:w.ref,name:'城市漫步 · '+w.title,en:w.street,city:k,type:'other',pic:w.cover,p:pts[0],walk:true}
}
function routeStats(w){
 return `<span>${ico('footprints',16)}${w.distance} 公里</span><span>${ico('clock',16)}${w.hours}</span><span>${ico('map-pin',16)}${w.stops.length} 站</span>`
}
const walkedCount=k=>WALKS[k].stops.filter((_,i)=>trip.walked?.[k+i]).length
function walkListing(){
 return `<div class="walk-cards">${walkKeys.filter(k=>area==='all'||area===k).map(k=>{
 const w=WALKS[k],c=CITY[k],n=walkedCount(k)
 return `<a class="walk-preview" href="#walk-${k}">
 <div class="walk-preview-img">${pic(w.cover,w.title)}<b>${flag(c)}${c.name}</b><span>${n?'已打卡 '+n+'/'+w.stops.length:dt(w.day)+' 推荐'}</span></div>
 <div class="walk-preview-copy"><h2>${w.title}${ico('arrow-up-right',20)}</h2><p>${w.street}</p><div class="walk-stats">${routeStats(w)}</div></div></a>`
 }).join('')}</div>`
}
function shopMenu(k){
 const [address,url,label,items,order,meaning]=WALKS[k].menu
 const s=k==='paris'||k==='brussels'
 return `<details class="walk-menu" open><summary>${ico('utensils',16)}看菜单与点单用语${ico('chevron-down',15)}</summary><div>
 <p>${address}</p>${items.map(([name,dish,v])=>`<div class="walk-dish"><div><b>${name}</b><small>${dish}</small></div>${v?`<div><b>€${v.toFixed(2)}</b><small>约 ¥${Math.round(v*rate('EUR'))}</small></div>`:''}</div>`).join('')}
 <span class="order-line">${order}<small>${meaning}</small></span>
 <small>${s?'官网参考价，出行时可能调整。':'金额为模拟估价，口味和售价以当天供应为准。'} 配图为街区或同类菜品示例。${ext(url,label+' ↗')}</small></div></details>`
}
function stopButton(key){
 const yes=trip.walked?.[key]===true
 return `<button type="button" data-act="walkCheck:${key}" aria-pressed="${yes}" class="mark-walk${yes?' checked':''}">${ico(yes?'circle-check':'circle',17)}${yes?'已打卡':'打卡'}</button>`
}
function walkStep(k,s,i){
 const w=WALKS[k],{pts,legs}=WALK_PATHS[k],p=pts[i],last=legs[i-1]
 const [title,local,tag,img,desc]=s
 return `<article class="walk-stop" id="stop${i}">
 ${last?`<div class="between-stops">${ico('footprints',14)}步行 ${last[0]} 米 · 约 ${Math.max(1,Math.round(last[0]/70))} 分钟</div>`:''}
 <div class="walk-point"><span class="step-id">${i+1}</span><div class="walk-info">
 <div class="walk-stop-caption"><span>${tag}</span><span>${local}</span></div><h2>${title}</h2>
 ${img?btn('walkPhoto:'+w.photos.indexOf(img),pic(img,title)+ico('expand',17),'walk-shot','放大照片 · '+title):''}
 <p>${desc}</p>
 ${tag==='菜单'?shopMenu(k):''}
 ${k==='brussels'&&i===2?`<div class="walk-detour"><b>顺路找丁丁</b><p>先逛广场东侧的丁丁店，再往撒尿小童方向走。在 Rue de l’Étuve 37 号抬头看消防梯。</p>${btn('item:tinbe','丁丁店 · 营业时间 ↗')}${btn('item:tinmur','漫画墙 · 看位置 ↗')}</div>`:''}
 <div class="walk-actions">${stopButton(k+i)}${btn('walkLocate:'+i,ico('map-pin',16)+'地图定位')}${ext('https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+encodeURIComponent(p.join(',')),ico('navigation',16)+'步行导航')}</div>
 </div></div></article>`
}
function walkProgress(k){
 const count=walkedCount(k),n=WALKS[k].stops.length
 return `<div class="walk-progress"><span style="width:${100*count/n}%"></span></div><span>共同打卡 ${count} / ${n}</span>`
}
function walkPage(k){
 const w=WALKS[k],c=CITY[k],saved=trip.events.find(e=>e.ref===w.ref),m=METRO.find(x=>x.id===k)
 const menuIndex=w.stops.findIndex(s=>s[2]==='菜单'),campus=w.stops.findIndex(s=>s[2]==='大学')
 const history=w.stops.findIndex(s=>s[2]==='历史')
 const {pts}=WALK_PATHS[k]
 let chunks=[]
 for(let i=0;i<pts.length-1;i+=4){
  let group=pts.slice(i,i+5),url=dirs(group[0],group.at(-1))+'&waypoints='+encodeURIComponent(group.slice(1,-1).map(p=>p.join(',')).join('|'))
  chunks.push(ext(url,`导航 ${i+1}–${i+group.length} 站 ↗`))
 }
 return `<section class="shell inner walk-guide">
 <div class="walk-head"><a href="#walks">${ico('arrow-left',16)}城市漫步</a><div>${flag(c)}${c.name} · ${dt(saved?.date||w.day)}${saved?'':' 推荐'}</div>
 ${btn(saved?'viewday:'+saved.id:'include:'+w.ref,ico(saved?'calendar-check':'plus',16)+(saved?'查看行程':'加入行程'),'primary')}</div>
 <div class="walk-banner">${pic(w.cover,w.title)}<div><h1>${w.title}</h1><p>${w.street}</p><div class="walk-stats">${routeStats(w)}</div></div>${btn('walkPhoto:0',ico('images',17)+w.photos.length+' 张照片','walk-album')}</div>
 <div class="walk-layout">
 <aside class="walk-side" id="walk-map-area"><div class="walk-map-box"><div id="walkmap" class="map"></div>
 ${btn('walkFit',ico('expand',16)+'全程','walk-fit')}</div>
 <div class="walk-track">${walkProgress(k)}</div>
 <div class="walk-links">${chunks.join('')}${m?btn('metro:'+k,ico('train-front',16)+'线路图'):''}</div>
 <small>实线为步行参考，点击数字查看沿途各站。导航按路段打开，实际路线可能调整。</small></aside>
 <div class="walk-story">
 <p class="walk-lead">${w.intro}</p>
 <div class="walk-hints"><p>${ico('train-front',17)}<span>${w.rail}</span></p><p>${ico('clock',17)}<span>${w.short}</span></p></div>
 <nav class="walk-jumps">${btn('walkSkip:0','起点')}${btn('walkSkip:'+menuIndex,'小店菜单')}${btn('walkSkip:'+campus,'大学')}${btn('walkSkip:'+history,'历史')}${btn('walkSkip:'+(w.stops.length-1),'终点')}</nav>
 ${w.stops.map((s,i)=>walkStep(k,s,i)).join('')}
 <div class="walk-foot"><h3>行前查阅</h3><p>时间包含沿途短暂停留，未计入进馆、排队或正式用餐。学校以外观为主，开放范围以现场为准。</p><div>${w.links.map(([label,url])=>ext(url,label+' ↗')).join('')}</div>
 <div>${btn('localFood:'+k,ico('utensils',16)+'附近美食','soft')}<a class="soft" href="#walks">其他路线 ${ico('arrow-right',16)}</a></div></div>
 </div></div></section>`
}
function walkPhoto(k,i){
 const w=WALKS[k],id=w.photos[i],n=w.photos.length,cap=w.stops.find(s=>s[3]===id)?.[0]||w.title
 const d=dialog(`${CITY[k].name} · ${i+1} / ${n}`,`<div class="item-img">${pic(id,cap)}${btn('walkFlip:'+((i+n-1)%n),ico('chevron-left',22),'glass previous','上一张')}${btn('walkFlip:'+((i+1)%n),ico('chevron-right',22),'glass next','下一张')}</div><div class="item-info"><h3>${cap}</h3>${creditLine(id)}</div>`,'walk-viewer')
 d.addEventListener('keydown',ev=>{if(['ArrowLeft','ArrowRight'].includes(ev.key))$(ev.key==='ArrowLeft'?'.previous':'.next',d).click()})
}
function makeWalkMap(k){
 const m=mainMap=mapAt('walkmap',false),{pts,legs}=WALK_PATHS[k]
 for(let [,path] of legs)line(m,path)
 WALKS[k].stops.forEach(([title,local,tag,img],i)=>{
  const content=`<small>${local}</small>${btn('walkSkip:'+i,(img?pic(img,title):'')+'查看这一站 →','walk-popup')}`
  pin(m,pts[i],i,title,content,i+1,trip.walked?.[k+i]?'visited':tag==='菜单'?'shop-pin':'')
 })
 fit(m,pts,16,30)
}
function walkAction(a,id){
 const k=currentWalk(),w=WALKS[k],i=Number(id)
 if(!w)return
 if(a==='walkCheck'){
  trip.walked??={}
  trip.walked[id]=!trip.walked[id]
  const card=$('[data-act="walkCheck:'+id+'"]')
  card.outerHTML=stopButton(id)
  $('.walk-track').innerHTML=walkProgress(k)
  const n=+id.slice(k.length),checked=trip.walked[id]
  mainMap.points[n].setIcon(markerHTML(n+1,checked?'visited':w.stops[n][2]==='菜单'?'shop-pin':''))
  save(checked?'已打卡，旅伴也能看到':'已取消打卡')
 }
 if(a==='walkFit'){mainMap.closePopup();fit(mainMap,WALK_PATHS[k].pts,16,30)}
 if(a==='walkPhoto'||a==='walkFlip'){
  if(a==='walkFlip')topDialog()?.close()
  walkPhoto(k,i)
 }
 if(a==='walkSkip'||a==='walkLocate'){
  const card=$('#stop'+i),locate=a==='walkLocate'
  $$('.walk-stop.active').forEach(el=>el.classList.remove('active'))
  card.classList.add('active')
  if(locate||innerWidth>850){
   mainMap.setView(WALK_PATHS[k].pts[i],16,{animate:false})
   mainMap.points[i].openPopup()
  }
  if(locate){if(innerWidth<=850)$('#walk-map-area').scrollIntoView({block:'start'})}
  else card.scrollIntoView({block:'start'})
 }
}
