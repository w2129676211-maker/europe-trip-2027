'use strict'
let mainMap=null, focal=null
function destroyMaps(){if(mainMap){mainMap.remove();mainMap=null}}
const hub=id=>HUB[id].slice(1)
const markerHTML=(s,style='')=>L.divIcon({className:'custom-pin',html:`<span class="marker ${style}">${s}</span>`,iconSize:[32,32],iconAnchor:[16,16]})
function mapAt(el,scroll=true){
 let m=L.map(el,{zoomAnimation:false,scrollWheelZoom:scroll,zoomControl:false,attributionControl:false,minZoom:2,maxZoom:19,zoomSnap:0.25,worldCopyJump:true})
 L.control.attribution({prefix:false}).addTo(m)
 L.control.zoom({position:'bottomright',zoomInTitle:'放大',zoomOutTitle:'缩小'}).addTo(m)
 let tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,referrerPolicy:'strict-origin-when-cross-origin',attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'})
 let n=0,fail=0
 tiles.on('tileload',()=>{n++})
 tiles.on('tileerror',()=>{fail++})
 tiles.on('load',()=>{if(!n&&fail&&!$('.mapError',m.getContainer())){let b=document.createElement('div');b.className='mapError';b.innerHTML=ext(gmap([m.getCenter().lat,m.getCenter().lng]),'地图暂时无法载入，打开 Google 地图');m.getContainer().append(b)}})
 tiles.addTo(m)
 m.points={}
 return m
}
function pin(m,p,id,title,content,symbol,cl='',tooltip=false){
 let a=L.marker(p,{icon:markerHTML(symbol,cl),title,alt:title,keyboard:true,riseOnHover:true,zIndexOffset:cl==='extra'?-500:0}).addTo(m)
 a.bindPopup(`<div class="popup"><b>${html(title)}</b>${content}</div>`,{offset:[0,-9],maxWidth:232,minWidth:145})
 if(tooltip)a.bindTooltip(html(title),{permanent:true,direction:tooltip===true?'top':tooltip,offset:tooltip==='left'?[-13,0]:tooltip==='right'?[13,0]:[0,-11],className:'city-tag'})
 m.points[id]=a
 return a
}
function fit(m,pts,maxZoom=15,pad=46){
 if(!pts.length)return m.setView(CITY[city].p,13)
 if(pts.length===1)return m.setView(pts[0],maxZoom)
 return m.fitBounds(pts,{padding:[pad,pad],maxZoom,animate:false})
}
function line(m,pts,dashed=false,col='#f85b3b'){
 let opt={lineCap:'round',lineJoin:'round',interactive:false,dashArray:dashed?'7 8':null}
 L.polyline(pts,{...opt,color:'white',weight:7,opacity:0.94}).addTo(m)
 return L.polyline(pts,{...opt,color:col,weight:4,opacity:.98}).addTo(m)
}
function pointPopup(q){return ext(gmap(q),ico('navigation',15)+'打开导航','plain-link')}
function cityPoints(id=city,n=day){
 let h=hotel(id),local=daily(id,n),out=[]
 for(let e of local){
  if(e.mode)continue
  let p=eventPosition(e),loc=e.kind==='hotel'
  if(goodpoint(p))out.push({p,id:e.id,name:loc&&h?.name?h.name:e.title,ref:e.ref,hotel:loc})
 }
 if(id==='pisa'&&out.some(s=>s.ref==='pisa')&&local.some(t=>t.id==='pisa'&&t.from===id)){
  out.unshift({p:hub('pc'),name:'比萨中央车站',id:'pcstart'})
  out.push({p:hub('pc'),name:'比萨中央车站',id:'pcend'})
 }
 for(const l of local.filter(l=>l.id==='bus')){
  const first=l.to===id,k=first?l.b:l.a
  const stop={p:hub(k),id:'bus',name:HUB[k][0],transit:true,coach:true}
  if(first)out.unshift(stop);else out.push(stop)
 }
 if(!out.length){
  let stops=new Set()
  for(let l of local){if(id===l.from)stops.add(l.a);if(id===l.to)stops.add(l.b)}
  for(let key of stops)out.push({p:hub(key),id:key,name:HUB[key][0],transit:true})
 }
 if(!out.length&&id==='milan')for(let r of PLACES.filter(x=>x.city===id&&!x.extra))out.push({...r,ref:r.id,optional:true})
 if(!out.length)out.push({p:CITY[id].p,name:CITY[id].name,id})
 return out
}
function cityMap(m,id=city,n=day,all=false){
 let pts=cityPoints(id,n),distance=0,hasDash=false
 for(let i=1;i<pts.length;i++){
  let a=pts[i-1].p,b=pts[i].p,key=[a,b].map(x=>x.slice().reverse().join(',')).join(';'),r=ROUTES[key]
  if(r){distance+=r[0];line(m,r[1])}
  else{hasDash=true;line(m,[a,b],true)}
 }
 let h=hotel(id)
 if(h?.p&&!pts.some(x=>x.hotel))pin(m,h.p,'hotel',h.name||'住宿',pointPopup(h.p),ico('bed-double',17),'hotel-pin')
 pts.forEach((x,i)=>{
  let coincident=pts.map((v,j)=>v.p.join()===x.p.join()?j+1:0).filter(Boolean)
  if(i+1!==coincident.at(-1))return
  let info=(x.ref?btn('item:'+x.ref,pic(x.ref,x.name),'pp-pic'):'')+pointPopup(x.p)
  if(x.coach)info=btn('leg:bus','夜巴详情','plain-link')+info
  if(x.hotel)info=btn('hotel:'+id,'住宿详情','plain-link')+info
  if(i>0)info+=ext(dirs(pts[i-1].p,x.p,x.transit||pts[i-1].coach?'transit':'walking'),ico('route',15)+'从上一站出发','plain-link')
  pin(m,x.p,x.id,x.name,info,x.hotel?ico('bed-double',17):x.transit?ico('navigation',16):coincident.join('·'),x.hotel?'hotel-pin':'',pts.length===1||x.hotel&&all)
  for(let idx of coincident)m.points[pts[idx-1].id]=m.points[x.id]
 })
 if(all)for(let r of PLACES.filter(x=>x.city===id&&!pts.some(v=>v.ref===x.id)))pin(m,r.p,r.id,r.name,btn('item:'+r.id,pic(r.id,r.name),'pp-pic')+pointPopup(r.p),ico('camera',15),'extra')
 if(focal&&m.points[focal]){focusOn(m,focal);focal=null}
 else{
  const bounds=pts.map(x=>x.p)
  if(h?.p&&id==='brussels'&&!pts.some(x=>x.hotel))bounds.push(h.p)
  const fitCity=()=>fit(m,bounds,pts[0].transit?13:15,all?72:52)
  fitCity()
  m.on('resize',fitCity)
 }
 let info=(pts[0].optional?'推荐散步 · ':'')+(distance?`步行约 ${(distance/1000).toFixed(1)} km`:'')+(hasDash?(distance?' · ':'')+'虚线为示意':'')
 if($('#walking'))$('#walking').innerHTML=ico(distance?'footprints':'map-pin',17)+(info||CITY[id].name+' · '+(n?dt(n):'城市地图'))
}
function miniMap(){destroyMaps();mainMap=mapAt('mini',false);cityMap(mainMap)}
function focusOn(m,key){
 const p=m.points[key]
 if(p){m.setView(p.getLatLng(),Math.max(m.getZoom()||0,15),{animate:false});p.openPopup()}
}
function flight(a,b){
 let path=[]
 for(let i=0;i<=60;i++){
  let t=i/60
  path.push([a[0]*(1-t)+b[0]*t+Math.sin(Math.PI*t)*Math.min(11,Math.abs(b[1]-a[1])*.22+1),a[1]*(1-t)+b[1]*t])
 }
 return path
}
const legPoints=l=>l.mode==='plane'?flight(hub(l.a),hub(l.b)):[l.a,...l.via,l.b].map(hub)
function tripMap(m,which){
 const selected=leg(which),europe=which==='europe'
 const legs=selected?[selected]:trip.legs.filter(x=>!europe||!['fly1','fly2','mf812'].includes(x.id))
 let points=[]
 for(let l of legs){
  let pts=legPoints(l);points.push(...pts)
  if(!selected){
   let end=legs[legs.indexOf(l)-1]
   if(end&&end.b!==l.a)line(m,[hub(end.b),hub(l.a)],true,'#737e87')
  }
  let path=line(m,pts,true,l.mode==='plane'?'#107aae':l.mode==='bus-front'?'#8c54c0':'#f35b32')
  if(selected){
   for(let key of [l.a,...l.via,l.b])pin(m,hub(key),key,HUB[key][0],pointPopup(hub(key)),ico(l.mode,16),'',key===l.a||key===l.b)
  }
 }
 if(!selected){
  let european=[]
  CITIES.filter(c=>!europe||!["kul","doh","xiamen"].includes(c.id)).forEach((c,i)=>{
   let coord=c.id==='kul'||c.id==='doh'?hub(c.id):c.p
   let p=pin(m,coord,c.id,c.name,btn('mapCity:'+c.id,pic(c.pic,c.name)+'查看城市地图','pp-pic'),flag(c),'country-pin',c.id==='pisa'?'left':c.id==='florence'?'right':c.id==='rome'?'left':'top')
   if(!['kul','doh','xiamen'].includes(c.id))european.push(p)
  })
  if(!europe){
   const group=L.marker(hub('cdg'),{title:'查看欧洲段',icon:markerHTML(ico('map',17))}).bindTooltip('欧洲 · 7 城',{permanent:true,direction:'top',offset:[0,-12],className:'city-tag'})
   group.on('click',()=>{mapView='europe';destroyMaps();render()})
   function cluster(){let show=m.getZoom()<5;for(const p of european){if(show)p.remove();else p.addTo(m)}
    if(show)group.addTo(m);else group.remove()}
   m.whenReady(()=>{cluster();m.on('zoomend',cluster)})
  }
 }
 const autofit=()=>fit(m,points,selected?14:7,selected&&innerWidth>760?90:innerWidth<550?48:62)
 autofit()
 m.on('resize',autofit)
}
function mapPage(){
 const l=leg(mapView),c=CITY[mapView],d=c?dates(c.id):[]
 if(c&&!d.includes(day))day=d[0]??null
 return `<section class="shell inner"><div class="section-heading"><h1>路线地图</h1>${btn('home',ico('calendar-days',18)+'返回行程','soft')}</div>
 <div class="map-switch">${tabs([['europe','欧洲段'],['world','全程'],...CITIES.map(x=>[x.id,x.name])],mapView,'mapCity')}</div>
 <div class="map-grid"><aside class="map-aside">${c?`<div class="city-title"><div><h2>${c.name}</h2><span>${c.en}</span></div></div>
 ${d.length?dayNav(d):''}<div class="map-list">${cityPoints(c.id).map((x,i)=>btn('focus:'+x.id,`<strong>${i+1}</strong><span>${html(x.name)}</span>`,'point-row')).join('')}</div>
 ${hotel(c.id)?.p?btn('focusHotel',ico('bed-double')+'住宿定位','soft'):''}${METRO.find(t=>t.id===c.id)?btn('metro:'+c.id,ico('train-front')+'线路图','soft'):''}<p class="hint">相机图标标出附近景点。点击地图标记可打开导航。</p>`:
 `<div class="map-list">${trip.legs.map(x=>btn('segment:'+x.id,`${ico(x.mode,20)}<div><b>${html(x.title)}</b><small>${dt(x.start)} · ${html(x.code)}</small></div>`,'leg-row '+(x.id===l?.id?'selected':''))).join('')}</div>`}</aside>
 <div class="map-main"><div id="bigmap" class="map"></div>
 <div class="map-tools">${btn('recenter',ico('scan',20),'map-button','重置视野')}</div>
 <div class="map-caption">${c?'<span id="walking"></span>':`<div class="legend"><span>飞机</span><span>列车</span><span>巴士</span></div>`}
 ${l?btn('leg:'+l.id,'交通详情','plain-link'):c?btn('backCity','查看当日行程','plain-link'):''}</div><p class="hint">${c?'实线为按街道规划的步行参考路线，虚线只连接地点。':'虚线连接行程站点，不代表实际运行轨迹。'}</p></div></div></section>`
}
function fullMap(){
 const active=$('.map-switch .active')
 if(active)active.parentElement.scrollLeft=Math.max(0,active.offsetLeft-innerWidth/2+active.clientWidth/2)
 mainMap=mapAt('bigmap')
 if(CITY[mapView])cityMap(mainMap,mapView,day,true)
 else tripMap(mainMap,mapView)
}
