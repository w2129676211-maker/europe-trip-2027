'use strict'
function navigateSlide(n){
 slide=n==='prev'?(slide+slides.length-1)%slides.length:n==='next'?(slide+1)%slides.length:+n
 $('.hero').outerHTML=hero()
}
function homeChange(id){
 if(id)choose(id)
 let i=slides.findIndex(s=>s[0]===city)
 if(i>=0&&slide!==i)navigateSlide(i)
 $('.route').outerHTML=routeStrip()
 $('#plan').innerHTML=detail()
 $('#recs').innerHTML=recs()
 miniMap()
 revealActive()
}
function gotoCity(id,n){
 choose(id,n)
 if(page()==='home'){closeAll();homeChange()}else go('home')
 setTimeout(()=>{if($('#route')){$('#route').scrollIntoView({behavior:'smooth',block:'start'});$('.city-card.chosen')?.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})}},70)
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-act]');if(!b)return
 let [a,id]=b.dataset.act.split(':')
 if(a.startsWith('walk'))return walkAction(a,id)
 switch(a){
 case 'close':topDialog()?.close();break
 case 'slide':navigateSlide(id);break
 case 'heroCity':gotoCity(slides[slide][0]);break
 case 'city':homeChange(id);if(innerWidth<740||$('#plan').getBoundingClientRect().top>innerHeight-230)$('#route').scrollIntoView({behavior:'smooth'});break
 case 'day':day=+id;if(page()==='home')homeChange();else render();break
 case 'allmap':mapView='world';go('map');break
 case 'segment':mapView=id;go('map');break
 case 'mapCity':if(CITY[id])choose(id);mapView=id;go('map');break
 case 'recenter':focal=null;destroyMaps();fullMap();break
 case 'focus':focusOn(mainMap,id);$('#bigmap').scrollIntoView({behavior:'smooth',block:'nearest'});break
 case 'focusHotel':focusOn(mainMap,mainMap.points.hotel?'hotel':daily().find(x=>x.kind==='hotel')?.id);$('#bigmap').scrollIntoView({behavior:'smooth',block:'nearest'});break
 case 'locate':focusOn(mainMap,id);$('#mini').scrollIntoView({behavior:'smooth',block:'nearest'});break
 case 'expand':mapView=city;go('map');break
 case 'backCity':gotoCity(city,day);break
 case 'viewday':gotoCity(evt(id).city,evt(id).date);break
 case 'showplace':{
  let r=ITEM[id],x=trip.events.find(e=>e.ref===id)
  choose(r.city,x?.date);mapView=r.city;focal=x?.id||id;go('map');break
 }
 case 'more':case 'exploreAll':area='all';category='all';go('explore');break
 case 'category':setCategory(id);break
 case 'placeKind':filterPlace(id);break
 case 'secondPhoto':secondPhoto(id,b);break
 case 'resetPlaces':area='all';filterPlace('all');break
 case 'mealKind':mealKind=id;render();break
 case 'randomMeal':chooseMeal();break
 case 'resetMeals':area='all';go('food');setCategory('food');break
 case 'localFood':area=id;category='food';mealKind='all';go('food');break
 case 'likes':area='all';category='all';go('likes');break
 case 'transport':transport=id;render();break
 case 'home':go('home');break
 case 'heart':
  trip.hearts=isLiked(id)?trip.hearts.filter(i=>i!==id):trip.hearts.concat(id)
  storeHearts(isLiked(id)?'已加入我的收藏':'已取消收藏')
  head();$$(`[data-act="heart:${id}"]`).forEach(x=>x.outerHTML=heart(id))
  if(page()==='likes')render()
  break
 case 'previous':case 'next':{
  let items=currentWalk()?PLACES.filter(x=>x.city===ITEM[id].city):['explore','likes'].includes(page())?matchExplore(page()==='likes'):LIB.filter(x=>x.city===ITEM[id].city&&x.type===ITEM[id].type)
  if(!items.length){topDialog().close();break}
  let idx=items.findIndex(x=>x.id===id)
  topDialog().close();itemDialog(items[(idx+(a==='next'?1:-1)+items.length)%items.length].id);break
 }
 case 'item':itemDialog(id);break
 case 'leg':legDialog(id);break
 case 'metro':metroDialog(id);break
 case 'resetMetro':{let d=topDialog();if(d.bounds)d.map.fitBounds(d.bounds);break}
 case 'editor':editor();break
 case 'edittab':editTab=id;editorBody(topDialog());break
 case 'changeleg':editLeg(id);break
 case 'hotel':editHotel(id);break
 case 'add':editEvent();break
 case 'new':editEvent({c:id});break
 case 'event':editEvent({id});break
 case 'include':editEvent({ref:id});break
 case 'complete':evt(id).done=!evt(id).done;save(evt(id).done?'打卡成功':'已取消打卡');homeChange();break
 case 'remove':
  dialog('删除安排',`<div class="pad"><p>确定删除「${html(evt(id).title)}」吗？</p><div class="buttons">${btn('close','取消','soft')}${btn('confirmRemove:'+id,'确认删除','primary')}</div></div>`);break
 case 'confirmRemove':trip.events=trip.events.filter(x=>x.id!==id);finishEdit('已删除安排');break
 case 'pick':pick(id);break
 case 'clearPin':setPoint($('form',topDialog()),null);break
 case 'backup':case 'share':case 'copylink':case 'reloadNow':case 'retry':case 'old':case 'history':case 'restore':sharedAction(a,id);break
 case 'download':{
  let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(trip,null,2)],{type:'application/json'}));link.download=`欧洲行程-${trip.year}.json`
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);break
 }
 case 'upload':$('#upfile').click();break
 case 'credits':credits();break
 default:moneyClick(a,id)
 }
})
document.addEventListener('change',e=>{
 if(e.target.id==='area'){area=e.target.value;render()}
 if(e.target.name==='editCity'){editCity=e.target.value;editorBody(topDialog())}
})
document.addEventListener('keydown',e=>{
 if(!topDialog()&&page()==='home'&&$('.hero').getBoundingClientRect().bottom>150&&!e.target.closest('.leaflet-container')){
  if(e.key==='ArrowLeft')navigateSlide('prev')
  if(e.key==='ArrowRight')navigateSlide('next')
 }
})
let start
document.addEventListener('touchstart',e=>{start=e.target.closest('.hero')?e.changedTouches[0]:null},{passive:true})
document.addEventListener('touchend',e=>{
 if(!start)return
 let end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)navigateSlide(dx<0?'next':'prev')
 start=null
},{passive:true})
function linkedDay(){
 const match=location.hash.match(/^#(stay|day)-([a-z]+)(?:-(\d{1,3}))?$/)
 if(!match||!Object.hasOwn(CITY,match[2]))return ''
 const [,kind,id,n]=match
 choose(id,+n||hotel(id)?.start||dates(id)[0])
 const i=slides.findIndex(s=>s[0]===id)
 if(i>=0)slide=i
 return kind==='stay'?'.stay-row':'#plan'
}
function showLinkedDay(selector){
 if(selector)requestAnimationFrame(()=>$(selector)?.scrollIntoView({block:'start'}))
}
window.addEventListener('hashchange',()=>{
 closeAll()
 if(page()==='explore'){placeKind=placeHash()||'all';category=placeHash()?'place':location.hash==='#walks'?'walk':location.hash==='#food'?'food':'all';mealKind='all';if(category==='walk'||category==='place')area='all'}
 const dest=linkedDay()
 render();window.scrollTo(0,0);showLinkedDay(dest)
})
const initialDayTarget=linkedDay()
initShared()
showLinkedDay(initialDayTarget)
