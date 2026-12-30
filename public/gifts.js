'use strict'
const giftCities=['paris','brussels','pisa','florence','rome','milan','amsterdam']
const giftCatalog=[
 ['paris',20,'法式薰衣草香皂',3,60,'家人','蒙马特 · 阿贝斯广场附近香皂店'],
 ['paris',21,'巴黎艺术明信片',6,15,'同学和朋友','卢浮宫 · 博物馆商店'],
 ['brussels',23,'比利时巧克力礼盒',3,90,'家人和朋友','大广场周边 · 巧克力专门店'],
 ['pisa',25,'比萨斜塔冰箱贴',3,25,'朋友','奇迹广场周边 · 纪念品摊位'],
 ['florence',25,'皮革钥匙扣',2,80,'家人','圣洛伦佐市场附近 · 皮具店'],
 ['florence',25,'手工花纸书签',4,20,'同学','老桥附近 · 手工纸品店'],
 ['rome',26,'斗兽场磁贴',4,25,'朋友','斗兽场附近 · 纪念品店'],
 ['rome',27,'罗马街景插画',3,30,'朋友','纳沃纳广场附近 · 画铺'],
 ['milan',30,'意式浓缩咖啡粉',2,70,'家人','米兰大教堂附近 · 咖啡店'],
 ['milan',31,'意式杏仁脆饼',2,45,'朋友','布雷拉街区 · 面包房或超市'],
 ['amsterdam',32,'荷兰焦糖华夫饼',3,45,'家人和朋友','中央车站附近 · 超市'],
 ['amsterdam',32,'彩绘木鞋挂件',2,45,'朋友','水坝广场附近 · 纪念品店']
]
const souvenirs=[
 ['paris',20,'巴黎地铁入口徽章',8,'蒙马特周边 · 交通主题纪念品店','拍下阿贝斯站绿色入口，找一枚造型相似的徽章别在背包上。'],
 ['paris',22,'地铁线路图帆布袋',15,'巴黎市中心 · 交通文创店','挑一只印有线路图的布袋，旅行时装手信，回学校还能装书。'],
 ['brussels',23,'布鲁塞尔漫画版画',9,'比利时漫画中心附近 · 书店','把大广场的实景照片和漫画里的街角放在同一页，找找画家画的是哪条街。'],
 ['pisa',25,'迷你斜塔桌面摆件',6,'奇迹广场周边 · 纪念品摊','可以把小塔放在镜头前，和真正的比萨斜塔拍一张错位合照。'],
 ['florence',25,'佛罗伦萨花纸旅行本',12,'老桥周边 · 传统纸品店','挑一本能摊平的小本子，贴上 OUIGO 车票、地铁票和沿途拍的照片。'],
 ['rome',26,'斗兽场浮雕纪念章',5,'斗兽场周边 · 纪念品店','适合收集城市印记。挑一枚带拱门浮雕的，配上你在斗兽场拍的照片。'],
 ['milan',30,'米兰复古电车模型',18,'大教堂周边 · 模型店或纪念品店','先拍一张橙色老电车，再照着照片挑车身和车窗最像的一款。'],
 ['amsterdam',32,'蓝白瓷运河屋',11,'水坝广场附近 · 陶瓷礼品店','在绅士运河找一栋喜欢的山墙，挑个相似的迷你瓷屋送给家人。'],
 ['amsterdam',32,'双发客机小模型',20,'史基浦机场 · 航空礼品店','留到返程再买。对照登机口的飞机挑涂装，把它和 MF812 登机牌摆在一起。']
]
// Append new art so already-saved picture numbers stay stable.
const fanStart=souvenirs.length
let giftPriority=[]
const localIdeas={parc:[9],roland:[12],acm:[10],inter:[11],sansiro:[10,11],calcio:[14],olimp:[13],arena:[15],tinbe:[16],tinmur:[16],comics:[16],herge:[16]}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href="#ideas"]')
 if(link)giftPriority=localIdeas[link.dataset.giftSpot]||[]
})
function ideaRank(i){return giftPriority.includes(i)?2:i>=fanStart?1:0}
souvenirs.push(
 ['paris',22,'巴黎圣日耳曼球迷围巾',25,'王子公园球场周边 · PSG 商店','拍球场外墙时就能围上。选普通红蓝配色，回学校也可以配冬衣。'],
 ['milan',30,'AC 米兰红黑球衣徽章',7,'Casa Milan · 米兰之家商店','给红黑球迷留一枚。和蓝黑款分开写收礼人，回家才不会送反。'],
 ['milan',30,'国际米兰球衣钥匙扣',9,'San Babila · Inter Store','给国米球迷找一只蓝黑配色钥匙扣，配上同一座球场的另一张照片。'],
 ['paris',22,'红土网球拍胸针',8,'罗兰·加洛斯 · 网球纪念品店','一枚小球拍别在帆布袋上。找不到胸针也可以换成球拍钥匙圈。'],
 ['rome',27,'罗马红黄迷你队旗',12,'罗马市区 · AS Roma Store','适合挂在宿舍书桌边。收进行李前垫张硬纸板，旗尖不会折。'],
 ['florence',25,'紫百合针织帽',20,'佛罗伦萨老城 · Fiorentina Store','给冬天常去看球的朋友挑一顶紫色帽子。没去球场也能带回球队的颜色。'],
 ['amsterdam',32,'阿贾克斯迷你足球',15,'克鲁伊夫竞技场 · 球迷商店','喜欢踢球的朋友可以选小号纪念球。转机时间紧就跳过，不为买球专程折返。'],
 ['brussels',23,'丁丁登月火箭小摆件',22,'大广场旁 · 丁丁店 Rue de la Colline 13','选书架能摆下的迷你红白格火箭。大号超预算的话，换成同图案的徽章。'],
 ['brussels',23,'比利时公路车磁贴',6,'马罗勒旧货市场 · 骑行主题摊位','给爱骑行的朋友找一辆国家队配色的小单车。也可以看看老车赛徽章。']
)
const giftPictures=[...giftCatalog,...souvenirs]
function ideaPage(){
 if(member!=='all'&&!person())member=members()[0].id
 const rows=giftRows(),cap=(trip.budget.giftLimit??1500)*(member==='all'?members().length:1)
 return `<section class="shell inner ideas-page"><div class="section-heading"><h1>伴手礼灵感</h1>
 <a href="#gifts" class="soft">${ico('list-checks',18)}购物清单</a></div>
 <p class="idea-intro">从球场看台到丁丁的登月火箭，挑一件朋友一眼就认得的礼物。</p>
 <div class="idea-total"><span>${ico('wallet',18)} 清单 ${money(costSum(rows))} / 预算 ${money(cap)}</span><span>以下为模拟估价与 AI 示意图，保存后才计入预算。购买地点仅供参考。</span></div>
 <div class="gift-grid">${souvenirs.map((item,i)=>[item,i]).sort((a,b)=>ideaRank(b[1])-ideaRank(a[1])).map(([[k,day,name,price,where,why],i])=>{
 const art=giftCatalog.length+i,c=CITY[k],saved=rows.find(x=>x.gift?.art===art)
 return `<article class="gift-card idea"><div class="gift-image">${giftArt(art)}<span class="gift-city">${flag(c)}${c.name}</span></div>
 <div class="gift-body"><h3>${name}</h3><p>${why}</p><div class="gift-detail">${ico('map-pin',16)}${where}</div>
 <div class="between"><span class="gift-price"><b>€${price}</b> ≈ ¥${Math.round(price*rate('EUR'))}</span>${saved?btn('giftEdit:'+saved.id,ico('check',15)+'已加入','soft'):btn('giftIdea:'+i,ico('plus',16)+'选这件','primary')}</div></div></article>`
 }).join('')}</div></section>`
}
function ideaDraft(i){
 const [city,day,title,amount,shop]=souvenirs[i]
 return {title,day:dates(city).includes(day)?day:dates(city)[0]||day,amount,currency:'EUR',scope:member==='all'?'each':member,note:'',simulated:true,
 gift:{city,shop,recipient:'',qty:1,art:i+giftCatalog.length}}
}
function replacementOptions(){
 const pending=giftRows().filter(x=>!x.paid&&x.simulated)
 return moneySelect('replace','如何加入清单',[['','新增一项'],...pending.map(x=>[x.id,`替换 ${x.title}（${money(cost(x))}）`])],'')
}

