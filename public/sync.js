'use strict'
const sharedMode=location.protocol!=='file:'
const CURRENT='roam.europe.shared.v4', HEARTS='roam.europe.likes'
function cacheRead(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function cacheWrite(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
function storeHearts(message){
 if(!cacheWrite(HEARTS,trip.hearts))message='浏览器无法保存收藏'
 toast(message)
}
function pack(t){
 const {year,title,version,hotels,events,budget}=t
 return clone({version,year,title,hotels,events,budget,walked:t.walked||{},legs:t.legs.map(({id,start,end,time,code,mode,note,conflict})=>({id,start,end,time,code,mode,note,conflict:!!conflict}))})
}
function hydrate(s){
 const t=fresh()
 if(s){
  for(let k of ['title','year','hotels','events','budget'])t[k]=clone(s[k])
  for(let x of s.legs){
   const l=t.legs.find(y=>y.id===x.id)
   if(!l)continue
   for(let k of ['start','end','time','code','mode','note','conflict'])l[k]=x[k]
  }
  t.walked=clone(s.walked||{})
  for(let e of t.events)if(!Object.hasOwn(ITEM,e.ref))e.ref=null
 }
 let likes=cacheRead(HEARTS)??cacheRead(KEY)?.hearts??[]
 t.hearts=Array.isArray(likes)?likes.filter(x=>LIB.some(i=>i.id===x)):[]
 return t
}
let revision=0,basePlan=pack(fresh()),dirty=false,saving=false,polling=false,changeNote='',syncState='获取共享行程'
const isGitHubPages=location.origin==='https://w2129676211-maker.github.io'
const apiRoot=(isGitHubPages?'https://europe-jan-voyage-qr41.amusedangel2049.chatgpt.site':'')+'/api/plan'
const bodyType=isGitHubPages?'text/plain;charset=UTF-8':'application/json'
const same=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b)
function cloudState(v){
 syncState=v
 let el=$('#cloud')
 if(el){el.textContent=v;el.closest('button').classList.toggle('unsent',dirty)}
}
function syncButton(){
 return btn('share',ico(sharedMode?'cloud':'hard-drive',18)+`<span id="cloud">${html(syncState)}</span>`,'sync-button'+(dirty?' unsent':''),'共享与备份')
}
async function readPlan(q=''){
 const res=await fetch(apiRoot+q,{cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error('加载失败')
 return await res.json()
}
function useSnapshot(data,redraw=true){
 let next=hydrate(data.plan)
 revision=data.rev
 basePlan=pack(next);trip=next
 dirty=false;cloudState('已同步')
 cacheWrite(CURRENT,{rev:revision,plan:basePlan})
 if(redraw)render()
}
function mergeThree(original,current,incoming){
 let clash=false
 function merge(a,b,c){
  if(same(a,b))return c
  if(same(a,c)||same(b,c))return b
  if([a,b,c].every(s=>s&&typeof s==='object'&&!Array.isArray(s))){
   let out={}
   for(let k of new Set([...Object.keys(a),...Object.keys(b),...Object.keys(c)]))out[k]=merge(a[k],b[k],c[k])
   return out
  }
  if([a,b,c].every(Array.isArray)&&[...a,...b,...c].every(x=>x&&typeof x==='object'&&('id' in x||'city' in x))){
   let key=x=>x.id||x.city,groups=[a,b,c].map(rows=>new Map(rows.map(x=>[key(x),x])))
   return [...new Set([...c,...b].map(key))].map(k=>merge(...groups.map(g=>g.get(k)))).filter(Boolean)
  }
  clash=true;return b
 }
 const merged=merge(original,current,incoming)
 return {merged,clash}
}
function showConflict(server,merged){
 const d=dialog('同一项有两处修改',`<div class="pad"><p>其他人刚刚改过这一项。可以载入对方的最新版本，或保留这次修改。两份版本都可从保存记录中找到。</p><div class="buttons"><button class="soft" id="acceptNew">载入最新版本</button><button class="primary" id="keepLocal">保留我的修改</button></div></div>`)
 $('#acceptNew',d).onclick=()=>{closeAll();useSnapshot(server);toast('已载入共享版本')}
 $('#keepLocal',d).onclick=()=>{closeAll();useSnapshot(server,false);trip=hydrate(merged);render();save('已合并修改')}
}
async function flush(){
 if(saving||!dirty||!sharedMode)return
 saving=true;cloudState('正在保存')
 try{
  let attempts=0
  while(dirty&&++attempts<=4){
   const sent=pack(trip)
   let response=await fetch(apiRoot,{method:'POST',headers:{'Content-Type':bodyType},body:JSON.stringify({rev:revision,plan:sent}),signal:AbortSignal.timeout(14000)})
   let data=await response.json()
   if(response.status===409){
    let other=pack(hydrate(data.plan)),{merged,clash}=mergeThree(basePlan,pack(trip),other)
    if(clash){cloudState('有修改冲突');showConflict(data,merged);return}
    basePlan=other;revision=data.rev;trip=hydrate(merged);render();continue
   }
   if(!response.ok){
    cloudState('未能保存')
    toast(response.status===422?'内容不符合要求，请检查日期、金额或填写长度':'保存失败，请检查网络后重试')
    return
   }
   revision=data.rev;basePlan=sent;cacheWrite(CURRENT,{rev:revision,plan:sent})
   dirty=!same(sent,pack(trip))
  }
  if(!dirty){cloudState('已同步');toast(changeNote||'已保存至共享行程')}
  else cloudState('等待重试')
 }catch{cloudState('未同步 · 重试');toast('未连接到共享行程，点云朵图标可重试')}
 finally{saving=false}
}
function save(msg){
 if(!sharedMode){toast(cacheWrite('roam.offline4',pack(trip))?'已保存至当前设备':'本地保存失败');return}
 changeNote=msg;dirty=true;flush()
}
async function refreshShared(force=false){
 if(!sharedMode||dirty||saving||polling||topDialog()||document.hidden&&!force)return
 polling=true
 let was=revision
 try{
  let data=await readPlan('?known='+revision)
  if(!dirty&&!saving&&was===revision&&!topDialog()){
   if(data.rev!==revision){useSnapshot(data);if(!force)toast('已同步旅伴的修改')}
   else cloudState('已同步')
  }
 }catch{if(!dirty)cloudState('连接中断')}
 finally{polling=false}
}
function initShared(){
 const stored=cacheRead(CURRENT)
 if(sharedMode&&stored){revision=stored.rev;basePlan=stored.plan}
 if(!sharedMode)syncState='本地副本'
 trip=hydrate(sharedMode?stored?.plan:cacheRead('roam.offline4'))
 render()
 if(sharedMode){
  refreshShared(true);setInterval(refreshShared,9000)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshShared(true)})
  window.addEventListener('online',()=>dirty?flush():refreshShared(true))
  window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
 }
}
function sharing(){
 let htmlText=sharedMode?`<p>任何拿到网址的人都能查看、修改行程和预算。每次保存会同步给旅伴。请勿填写护照、订单号或其他隐私信息。</p>
 <div class="buttons">${btn('copylink',ico('link',16)+'复制链接','primary')}${btn('history',ico('history',16)+'保存记录','soft')}${dirty?btn('retry','重试保存','soft'):btn('reloadNow',ico('refresh-cw',16)+'刷新','soft')}</div>
 <div class="hint">${html(syncState)} · 第 ${revision} 版 · 收藏仅保存在本机</div>`:'<p>这是独立的本机副本。请打开在线网站与旅伴共享编辑。</p>'
 dialog('共享与备份',`<div class="pad shared-panel">${htmlText}<hr><h3>行程文件</h3><div class="buttons">${btn('download',ico('download',17)+'导出备份','soft')}${btn('upload',ico('upload',17)+'导入备份','soft')}${cacheRead(KEY)?.version===3?btn('old','旧版本机备份','soft'):''}</div><input id="upfile" type="file" hidden accept="application/json,.json"></div>`)
 $('#upfile').onchange=async e=>{
  try{
   let file=e.target.files[0];if(!file)return
   if(file.size>384000)throw Error('文件过大')
   const t=JSON.parse(await file.text())
   if(t.version!==4||!Array.isArray(t.legs)||!t.budget||typeof t.title!=='string')throw Error('不兼容')
   confirmRestore(t,'导入备份')
  }catch{toast('请选择新版网站导出的 JSON 文件')}
  e.target.value=''
 }
}
function confirmRestore(raw,title){
 const d=dialog(title,`<div class="pad"><p>要将「${html(raw.title)}」的行程和预算应用到${sharedMode?'所有人的共享网站':'这份本机副本'}吗？</p><div class="buttons">${btn('close','取消','soft')}<button id="acceptRestore" class="primary">确认替换</button></div></div>`)
 $('#acceptRestore',d).onclick=async()=>{
  if(!sharedMode)return toast('请在在线版导入，验证文件后再保存')
  if(dirty||saving)return toast('请先完成正在保存的修改')
  $('#acceptRestore',d).disabled=true
  saving=true
  try{
   const res=await fetch(apiRoot,{method:'POST',headers:{'Content-Type':bodyType},body:JSON.stringify({rev:revision,plan:raw})})
   if(!res.ok)throw Error(res.status===409?'共享内容有更新，请先刷新再导入':'无法验证行程内容')
   closeAll();useSnapshot(await readPlan());toast('已更新共享行程')
  }catch(e){toast(e.message);$('#acceptRestore',d).disabled=false}
  finally{saving=false}
 }
}
async function historyPanel(){
 let d=dialog('最近保存的版本','<div class="pad">正在读取…</div>')
 try{
  let {history}=await readPlan('?history')
  $('.dlg-body',d).innerHTML=`<div class="pad"><p class="hint">保留最近 24 个版本。恢复后会新增一份保存记录。</p>${history.map(s=>editRow('restore:'+s.rev,new Date(s.saved).toLocaleString('zh-CN'),'第 '+s.rev+' 版'+(s.rev===revision?' · 当前':''),'','history')).join('')}${btn('restore:0',ico('rotate-ccw',17)+'恢复初始行程和预算','soft')}</div>`
 }catch{$('.dlg-body',d).innerHTML='<p class="pad">读取失败，请稍后重试。</p>'}
}
async function sharedAction(a,id){
 switch(a){
 case 'share':case 'backup':sharing();break
 case 'copylink':{
  const u=location.origin+location.pathname
  try{await navigator.clipboard.writeText(u);toast('已复制共享网址')}
  catch{dialog('共享网址',`<div class="pad">${field('url','复制下面的网址',u,'text','readonly')}</div>`)}
  break
 }
 case 'reloadNow':closeAll();await refreshShared(true);toast(syncState);break
 case 'retry':closeAll();flush();break
 case 'old':{
  let el=document.createElement('a')
  el.href=URL.createObjectURL(new Blob([JSON.stringify(cacheRead(KEY))],{type:'application/json'}))
  el.download='旧版私人行程.json';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),1000);break
 }
 case 'history':historyPanel();break
 case 'restore':
  try{let x=id==='0'?{plan:pack(fresh()),rev:0}:await readPlan('?rev='+id)
   if(x.rev!==Number(id))throw Error()
   confirmRestore(x.plan,'恢复第 '+id+' 版')
  }catch{toast('这个版本已不可用，请刷新')}
  break
 }
}
