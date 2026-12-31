import {env} from "cloudflare:workers"
import {z} from "zod"
export const dynamic = "force-dynamic"

const id = z.string().regex(/^[a-z0-9]{1,36}$/)
const date = z.number().int().min(1).max(366)
const city = z.enum(["paris","brussels","kul","doh","pisa","florence","rome","milan","amsterdam","xiamen"])
const note = z.string().max(1000)
const point = z.tuple([z.number().min(-90).max(90),z.number().min(-180).max(180)]).nullable()
const title = z.string().trim().min(1).max(140)
const flight = z.object({
 id, start:date, end:date.nullable(), time:title, code:title, mode:z.enum(["plane","train-front","bus-front"]), note, conflict:z.boolean().optional()
}).refine(x=>x.end===null?x.id==="bus":x.start<=x.end)
const event = z.object({
 id:z.string().regex(/^ev[0-9]{1,20}$/),date,city,title,note,time:z.string().max(65),ref:id.nullable(),
 kind:z.enum(["place","food","hotel","other"]),suggested:z.boolean(),done:z.boolean(),p:point
})
const hotel = z.object({
 city,start:date.nullable(),end:date.nullable(),name:z.string().max(150),address:z.string().max(250),status:z.enum(["已安排","待预订","已预订","无需住宿"]),note,p:point
}).refine(x=>x.end===null||x.start!==null&&x.end>x.start)
const currency = z.enum(["CNY","EUR","MYR","QAR","USD"])
const amount = z.number().finite().nonnegative().max(99999999)
const person = z.object({id,name:z.string().trim().min(1).max(24),cap:amount.nullable(),currency})
const gift=z.object({
 city:z.enum(["paris","brussels","pisa","florence","rome","milan","amsterdam"]),
 qty:z.number().int().min(1).max(999),art:z.number().int().min(-1).max(29),
 recipient:z.string().max(100),shop:z.string().max(180),restoreSim:z.boolean().optional()
})
const expense = z.object({id,title,note,day:date,amount,currency,local:currency,paid:z.boolean(),scope:id,splitBy:z.number().int().min(1).max(50).optional(),
 gift:gift.optional(),simulated:z.boolean().optional(),bucket:z.enum(["gift","metro"]).optional(),
 category:z.enum(["air","rail","stay","food","sight","other"])})
const rate = z.number().finite().min(0.0001).max(9999)
const unique=(arr:Array<{id:string}>)=>new Set(arr.map(x=>x.id)).size===arr.length
const budget=z.object({
 giftLimit:amount.optional(),
 people:z.array(person).min(1).max(50).refine(unique),expenses:z.array(expense).max(500).refine(unique),
 rates:z.object({CNY:z.literal(1),EUR:rate,MYR:rate,QAR:rate,USD:rate})
}).refine(b=>b.expenses.every(e=>["each","split"].includes(e.scope)||b.people.some(p=>p.id===e.scope)))
const ids=["fly1","fly2","ouigo","crl","fly3","mover","pisa","italia","bus","linams","mf812"]
const plan=z.object({
 walked:z.record(z.string().regex(/^(paris|brussels|pisa|florence|rome|milan|amsterdam)[0-9]$/),z.boolean()).optional(),
 version:z.literal(4),year:z.number().int().min(2000).max(2099),title:z.string().trim().min(1).max(20),
 legs:z.array(flight).length(ids.length).refine(rows=>ids.every(k=>rows.some(l=>l.id===k))),
 events:z.array(event).max(450).refine(unique),hotels:z.array(hotel).max(10).refine(rows=>new Set(rows.map(x=>x.city)).size===rows.length),
 budget
})
const proposal=z.object({rev:z.number().int().nonnegative().max(2000000000),plan})
const pagesOrigin = 'https://w2129676211-maker.github.io'
const headers = {
 'Access-Control-Allow-Origin': pagesOrigin,
 'Cache-Control':'no-store, private',
 'X-Content-Type-Options':'nosniff'
}
const json=(data:unknown,status=200)=>Response.json(data,{status,headers})
export function OPTIONS(req:Request) {
 if(req.headers.get('Origin')!==pagesOrigin) return new Response(null,{status:403})
 return new Response(null,{status:204,headers:{
   ...headers,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
   'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'3600'
 }})
}
type Snapshot={rev:number;plan:string;saved:number}
async function read(db:D1Database,rev?:number,known?:string|null) {
 const row=await db.prepare("SELECT rev,plan,saved FROM plans WHERE rev<=? ORDER BY rev DESC LIMIT 1").bind(rev??2147483647).first<Snapshot>()
 if(!row)return {rev:0,saved:0,plan:null}
 if(known===String(row.rev))return {rev:row.rev,saved:row.saved}
 return {rev:row.rev,saved:row.saved,plan:JSON.parse(row.plan)}
}
export async function GET(req:Request){
 if(!env.DB)return json({error:"database"},503)
 const q=new URL(req.url).searchParams
 if(q.has("history"))return json({history:(await env.DB.prepare("SELECT rev,saved FROM plans ORDER BY rev DESC LIMIT 24").all()).results})
 return json(await read(env.DB,q.has("rev")?Number(q.get("rev")):undefined,q.get("known")))
}
export async function POST(req:Request){
 if(!env.DB)return json({error:"database"},503)
 const origin=req.headers.get('Origin')
 const isPages=origin===pagesOrigin
 const media=req.headers.get('Content-Type')?.split(';')[0].trim()
 if(!isPages && (req.headers.get('sec-fetch-site')==='cross-site' || (origin && origin!==new URL(req.url).origin)))return json({error:'origin'},403)
 if(media!=='application/json' && !(isPages && media==='text/plain'))return json({error:'media'},415)
 if(Number(req.headers.get("content-length"))>384000)return json({error:"size"},413)
 const raw=await req.text()
 if(raw.length>384000)return json({error:"size"},413)
 let input
 try{input=proposal.safeParse(JSON.parse(raw))}catch{return json({error:"body"},400)}
 if(!input.success)return json({error:"invalid",path:input.error.issues[0]?.path},422)
 const {rev,plan:next}=input.data, saved=Date.now()
 // Only a writer that read the latest revision can replace a slot in this 24-version history.
 const result=await env.DB.prepare("INSERT OR REPLACE INTO plans (slot,rev,plan,saved) SELECT ?,?,?,? WHERE COALESCE((SELECT max(rev) FROM plans),0)=?")
  .bind((rev+1)%24,rev+1,JSON.stringify(next),saved,rev).run()
 if(!result.meta.changes)return json(await read(env.DB),409)
 return json({rev:rev+1,saved})
}
