'use strict'
let editTab='agenda',editCity='paris'
function editor(tab='agenda',c=city){
 editTab=tab;editCity=c
 let el=dialog('编辑行程','','edit-dialog')
 editorBody(el)
}
function editorBody(el){
 let c=CITY[editCity]
 let body=''
 if(editTab==='agenda'){
  let items=trip.events.filter(e=>e.city===editCity).sort((a,b)=>a.date-b.date||timeOrder(a)-timeOrder(b))
  body=`<div class="between">${selectField('editCity',CITIES.map(x=>[x.id,x.name]),editCity)}${btn('new:'+editCity,ico('plus',18)+'添加安排','soft')}</div>${items.length?items.map(e=>editRow('event:'+e.id,dt(e.date)+' · '+(e.time||'时间待定'),e.title,e.ref||'',e.done?'circle-check':'map-pin')).join(''):'<p class="notice">还没有个人安排。航班、列车和接驳可在「交通」里修改。</p>'}`
 }
 if(editTab==='stay'){
  body=CITIES.map(x=>{let h=hotel(x.id);return editRow('hotel:'+x.id,x.name+' · '+(h?range(h.start,h.end)+' · '+h.status:'未添加'),h?.name||'添加住宿',x.pic)}).join('')
 }
 if(editTab==='transport')body=trip.legs.map(l=>editRow('changeleg:'+l.id,dt(l.start)+' · '+l.time+' · '+l.code,l.title,l.pic)).join('')
 if(editTab==='general')body=`<form class="form" data-type="general">${field('title','旅行名称',trip.title,'text','required maxlength="20"')}${field('year','出发年份',trip.year,'number','required min="2000" max="2099"')}<p class="hint">修改年份会整程平移，航班与车次需要重新核对。</p>${submitRow()}</form><hr>${btn('backup',ico('download',18)+'备份或恢复行程','soft')}`
 $('.dlg-body',el).innerHTML=`<div class="pad">${tabs([['agenda','每日安排'],['transport','交通'],['stay','住宿'],['general','旅行设置']],editTab,'edittab')}${body}<p class="hint">${ico('hard-drive',16)} 行程和预算对所有访客可见，请勿填写敏感信息。</p></div>`
}
function editRow(act,small,name,img,icon){return btn(act,`${img?pic(img):ico(icon||'calendar',22)}<div><small>${html(small)}</small><b>${html(name)}</b></div>${ico('pencil',16)}`,'editable')}
function selectField(name,opts,selected){
 return `<div class="select-wrap"><select aria-label="${name==='editCity'?'选择城市':name==='status'?'入住状态':'选择类型'}" name="${name}">${opts.map(([v,k])=>`<option value="${v}"${v===selected?' selected':''}>${html(k)}</option>`).join('')}</select>${ico('chevron-down',16)}</div>`
}
function field(key,label,val,kind='text',attr='maxlength="135"'){
 return `<label>${label}<input type="${kind}" value="${html(val)}" name="${key}" ${attr}></label>`
}
function memo(val){return `<label>备注<textarea name="note" maxlength="1000" rows="3" placeholder="预订信息、想去的地方或其他提醒">${html(val)}</textarea></label>`}
function dateInput(k,label,n,req=true){return field(k,label,n?dateObj(n).toISOString().slice(0,10):'','date',`min="${trip.year}-01-01" max="${trip.year}-12-31" ${req?'required':''}`)}
function toDay(val){return val?Math.round((Date.parse(val+'T00:00:00Z')-Date.UTC(trip.year,0,1))/86400000)+1:null}
function submitRow(extra=''){
 return `<div class="submit">${extra}<div>${btn('close','取消','soft')}<button type="submit" class="primary">保存修改</button></div></div>`
}
function pickerRow(p,id){
 return `<div class="picker"><input name="point" type="hidden" value="${p?p.join(','):''}">${btn('pick:'+id,ico('map-pin',17)+`<span>${p?'调整地图位置':'在地图上标记'}</span>`,'soft')}<span class="coords">${p?p.map(x=>x.toFixed(4)).join(', '):''}</span>${btn('clearPin','清除','subtle')}</div>`
}
function readPoint(form){let v=form.elements.point.value.split(',').map(Number);return goodpoint(v)?v:null}
function setPoint(form,p){
 form.elements.point.value=p?p.join(','):''
 $('.picker button span',form).textContent=p?'调整地图位置':'在地图上标记'
 $('.coords',form).textContent=p?p.map(x=>x.toFixed(4)).join(', '):''
}
function pick(id){
 let form=$('form',topDialog()),p=readPoint(form)
 let el=dialog('在地图上选择位置',`<div id="picker-map"></div><div class="pad"><div class="hint">点击地图放置标记，拖动标记微调位置。</div><div class="buttons">${btn('close','取消','soft')}<button class="primary" id="confirmPin">使用此位置</button></div></div>`,'pick-dialog')
 let m=el.map=mapAt('picker-map');m.setView(p||CITY[id].p,p?16:13)
 let marker=L.marker(p||CITY[id].p,{icon:markerHTML(ico('map-pin',18)),draggable:true}).addTo(m)
 m.on('click',e=>marker.setLatLng(e.latlng))
 $('#confirmPin',el).onclick=()=>{let ll=marker.getLatLng().wrap();setPoint(form,[+ll.lat.toFixed(6),+ll.lng.toFixed(6)]);el.close()}
}
function editHotel(id){
 const c=CITY[id],d=dates(id),h=hotel(id)||{city:id,status:'待预订',start:d[0],end:d.at(-1)>d[0]?d.at(-1):null},isParis=h.name==='ibis budget Paris Porte de Montmartre'
 let modal=dialog('住宿 · '+c.name,`<form data-type="hotel" data-id="${id}" class="form pad">
 ${isParis?`<div class="hotel-lead">${pic('ibis','巴黎宜必思快捷酒店门前街景')}${ext('https://all.accor.com/hotel/2597/index.en.shtml','核对酒店官网','soft')}</div>`:''}
 ${field('name','酒店名称',h.name||'','text','maxlength="150" placeholder="还没订可留空"')}
 ${field('address','地址',h.address||'','text','maxlength="250" placeholder="街道、门牌号和城市"')}
 <div class="between">${pickerRow(h.p,id)}${h.address||h.name?ext(gmap((h.address||h.name)+' '+c.en),'查地址','plain-link'):''}</div>
 <div class="pair">${dateInput('start','入住',h.start,false)}${dateInput('end','退房',h.end,false)}</div>
 <label>预订状态${selectField('status',['待预订','已安排','已预订','无需住宿'].map(x=>[x,x]),h.status)}</label>
 ${memo(h.note||'')}${submitRow()}</form>`)
 let form=$('form',modal)
 form.elements.address.addEventListener('change',()=>{if(h.p&&String(readPoint(form))===String(h.p))setPoint(form,null)})
}
function editLeg(id){
 let l=leg(id)
 dialog('编辑交通',`<form data-type="leg" data-id="${id}" class="form pad">
 <div class="leg-preview">${pic(l.pic,l.code)}<b>${html(l.title)}</b></div>
 <div class="pair">${dateInput('start','出发日期',l.start)}${dateInput('end','抵达日期',l.end,id!=='bus')}</div>
 ${field('time',id==='bus'?'当地时间（出发 – 到达）':'当地时间',l.time,'text','required maxlength="45" placeholder="起飞、抵达时间或时段"')}${field('code','班次 / 交通安排',l.code,'text','required maxlength="65"')}
 <label>交通方式${selectField('mode',[['plane','飞机'],['train-front','火车'],['bus-front','巴士']],l.mode)}</label>
 ${id==='mf812'?`<label class="check"><input name="conflict" type="checkbox" ${l.conflict?'checked':''}>保留「请核对 MF812 机票」提醒</label>`:''}
 ${memo(l.note)}${submitRow()}</form>`)
}
function editEvent({id,ref,c=city}={}){
 let r=ref?ITEM[ref]:null,prev=evt(id)
 c=prev?.city||r?.city||c
 let x=prev||{city:c,date:c===city&&day?day:dates(c)[0]||leg('bus').end||leg('bus').start,time:'',title:r?.name||'',note:r?.type==='food'?[r.en,...(eatery(r)?.slice(0,2)||[r.zone]),'人均估计 '+foodRange(r)].join(' · '):'',kind:r?.type||'other',ref:r?.id}
 if(!prev&&r?.walk){
  const w=WALKS[r.city],d=dates(c)
  x.date=d.includes(w.day)?w.day:d[0]||w.day
  x.note=w.stops[0][0]+' → '+w.stops.at(-1)[0]+' · '+w.distance+' 公里 · '+w.hours
 }
 let el=dialog((id?'修改安排':'添加安排')+' · '+CITY[c].name,`<form class="form pad" data-type="event" data-city="${c}" data-id="${id||''}" data-ref="${x.ref||''}">
 ${x.ref?`<div class="leg-preview">${pic(x.ref)}<b>${html(ITEM[x.ref].en)}</b></div>`:''}
 ${field('title','安排名称',x.title,'text','required maxlength="85" placeholder="景点、餐厅或其他安排"')}
 <div class="pair">${dateInput('date','日期',x.date)}${field('time','时间',x.time,'text','maxlength="32" placeholder="例如 09:30、傍晚"')}</div>
 ${!x.ref?`<label>类型${selectField('kind',[['place','景点'],['food','美食'],['other','其他'],['hotel','住宿']],x.kind)}</label>`:''}
 ${x.kind!=='hotel'?pickerRow(eventPosition(x),c):''}${memo(x.note)}
 ${submitRow(id?btn('remove:'+id,ico('trash',16)+'删除','danger'):'' )}</form>`)
}
function finishEdit(message,focus){
 let hadEditor=!!$('dialog.edit-dialog[open]')
 closeAll();render()
 if(hadEditor)editor(editTab,editCity)
 if(focus&&!hadEditor&&page()==='home')$('#route').scrollIntoView({block:'start'})
 save(message)
}
document.addEventListener('submit',e=>{
 let f=e.target;if(!f.dataset.type)return;e.preventDefault()
 let {type,id,city:c,ref}=f.dataset,v=Object.fromEntries(new FormData(f).entries())
 for(let k in v)v[k]=v[k].trim()
 if(f.elements.namedItem('title')&&!v.title||type==='leg'&&(!v.time||!v.code))return toast('请填写必填内容')
 let a=toDay(v.start),b=toDay(v.end)
 if(b&&(!a||b<a||type==='hotel'&&a===b))return toast(type==='hotel'?'退房需晚于入住，请核对日期':'抵达日期不能早于出发日期')
 if(type==='general'){
  trip.year=Number(v.year);trip.title=v.title
 }else if(type==='hotel'){
  let h=hotel(id);if(!h){h={city:id};trip.hotels.push(h)}
  Object.assign(h,{name:v.name,address:v.address,note:v.note,status:v.status,start:a,end:b,p:readPoint(f)})
 }else if(type==='leg'){
  let l=leg(id)
  Object.assign(l,{start:a,end:b,time:v.time,code:v.code,note:v.note,mode:v.mode,conflict:!!v.conflict})
 }else if(type==='event'){
  let old=evt(id),ev={id:id||'ev'+Date.now(),date:toDay(v.date),title:v.title,time:v.time,kind:v.kind||ITEM[ref]?.type||'other',ref:ref||null,note:v.note,city:c,p:f.elements.point?readPoint(f):null,suggested:false,done:old?.done||false}
  if(old)Object.assign(old,ev);else trip.events.push(ev)
  choose(c,ev.date)
 }
 finishEdit(type==='event'&&!id?'已加入'+CITY[c].name+'行程':'已保存修改',type==='event')
})
