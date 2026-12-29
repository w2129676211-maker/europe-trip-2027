import type { Metadata } from "next";
export const metadata: Metadata = {title:"我们的欧洲之旅 · 漫游手记",description:"2027年冬季欧洲行程、地图、美食和个人预算"};
export default function RootLayout({children}: {children:React.ReactNode}){
 return <html lang="zh-CN"><body>{children}</body></html>
}
