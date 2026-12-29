import document from '../public/index.html?raw'
export const dynamic = 'force-dynamic'
export function GET(){ return new Response(document,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-cache"}}) }
