'use strict'
const $=(q,node=document)=>node.querySelector(q), $$=(q,node=document)=>[...node.querySelectorAll(q)]
const html=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const photo=id=>`assets/photos/${ITEM[id]?.pic||id}.jpg`, pic=(id,alt='',cl='')=>`<img class="${cl}" src="${photo(id)}" loading="lazy" alt="${html(alt)}">`
const flag=c=>`<img class="flag" src="assets/flags/${c.flag}.svg" alt="${c.country}">`
function ico(name,size=19,cl=''){
 const icon=lucide.icons[name.replace(/(^|-)([a-z])/g,(_,a,b)=>b.toUpperCase())]
 if(!icon){console.warn('missing icon',name);return ''}
 return `<svg class="ico ${cl}" width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" fill="none">${icon[2].map(([tag,attrs])=>`<${tag} ${Object.entries(attrs).map(([k,v])=>`${k}="${v}"`).join(' ')}/>`).join('')}</svg>`
}
function btn(act,body,cl='',label=''){return `<button type="button" class="${cl}" data-act="${html(act)}" ${label?`aria-label="${html(label)}" title="${html(label)}"`:''}>${body}</button>`}
function ext(url,body,cl=''){return `<a class="${cl}" href="${html(url)}" target="_blank" rel="noreferrer">${body}</a>`}
const KEY='roam.europe.january.v3',clone=x=>JSON.parse(JSON.stringify(x))
const fresh=()=>clone({version:4,budget:newBudget(),year:2027,legs:BASELEGS,hotels:HOTELS,events:BASEEVENTS,hearts:[],title:'欧洲之旅'})
let trip=fresh()
let city='paris',day=20,slide=0,category=placeHash()?'place':location.hash==='#walks'?'walk':location.hash==='#food'?'food':'all',area='all',transport='legs',mapView='europe',timer
const pages={home:'行程总览',map:'路线地图',travel:'交通指南',explore:'景点美食',budget:'旅行预算',gifts:'伴手礼',ideas:'伴手礼灵感',likes:'我的收藏'}
const page=()=>currentWalk()||placeHash()||['#walks','#food'].includes(location.hash)?'explore':Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'home'
const leg=id=>trip.legs.find(x=>x.id===id),hotel=id=>trip.hotels.find(x=>x.city===id),evt=id=>trip.events.find(x=>x.id===id)
const dateObj=n=>new Date(Date.UTC(trip.year,0,n||1))
const dt=(n,short=false)=>n?(short?`${dateObj(n).getUTCMonth()+1}.${String(dateObj(n).getUTCDate()).padStart(2,'0')}`:`${dateObj(n).getUTCMonth()+1}月${dateObj(n).getUTCDate()}日`):'待定'
const week=n=>'周'+'日一二三四五六'[dateObj(n).getUTCDay()]
function range(a,b,short=false){return !a?'待定':dt(a,short)+(!b||a===b?'':(short?' – ':' 至 ')+dt(b,short))}
function dates(id){
 let d=trip.legs.flatMap(l=>[l.from===id?l.start:null,l.to===id?l.end:null]).concat(trip.events.filter(x=>x.city===id).map(x=>x.date),[hotel(id)?.start,hotel(id)?.end]).filter(Boolean)
 if(!d.length)return []
 let a=Math.min(...d),b=Math.max(...d)
 return Array.from({length:b-a+1},(_,i)=>i+a)
}
function dateRange(){
 let d=CITIES.flatMap(c=>dates(c.id)),a=Math.min(...d),b=Math.max(...d)
 return {a,b,len:b-a+1}
}
const modeName=m=>({'plane':'航班','train-front':'列车','bus-front':'巴士'}[m]||'交通')
const txtLocation=p=>Array.isArray(p)?p.join(','):p
const gmap=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(txtLocation(q))
const dirs=(a,b,mode='walking')=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(txtLocation(a))+'&destination='+encodeURIComponent(txtLocation(b))+'&travelmode='+mode
const goodpoint=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=90&&Math.abs(p[1])<=180
function toast(t){
 clearTimeout(timer)
 let el=$('#toast')
 if(el.hidePopover&&el.showPopover){
  el.setAttribute('popover','manual')
  if(el.matches(':popover-open'))el.hidePopover()
  el.showPopover()
 }
 el.textContent=t;el.className='on'
 timer=setTimeout(()=>{el.className='';if(el.matches('[popover]')&&el.hidePopover)el.hidePopover()},2400)
}
function topDialog(){return $$('dialog[open]').at(-1)}
function dialog(title,body,cl=''){
 let el=document.createElement('dialog');el.className=cl;el.setAttribute('aria-label',title)
 el.innerHTML=`<div class="dlg-head"><h2>${html(title)}</h2>${btn('close',ico('x',22),'round','关闭')}</div><div class="dlg-body">${body}</div>`
 $('#dialogs').append(el);el.addEventListener('click',e=>{if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}})
 el.addEventListener('close',()=>{el.map?.remove();el.remove();if(!topDialog())document.body.classList.remove('locked')},{once:true})
 el.showModal();document.body.classList.add('locked');return el
}
function closeAll(){for(let d of $$('dialog[open]').reverse())d.close()}
function go(where){closeAll();if(page()===where){render();scrollTo({top:0,behavior:'instant'})}else location.hash=where}
function choose(id,d){city=id;day=d??dates(city)[0]??null}
const slides=[['paris','巴黎','埃菲尔铁塔'],['brussels','布鲁塞尔','大广场'],['pisa','比萨','奇迹广场'],['florence','佛罗伦萨','圣母百花大教堂'],['rome','罗马','斗兽场'],['milan','米兰','米兰大教堂'],['amsterdam','阿姆斯特丹','绅士运河']]
function hero(){
 const {a,b,len}=dateRange(),[img,where,place]=slides[slide]
 return `<section class="hero" aria-label="旅行封面">
 <img id="cover" class="slide-${img}" alt="${where} · ${place}" src="${!slide?'assets/paris.png':photo(img)}" fetchpriority="high">
 <div class="shell hero-content"><div class="intro">
 <div class="kicker"><span>Europe ${trip.year}</span><svg viewBox="0 0 146 54" width="146" height="54" fill="none" aria-hidden="true"><path d="M2 34c25 5 52-2 60-14C74 2 37 4 51 26c13 19 45 9 65-6" stroke="currentColor" stroke-width="1.7" stroke-dasharray="4 5" stroke-linecap="round"/><path d="M115 17l9 1 8-6-14-6 4-2 17 4 6-4c5-2 8 1 4 5l-7 4-5 16-4 2v-14l-9 5-3 6-2 1-1-7-5-4z" transform="translate(-7 1) rotate(-3 128 14)" fill="currentColor"/></svg></div>
 <h1 class="${trip.title.length>9?'long':''}">${html(trip.title)}</h1>
 <div class="stats"><span>${ico('calendar-days',20)}${range(a,b).replace(' 至 ',' – ')}</span><i></i><span>${ico('sun',21)}${len} 天</span><i></i><span>${ico('map-pin',20)}7 国 · 10 城</span></div>
 </div>
 <div class="hero-foot"><div class="dots">${slides.map(([x,n],i)=>btn(`slide:${i}`,'',i===slide?'current':'',`查看${n}`)).join('')}</div>
 <div class="hero-right"><button data-act="heroCity">${ico('map-pin',17)}<span>${where} · ${place}</span></button>${btn('slide:prev',ico('chevron-left',23),'glass','上一张')}${btn('slide:next',ico('chevron-right',23),'glass','下一张')}</div></div>
 </div></section>`
}
function routeStrip(){
 return `<section class="route shell" id="route"><div class="section-heading"><h2>旅程路线</h2>${btn('allmap',ico('map',18)+'查看完整地图','plain-link')}</div>
 <div class="stops">${CITIES.map((c,i)=>{
 let d=dates(c.id),l=trip.legs.find(x=>x.from===c.id&&x.to!==c.id)
 return `<div class="stop"><button aria-pressed="${c.id===city}" data-act="city:${c.id}" class="city-card ${c.id===city?'chosen':''}">
 <img class="scene" style="object-position:${c.pos}% center" src="${photo(c.pic)}" alt="">
 ${flag(c)}<span class="city-copy"><b>${c.name}</b><small>${d.length?range(d[0],d.at(-1),true):'抵达待定'}</small></span></button>
 ${l?btn('leg:'+l.id,ico(l.mode,17),'connector '+l.mode,`${l.title} · ${l.code}`):''}</div>`
 }).join('')}</div></section>`
}
function busTimes(l){
 if(l.id!=='bus'||!l.end)return null
 const times=l.time.match(/(?:[01]?\d|2[0-3]):[0-5]\d/g)
 if(times?.length!==2)return null
 const [start,end]=times,mins=t=>+t.split(':')[0]*60+ +t.split(':')[1]
 const span=(l.end-l.start)*1440+mins(end)-mins(start)
 const duration=span>0?Math.floor(span/60)+' 小时'+(span%60?' '+span%60+' 分钟':''):''
 return {start,end,duration,label:dt(l.start)+' '+start+' → '+dt(l.end)+' '+end}
}
function stayRow(h){
 return `<div class="stay-row">${ico('bed-double',22)}<div><strong>${html(h.name||CITY[h.city].name+'住宿')}</strong><div>${range(h.start,h.end)} ${h.end&&h.start?' · '+(h.end-h.start)+' 晚':''} <span class="${h.status==='待预订'?'pending':''}">${html(h.status)}</span></div>
 ${h.name&&h.address?`<div class="stay-address">${ext(gmap(h.p||h.address),ico('navigation',14)+html(h.address),'plain-link')}</div>`:''}
 ${h.name&&h.note?`<div class="stay-note">${html(h.note)}</div>`:''}</div>${btn('hotel:'+h.city,ico('pencil',17),'round','编辑住宿')}</div>`
}
function dayNav(d){
 return `<div class="days">${d.map(n=>btn('day:'+n,`<b>${dt(n)}</b> ${week(n)}`,n===day?'on':'')).join('')}</div>`
}
function eventPosition(e){return e.kind==='hotel'?hotel(e.city)?.p:e.p||ITEM[e.ref]?.p}
function timeOrder(x){
 let t=x.time||'',n=t.match(/(\d{1,2}):(\d{2})/)
 if(n)return +n[1]*60+ +n[2]
 return /凌晨/.test(t)?150:/一早|早晨/.test(t)?380:/上午/.test(t)?570:/中午/.test(t)?720:/下午/.test(t)?880:/傍晚/.test(t)?1030:/晚/.test(t)?1250:660
}
function daily(c=city,n=day){
 let ev=trip.events.filter(e=>e.city===c&&e.date===n).sort((x,y)=>timeOrder(x)-timeOrder(y))
 let l=trip.legs.filter(x=>(x.from===c&&x.start===n)||(x.to===c&&x.end===n))
 return [...l.filter(x=>x.to===c&&x.from!==c),...ev,...l.filter(x=>x.from===c)]
}
function timeline(x,idx){
 let ride=!!x.mode, h=x.kind==='hotel'?hotel(x.city):null,r=ITEM[x.ref],pos=ride?null:eventPosition(x)
 let photoId=x.pic||r?.pic||(h?.name==='ibis budget Paris Porte de Montmartre'?'ibis':'')
 const arrival=ride&&x.to===city&&x.start!==x.end&&x.end===day
 let coach=ride&&busTimes(x)
 let title=coach?(arrival?'抵达米兰 · Lampugnano':'罗马 Tiburtina → 米兰'):arrival?(x.id==='mf812'?'预计抵达厦门':'预计抵达'+CITY[x.to].name):x.title,act=ride?'leg:'+x.id:r?'item:'+x.ref:h?'hotel:'+x.city:'event:'+x.id
 let note=coach?x.code+(arrival?' · 夜巴到站':' · '+dt(x.end)+' '+coach.end+' 到达'):ride?`${x.code}${x.mode==='plane'?'  ·  '+(x.id==='fly2'?'卡塔尔航空':x.id==='fly3'?'瑞安航空':x.id==='mf812'?'厦门航空':'国际航班'):''}`:h?.name||x.note
 return `<article class="event${x.done?' done':''}"><div class="time"><span>${html(coach?(arrival?coach.end:coach.start):arrival?'抵达待核':x.time||'待定').replace(' 抵达','<br>抵达')}</span><div class="pin-ico ${ride?'ride':''}">${ico(x.mode||(h?'bed-double':x.kind==='food'?'utensils':x.kind==='other'?'notebook-pen':'map-pin'),17)}</div></div>
 <div class="event-box"><button class="event-info" data-act="${act}">${photoId?pic(photoId,title):''}<div><strong>${html(title)}</strong><p>${html(note)}</p>${!ride&&x.suggested?'<small>推荐安排</small>':''}${x.conflict?'<small class="warning">待核对机票</small>':''}</div></button>
 <div class="event-actions">${coach?btn('locate:bus',ico('locate-fixed',17),'round','车站定位'):pos?btn('locate:'+x.id,ico('locate-fixed',17),'round','地图定位'):''}${!ride?btn('complete:'+x.id,ico(x.done?'circle-check':'circle',18),'round',x.done?'取消打卡':'打卡'):''}${btn((ride?'changeleg:':'event:')+x.id,ico('pencil',16),'round','修改安排')}</div></div></article>`
}
function detail(){
 let c=CITY[city],d=dates(city),h=hotel(city),metro=METRO.find(x=>x.id===city)
 if(!d.includes(day))day=d[0]??null
 let rows=daily()
 return `<div class="plan-left"><div class="section-heading city-title"><div><h2>${c.name}</h2> <span>${c.en}</span></div>${btn('add',ico('plus',18)+'添加安排','plain-link')}</div>
 ${d.length?dayNav(d):''}
 ${rows.some(x=>x.conflict)?conflict():''}
 <div class="events">${rows.map(timeline).join('')||'<p class="notice">这一天还没有安排，挑几个想去的地方吧。</p>'}</div>
 ${h?stayRow(h):btn('hotel:'+city,ico('bed-double')+'添加住宿','soft')}
 </div>
 <div class="plan-right"><div class="map-container"><div id="mini" class="map"></div>
 <div class="map-tools">${btn('expand',ico('expand',18),'map-button','放大地图')}</div></div>
 <div class="map-meta"><span id="walking"></span>${metro?btn('metro:'+city,ico('train-front',17)+'交通线路图','plain-link'):''}</div></div>`
}
function conflict(){return `<button class="conflict" data-act="changeleg:mf812">${ico('clock-alert',22)}<span><b>请核对 MF812 返程机票</b>史基浦机场当前班表未列 2 月 1 日的 MF812。暂按原计划记录，确认后可在此更新。</span></button>`}
function home(){
 return `${hero()}${routeStrip()}<section class="shell plan" id="plan">${detail()}</section>
 <section class="shell below" id="recs">${recs()}</section>`
}
function isLiked(id){return trip.hearts.includes(id)}
function heart(id){return btn('heart:'+id,ico('heart',19),'heart '+(isLiked(id)?'filled':''),isLiked(id)?'取消收藏':'收藏')}
let mealKind='all',lastMeal=''
const foodRange=r=>`€${r.low}–${r.high}`
const eatery=r=>DINING[r.id]
function matchExplore(likes){
 return LIB.filter(x=>(!likes||isLiked(x.id))&&(area==='all'||x.city===area)&&(category==='all'||x.type===category)
  &&(category!=='place'||matchesPlace(x))
  &&(category!=='food'||mealKind==='all'||(mealKind==='cheap'?x.high<=10:mealKind==='shop'?!!eatery(x):x.meal===mealKind)))
}
function gallery(data){
 return `<div class="gallery">${data.map(r=>{
 const food=r.type==='food'
 return `<article class="tile"><button data-act="item:${r.id}"><div class="frame">${pic(r.pic,r.name)}${food?`<span class="dish-price">${foodRange(r)}</span>`:sightLabel(r)}</div><div class="tile-copy"><b>${r.name}</b><span>${CITY[r.city].name} · ${food?r.zone:centreDistance(r)==='市中心'?'市中心':'距中心'+centreDistance(r)}</span>${food?`<small>${r.en}</small>`:`<small class="sight-kind">${inPlan(r)?'已排行程':'可选'} · ${placeLabels[visitGuide[r.id][0]]||'城市地标'}</small>`}</div></button>${heart(r.id)}</article>`}).join('')}</div>`
}
function recs(){
 const c=CITY[city],places=PLACES.filter(x=>x.city===city),food=FOODS.filter(x=>x.city===city)
 if(!WALKS[city])return ''
 return `<a href="#walk-${city}" class="gift-jump walk-jump">${ico('footprints',18)}${c.name}城市漫步<span>${WALKS[city].distance} 公里 ${ico('chevron-right',16)}</span></a><div class="section-heading"><h2>探索${c.name}</h2>${btn('more',ico('images',17)+'全部景点与美食','plain-link')}</div>${gallery(places.slice(0,4))}
 ${food.length?`<div class="section-heading local-eats"><h2>在${c.name}吃什么</h2>${btn('localFood:'+city,ico('utensils',17)+'查看 '+food.length+' 道美食','plain-link')}</div>${gallery(food.slice(0,4))}`:''}`
}
function mealToolbar(data){
 return `<div class="meal-tools">${tabs([['all','全部口味'],['街头','街头小吃'],['面饭','米饭面食'],['正餐','坐下来吃'],['甜点','甜点烘焙'],['cheap','€10 以内'],['shop','有推荐店铺']],mealKind,'mealKind')}
 ${data.length?btn('randomMeal',ico('shuffle',16)+'帮我选一道','soft'):''}</div>
 <div class="meal-note">${data.length} 道美食 · 人均估价，点开可看人民币和地图。</div>`
}
function explore(likes){
 const food=category==='food'
 const cities=CITIES.filter(c=>walkKeys.includes(c.id))
 if(!cities.some(c=>c.id===area))area='all'
 const data=matchExplore(likes)
 return `<section class="shell inner"><div class="section-heading"><h1>${likes?'我的收藏':'景点与美食'}</h1><label class="select-wrap"><select id="area" aria-label="按城市筛选"><option value="all">欧洲七站</option>${cities.map(c=>`<option value="${c.id}"${area===c.id?' selected':''}>${c.name}</option>`).join('')}</select>${ico('chevron-down',17)}</label></div>
 ${tabs([['all','全部'],['place','景点'],['food','美食'],...(likes?[]:[['walk','城市漫步']])],category,'category')}
 ${food?mealToolbar(data):category==='place'?placeTools(data):''}
 ${category==='walk'?walkListing():data.length?gallery(data):`<div class="empty">${ico(likes?'heart':'images',35)}<h3>${likes?'没有匹配的收藏':'没有匹配的内容'}</h3>${category==='place'?btn('resetPlaces','查看欧洲景点','primary'):food?btn('resetMeals','查看欧洲美食','primary'):btn('exploreAll','查看全部景点与美食','primary')}</div>`}</section>`
}
function foodDetails(r){
 const s=eatery(r)
 return `<div class="meal-info"><div><b>${foodRange(r)}</b>　约 ¥${Math.round(r.low*rate('EUR'))}–${Math.round(r.high*rate('EUR'))} / 人</div>
 ${s?`<div class="restaurant"><b>${s[0]}</b>${ext(s[2],'店铺官网 ↗')}<small>${s[1]}</small></div>`:`<div>${ico('map-pin',16)} 建议在${r.zone}搜索</div>`}
 <small>金额为模拟估价，照片为菜品示例。${s?'出发前请核对菜单和营业时间。':'地图会列出附近的搜索结果。'}</small></div>`
}
function chooseMeal(){
 const options=matchExplore(page()==='likes')
 const pool=options.length>1?options.filter(x=>x.id!==lastMeal):options
 if(!pool.length)return
 lastMeal=pool[Math.floor(Math.random()*pool.length)].id
 itemDialog(lastMeal)
}
function setCategory(k){
 category=k;mealKind='all';placeKind='all'
 if(page()==='explore')history.replaceState(null,'',k==='walk'?'#walks':k==='food'?'#food':k==='place'?'#places':'#explore')
 render()
}
function head(){
 $('#nav').innerHTML=['home','map','travel','explore','budget','gifts'].map(k=>`<a href="#${k}" ${(page()===k||k==='gifts'&&page()==='ideas')?'aria-current="page"':''}>${pages[k]}</a>`).join('')
 $('#headtools').innerHTML=syncButton()+btn('likes',ico('heart',20,page()==='likes'?'active-heart':'')+`<span>我的收藏</span>${trip.hearts.length?`<em>${trip.hearts.length}</em>`:''}`,'likes','我的收藏')+btn('editor',ico('pencil-line',18)+'编辑行程','primary')
}
function tabs(list,cur,action){return `<div class="tabs">${list.map(([key,label])=>btn(action+':'+key,label,key===cur?'active':'')).join('')}</div>`}
function itemDialog(id){
 if(ITEM[id]?.walk)return go('walk-'+ITEM[id].city)
 const r=ITEM[id],c=CITY[r.city],included=trip.events.find(e=>e.ref===id)
 const shop=eatery(r)
 let url=gmap(r.p||(shop?shop[0]+' '+shop[1]:r.en+' near '+r.near+', '+c.en))
 let modal=dialog(c.name+' · '+(r.type==='place'?'景点':'美食'),`<div class="item-img">${pic(id,r.name)}${heart(id)}${sightPhotoButton(r)}${btn('previous:'+id,ico('chevron-left',22),'glass previous','上一张')}${btn('next:'+id,ico('chevron-right',22),'glass next','下一张')}</div><div class="item-info"><h2>${r.name}</h2><small>${r.en}</small>${r.type==='food'?`<p>${r.desc}</p>${foodDetails(r)}`:sightDetails(r)}
 <div class="buttons">${btn(included?'viewday:'+included.id:'include:'+id,(included?ico('calendar-check')+dt(included.date)+' 查看行程':ico('plus')+'加入行程'),'primary')}${r.p?btn('showplace:'+id,ico('map')+'地图定位','soft'):''}${ext(url,ico('navigation')+(r.p?'打开导航':shop?'在地图看店铺':'搜索附近餐厅'),'soft')}</div>${creditLine(r.pic)}</div>`,r.type==='place'?'item-dialog visit-dialog':'item-dialog')
 modal.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')$('.'+(e.key==='ArrowLeft'?'previous':'next'),modal).click()})
}
function revealActive(){
 for(let sel of ['.stops .chosen','.days .on']){
  let el=$(sel)
  if(!el)continue
  let box=el.closest('.stops,.days'),b=box.getBoundingClientRect(),r=el.getBoundingClientRect()
  if(r.left<b.left+4||r.right>b.right-4)box.scrollLeft+=r.left-b.left-box.clientWidth/2+r.width/2
 }
}
function render(){
 destroyMaps()
 head()
 const k=page(),guide=currentWalk()
 $('#main').innerHTML=guide?walkPage(guide):k==='home'?home():k==='map'?mapPage():k==='travel'?travelPage():k==='budget'?budgetPage():k==='gifts'?giftPage():k==='ideas'?ideaPage():explore(k==='likes')
 if(k==='home')miniMap()
 if(k==='map')fullMap()
 if(guide)makeWalkMap(guide)
 revealActive()
 document.title=k==='home'?trip.title:(guide?CITY[guide].name+'城市漫步':location.hash==='#walks'?'城市漫步':pages[k])+' · '+trip.title
}
function travelPage(){
 return `<section class="shell inner"><div class="section-heading"><h1>交通指南</h1>${btn('allmap',ico('map')+'路线地图','soft')}</div>
 ${tabs([['legs','航班与城际交通'],['metro','地铁与电车线路图']],transport,'transport')}
 ${transport==='metro'?`<div class="transit-gallery">${METRO.map(t=>btn('metro:'+t.id,`<img src="assets/metro/${t.image}" alt="${t.name}线路图"><div><h3>${t.name}</h3><p>${t.title} · ${t.operator}</p></div>`,'transit-card')).join('')}</div>`:
 `<div class="transport-grid">${trip.legs.map(l=>`<article class="transport-card"><button data-act="leg:${l.id}">${pic(l.pic,l.code)}<div><small>${html(busTimes(l)?.label||dt(l.start)+' · '+l.time)}</small><h3>${html(l.title)}</h3><span>${ico(l.mode,17)} ${html(l.code)}</span>${l.conflict?'<span class="warning">待确认</span>':''}</div></button>${btn('changeleg:'+l.id,ico('pencil',17),'round','编辑交通')}</article>`).join('')}</div><p class="hint">时间均为当地时间，图片仅作示意。具体机型、车次与运营商以实际订单为准。</p>`}</section>`
}
function legDialog(id){
 let l=leg(id),coach=busTimes(l)
 dialog(modeName(l.mode)+'详情',`<div class="ride-img">${pic(l.pic,l.code)}<span>${ico(l.mode,19)}${html(l.code)}</span></div>
 <div class="item-info"><small>${coach?html(coach.label):dt(l.start)+' '+week(l.start)+' · '+html(l.time)} ${!coach&&l.end&&l.end!==l.start?` · 预计 ${dt(l.end)} 到达`:''}</small><h2>${html(l.title)}</h2>
 ${coach?`<div class="coach-arrival">
 <strong>${html(coach.duration)} · 当地时间</strong>
 ${[l.a,l.b].map((x,i)=>ext(gmap(hub(x)),`<span><b>${i?coach.end:coach.start}</b><small>${dt(i?l.end:l.start)}</small></span><span><b>${HUB[x][0]}</b><small>${i?'Via Giulio Natta 226, Milano':'Largo Guido Mazzoni, Roma'}</small></span>${ico('navigation',18)}`)).join('')}
 </div>`:`<div class="stations">${[l.a,l.b].map(x=>ext(gmap(hub(x)),ico('map-pin',17)+HUB[x][0],'plain-link')).join('')}</div>`}
 <p>${html(l.note)}</p>${l.conflict?conflict():''}
 <div class="buttons">${btn('segment:'+l.id,ico('route',17)+'地图路线','primary')}${l.mode!=='plane'?ext(dirs(hub(l.a),hub(l.b),'transit'),'查询公共交通','soft'):''}${l.url?ext(l.url,l.id==='linams'?'查机场列车':l.id==='bus'?'查夜巴':l.id==='fly3'?'管理预订':'查询班次','soft'):''}${btn('changeleg:'+l.id,ico('pencil',15)+'编辑','soft')}</div>
 <p class="hint">交通照片仅供参考，实际机型、车辆和承运商以订单为准。</p>${creditLine(l.pic)}</div>`,'item-dialog')
}
function metroDialog(id){
 const t=METRO.find(x=>x.id===id)
 let el=dialog(t.name+' · '+t.title,`<div class="network"></div><div class="metro-foot"><div><b>${t.operator}</b> ${t.author?ext(t.previewSource,t.author)+' · 仅转换格式':''} ${t.license?ext(t.licenseUrl,t.license):''}<p>可拖动、双击或双指缩放，最新线路以运营方为准。</p></div><div class="buttons">${btn('resetMetro',ico('scan',18)+'适应窗口','soft')}${ext(t.url,'官网','soft')}${ext(t.pdf,'原版 PDF','primary')}</div></div>`,'network-dialog')
 let m=el.map=L.map($('.network',el),{crs:L.CRS.Simple,zoomAnimation:false, minZoom:-5,maxZoom:3,zoomSnap:0.1,attributionControl:false})
 let img=new Image()
 img.onload=()=>{
  if(!el.open)return
  el.bounds=[[0,0],[img.height,img.width]]
  L.imageOverlay(img,el.bounds).addTo(m)
  m.fitBounds(el.bounds)
 }
 img.src='assets/metro/'+t.image
}
function creditLine(id){
 let a=CREDITS[id]
 return a?`<div class="credit">${ext(a.source,html(a.author))} · ${ext(a.licenseUrl,html(a.license))}</div>`:''
}
function credits(){
 dialog('图片与地图来源',`<div class="pad credits"><h3>地图和交通</h3>
 <p>互动底图及地理数据 © ${ext('https://www.openstreetmap.org/copyright','OpenStreetMap contributors')}，使用 ${ext('https://leafletjs.com/','Leaflet')}，步行线路来自 ${ext('https://routing.openstreetmap.de/about.html','FOSSGIS OSRM')}。地铁图为便于查阅的预览，请以运营方最新信息为准。</p>
 ${METRO.map(t=>`<p>${t.name} · ${ext(t.url,t.operator)}　${ext(t.pdf,'线路图')}${t.previewSource?'　'+ext(t.previewSource,t.credit||'预览来源'):''}${t.license?'　'+ext(t.licenseUrl,t.license):''}</p>`).join('')}
 <p>${ext('https://all.accor.com/hotel/2597/index.en.shtml','巴黎酒店 · Accor')}　${ext('https://www.ouigo.com/trajets/paris-bruxelles','OUIGO')}　${ext('https://www.trenitalia.com/en/connections/pisa-airport.html','比萨机场换乘')}</p>
 <h3>旅行影像</h3><p>巴黎全景封面和伴手礼示意图由 AI 生成。其余照片来自 Wikimedia Commons，经缩放、压缩和页面裁切展示。点击作者查看原图，授权条款逐图列出。国旗来自 ${ext('https://flagcdn.com','FlagCDN')}，图标使用 ${ext('https://lucide.dev','Lucide')}，手写字体为 Caveat。</p>
 ${Object.keys(CREDITS).map(id=>`<div class="credit-row">${pic(id)}${creditLine(id)}</div>`).join('')}</div>`)
}