function giftDefaults(){
 return giftCatalog.map(([city,day,name,qty,unit,recipient,shop],art)=>({
  id:'eugift'+art,title:CITY[city].name+' · '+name,day,note:'',amount:qty*unit,currency:'CNY',local:'EUR',
  paid:false,scope:'each',simulated:true,category:'other',bucket:'gift',gift:{city,qty,recipient,shop,art}
 }))
}
let giftFilter='all',giftCity='all'
const giftRows=()=>forMember().filter(e=>expenseGroup(e)==='gift').sort((a,b)=>a.day-b.day)
const giftName=e=>e.title.replace(/^(巴黎|布鲁塞尔|比萨|佛罗伦萨|罗马|米兰|阿姆斯特丹) · /,'')
function giftInfo(e){
 const city=giftCities.find(k=>e.title.startsWith(CITY[k].name))||giftCities.find(k=>dates(k).includes(e.day))||'paris'
 return {city,qty:1,shop:'',recipient:'',art:-1,...e.gift}
}
function giftArt(i){
 if(!giftPictures[i])return `<span class="gift-art blank-art">${ico('gift',36)}</span>`
 const idea=i>=giftCatalog.length,fan=i>=giftCatalog.length+fanStart,n=idea?i-giftCatalog.length-(fan?fanStart:0):i,w=idea?3:4
 return `<span class="gift-art${idea?' idea-art':''}${fan?' fan-art':''}" role="img" aria-label="${giftPictures[i][2]}示意图" style="background-position:${n%w*100/(w-1)}% ${Math.floor(n/w)*50}%"></span>`
}
function giftCard(e){
 const g=giftInfo(e),c=CITY[g.city],n=cost(e),count=g.qty*(e.scope==='each'&&member==='all'?members().length:1)
 return `<article class="gift-card ${e.paid?'bought':''}">
 <button type="button" class="gift-open" data-act="giftEdit:${e.id}" aria-label="编辑${html(e.title)}">
 <span class="gift-image">${giftArt(g.art)}<span class="gift-city">${flag(c)}${c.name}</span></span>
 <span class="gift-body"><span class="between gift-title"><b>${html(giftName(e))}</b>${ico('pencil',16)}</span>
 <span class="gift-detail">${ico('users',16)}${html(g.recipient||'填写收礼人')}</span>
 <span class="gift-detail">${ico('map-pin',16)}${html(g.shop||'填写购买地点')}</span>
 <span class="gift-detail">${ico('calendar',16)}${dt(e.day)} · ${html(scopeTitle(e.scope))} · ${count} 件</span>
 <span class="gift-price"><b>${money(n)}</b> ≈ ${money(n/rate('EUR'),'EUR')}</span></span></button>
 <div class="gift-status"><label><input type="checkbox" data-buy="${e.id}" aria-label="${html(e.title)}已购买" ${e.paid?'checked':''}>${e.paid?'已购买':'待购买'}</label>
 ${e.simulated?'<em>模拟数据</em>':e.paid?'<small>已记入支出</small>':'<small>已列入计划</small>'}</div></article>`
}
function giftPage(){
 if(member!=='all'&&!person())member=members()[0].id
 const rows=giftRows(),bought=rows.filter(e=>e.paid),used=costSum(bought),all=costSum(rows),cap=(trip.budget.giftLimit??1500)*(member==='all'?members().length:1)
 const match=rows.filter(e=>(giftCity==='all'||giftCity===giftInfo(e).city)&&(giftFilter==='all'||e.paid===(giftFilter==='yes')))
 const amt=n=>`${money(n)} <small>≈ ${money(n/rate('EUR'),'EUR')}</small>`
 return `<section class="shell inner gift-page"><div class="section-heading"><h1>伴手礼清单</h1>
 <div class="money-actions">${btn('giftBudget',ico('wallet',17)+'预算','soft')}${btn('giftEdit',ico('plus',17)+'添加礼物','primary')}</div></div>
 ${members().length>1?`<div class="members">${[...members(),{id:'all',name:'全员合计'}].map(p=>btn('member:'+p.id,html(p.name),member===p.id?'current':'')).join('')}</div>`:''}
 <div class="gift-totals">
 <div class="gift-target"><button data-act="giftLimit">${member==='all'?'全员':'每人'}伴手礼预算 ${ico('pencil',15)}</button><strong>${amt(cap)}</strong>
 <div class="gift-bar"><span style="width:${Math.min(100,used/(cap||1)*100)}%"></span></div>
 <span>${bought.length} / ${rows.length} 款已购买</span></div>
 <div>已购买<strong>${amt(used)}</strong></div><div>待购买<strong>${amt(all-used)}</strong></div>
 <div class="${all>cap+.005?'over':''}">清单合计<strong>${amt(all)}</strong><span>${Math.abs(all-cap)<.005?'预算已分配完':(all>cap?'预计超出 ':'还可安排 ')+money(Math.abs(all-cap))}</span></div>
 </div>
 <a href="#ideas" class="gift-jump ideas-link"><span class="idea-mini">${giftArt(21)}${giftArt(22)}${giftArt(28)}</span>伴手礼灵感 <span>再看 ${souvenirs.length} 款 ${ico('chevron-right',16)}</span></a>
 <div class="gift-tools">${tabs([['all','全部'],['no','待购买'],['yes','已购买']],giftFilter,'giftFilter')}
 ${ledgerSelect('giftCity','筛选购买城市',[['all','全部城市'],...giftCities.map(k=>[k,CITY[k].name])],giftCity)}</div>
 <div class="gift-note">点图片可改收礼人、数量、地点和价格。勾选后按当前金额记入已支出。图片为 AI 示意图，店铺位置为建议。</div>
 <div class="gift-grid">${match.map(giftCard).join('')||'<p class="notice">没有符合条件的伴手礼。</p>'}</div></section>`
}
function giftEdit(id,draft){
 const old=trip.budget.expenses.find(x=>x.id===id),city=giftCity==='all'?'paris':giftCity
 const e=old||draft||{title:'',day:dates(city)[0]||20,currency:'EUR',scope:member==='all'?'split':member,note:'',gift:{city}}
 const g=giftInfo(e)
 const f=moneyDialog(old?'编辑伴手礼':'添加伴手礼','gift',id,`
 <div class="gift-editor">${giftArt(g.art)}<div>${field('title','礼物名称',giftName(e),'text','required maxlength="90"')}
 ${moneySelect('art','示意图',[[-1,'礼物图标'],...giftPictures.map((x,i)=>[i,x[2]])],g.art)}</div></div>
 <div class="pair">${field('recipient','送给谁',g.recipient,'text','maxlength="100" placeholder="公开可见，请填昵称"')}${field('qty','买几个',g.qty,'number','min="1" max="999" step="1" required')}</div>
 ${field('shop','在哪里买',g.shop,'text','maxlength="180" placeholder="街区、店名或地址"')}
 <div class="pair">${moneySelect('city','购买城市',giftCities.map(k=>[k,CITY[k].name]),g.city)}${dateInput('day','购买日期',e.day)}</div>
 <div class="pair">${field('unit','单价',old||draft?+(e.amount/g.qty).toFixed(6):'','number','min="0" step="any" required')}${moneySelect('currency','计价币种',Object.entries(CURRENCIES).map(([k,n])=>[k,n]),e.currency)}</div>
 <div class="pair">${priceField('amount','总价',e.amount)}${moneySelect('scope','费用归属',[['each','每人一份'],['split','所有人平摊'],...members().map(p=>[p.id,p.name])],e.scope)}</div>
 ${draft?replacementOptions():''}
 <div class="conversion"></div><div class="gift-checks"><label class="check"><input type="checkbox" name="paid" ${e.paid?'checked':''}>已购买</label><label class="check"><input type="checkbox" name="simulated" ${e.simulated?'checked':''}>模拟数据</label></div>
 <p class="hint">实际付款后可直接填总价，单价会随之更新。勾选已购买会取消模拟标记。所有访客都能查看，请使用昵称。</p>${memo(e.note)}`,!!old)
 const t=f.elements
 let remembered=!!(g.restoreSim||e.simulated),lastRecipient=''
 const candidates=giftRows()
 function update(ev){
  const field=ev?.target.name
  if(field==='art')$('.gift-art',f).outerHTML=giftArt(+t.art.value)
  if(field==='city'&&dates(t.city.value)[0])t.day.value=dateObj(dates(t.city.value)[0]).toISOString().slice(0,10)
  if(field==='paid'){t.simulated.checked=!t.paid.checked&&remembered}
  if(field==='simulated'){remembered=t.simulated.checked;if(remembered)t.paid.checked=false}
  if(field==='amount'&&+t.qty.value>0)t.unit.value=t.amount.value?+(Number(t.amount.value)/Number(t.qty.value)).toFixed(6):''
  if(field==='qty'||field==='unit')t.amount.value=t.unit.value&&t.qty.value?(Number(t.qty.value)*Number(t.unit.value)).toFixed(2):''
  const n=Number(t.amount.value)*rate(t.currency.value)/(t.scope.value==='split'?members().length:1)
  $('.conversion',f).textContent='每人计入 '+money(n)+' ≈ '+money(n/rate('EUR'),'EUR')
  if(draft){
   const before=candidates.find(x=>x.id===t.replace.value)
   if(field==='replace'&&before){
    t.scope.value=before.scope
    if(!t.recipient.value||t.recipient.value===lastRecipient)t.recipient.value=lastRecipient=before.gift?.recipient||''
   }
   if(field==='replace'&&!before){
    if(t.recipient.value===lastRecipient)t.recipient.value=lastRecipient=''
    t.scope.value=e.scope
   }
   const qtyCost=cost({amount:+t.amount.value,currency:t.currency.value,scope:t.scope.value})
   const personal=!['each','split'].includes(t.scope.value)
   const audience=personal?t.scope.value:member
   const previewCost=x=>x.amount*rate(x.currency)*(x.scope==='each'&&audience==='all'?members().length:x.scope==='split'&&audience!=='all'?1/members().length:1)
   const after=total(trip.budget.expenses.filter(x=>x.id!==before?.id&&expenseGroup(x)==='gift'&&(audience==='all'||['each','split',audience].includes(x.scope))).map(previewCost))+qtyCost
   const cap=(trip.budget.giftLimit??1500)*(audience==='all'?members().length:1)
   $('.conversion',f).textContent='本项 '+money(qtyCost)+' · 保存后清单 '+money(after)+(after>cap+.005?' · 超出 '+money(after-cap):' · 剩余 '+money(Math.max(0,cap-after)))
  }
  f.dataset.restore=String(remembered)
 }
 f.addEventListener('input',update);update()
}
function saveGift(f,id,v){
 if(v.replace){
  if(!giftRows().some(x=>x.id===v.replace&&x.simulated&&!x.paid))return toast('原项目已变更，请重新选择')
  id=v.replace
 }
 const b=trip.budget,old=b.expenses.find(x=>x.id===id)
 if(!v.title.trim())return toast('请填写礼物名称')
 if(!old&&b.expenses.length>=500)return toast('账本最多容纳 500 项')
 const gift={city:v.city,art:+v.art,qty:+v.qty,recipient:v.recipient.trim(),shop:v.shop.trim(),restoreSim:!!v.paid&&f.dataset.restore==='true'}
 const entry={id:id||'gift'+Date.now(),title:CITY[v.city].name+' · '+v.title.trim(),note:v.note.trim(),day:toDay(v.day),amount:+v.amount,currency:v.currency,local:'EUR',category:'other',bucket:'gift',scope:v.scope,paid:!!v.paid,simulated:!!v.simulated&&!v.paid,gift}
 if(old)Object.assign(old,entry)
 else b.expenses.push(entry)
 if(!['each','split'].includes(entry.scope))member=entry.scope
 if(!old||v.replace)giftFilter=giftCity='all'
 finishMoney('伴手礼和预算已更新')
}
function giftAction(action,id){
 if(action==='giftFilter'){giftFilter=id;render()}
 if(action==='giftEdit')giftEdit(id)
 if(action==='giftIdea'&&souvenirs[+id])giftEdit(null,ideaDraft(+id))
 if(action==='giftLimit')moneyDialog('伴手礼预算','giftLimit','',`${priceField('cap','每人预算上限（人民币）',trip.budget.giftLimit??1500)}<p class="hint">适用于每位成员。调整上限会更新可用额度，各件礼物的金额保持不变。</p>`)
 if(action==='giftBudget'){billDay=budgetFilter='all';billGroup='gift';go('budget');setTimeout(()=>$('.ledger-heading')?.scrollIntoView({block:'start'}),100)}
}
document.addEventListener('change',ev=>{
 if(ev.target.name==='giftCity'){giftCity=ev.target.value;render()}
 const id=ev.target.dataset.buy
 if(!id)return
 const e=trip.budget.expenses.find(x=>x.id===id)
 if(!e)return
 const g=giftInfo(e)
 e.paid=ev.target.checked
 if(e.paid){g.restoreSim=!!e.simulated;e.simulated=false}
 else {e.simulated=!!g.restoreSim;g.restoreSim=false}
 e.gift=g
 render();save(e.paid?'已购买，已计入支出':'已移回待购买')
})
