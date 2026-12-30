# 欧洲之旅

[打开 GitHub 独立站](https://w2129676211-maker.github.io/europe-trip-2027/) · [路线地图](https://w2129676211-maker.github.io/europe-trip-2027/#map) · [旅行预算](https://w2129676211-maker.github.io/europe-trip-2027/#budget)

从吉隆坡出发，经多哈飞往巴黎，乘火车到布鲁塞尔，一路南下到意大利，最后经阿姆斯特丹返回厦门。沿途可以查看照片、规划城市散步、查询地铁图和编辑开销。

## 使用说明

[欧洲景点](https://w2129676211-maker.github.io/europe-trip-2027/#places) 收录七站共 50 处，包含免费街区、城市地标、[球场和体育](https://w2129676211-maker.github.io/europe-trip-2027/#football) 与[丁丁和漫画](https://w2129676211-maker.github.io/europe-trip-2027/#tintin)。距离按标注的市中心地标到景点的直线距离计算。打开卡片可查票价、开放时间、注意事项和购票方式，场次和价格以所附官方信息为准。备选地点仅在确认保存后加入行程，不自动记账。

[城市漫步](https://w2129676211-maker.github.io/europe-trip-2027/#walks) 提供七城路线和 50 个停靠点。点地图编号可读街区故事、查看菜单和分段导航，打卡由同行人共享。吉隆坡、多哈、厦门保留交通行程，不列在欧洲景点和美食里。

[欧洲美食](https://w2129676211-maker.github.io/europe-trip-2027/#food) 可以按城市、餐食种类、价格及店铺筛选。估价仅供规划，店铺详情以所附官网为准。照片来自 Wikimedia Commons，署名和授权可在每道菜的详情中查看。

[伴手礼灵感](https://w2129676211-maker.github.io/europe-trip-2027/#ideas) 里的候选纪念品不会自动计入预算。选中后可新增或替换待购买的模拟礼物。

[伴手礼清单](https://w2129676211-maker.github.io/europe-trip-2027/#gifts) 按欧洲七站列出礼物。收礼人、数量、购买地点、总价和购买状态都保存在对应的预算记录中。收礼人请只填昵称。

- 预算含五笔已支出和按学生旅行标准估算的模拟数据。可按日期、分类或状态筛选。点开费用即可改价、取消模拟标记或记录实际支出。

- 任何持有网站链接的人都能查看和修改行程、住宿、打卡和预算。只使用昵称，勿写入证件、订单号、联系方式等敏感信息。
- 每笔费用保留原始金额和原币。更换估值汇率后，网站重新计算当地币种和人民币价值。可设置个人预算上限并区分每人费用、大家平摊和指定成员的支出。
- 共享记录存放在网站数据库中，GitHub 保存应用源代码和初始资料。网站访客不需要 GitHub 账号。收藏仅留在本机。

## 运行和素材

照片授权与地图资料见 `public/source.js` 和网站底部「图片与地图来源」。照片和地图的权利归相应作者及提供方。

- 前端入口在 `public/index.html`，可直接打开本地副本。多人共享需要下方的 API 和数据库。GitHub Pages 从 `gh-pages` 分支根目录发布，前端文件来自 `main` 的 `public/`。GitHub 独立站和[原站](https://europe-jan-voyage-qr41.amusedangel2049.chatgpt.site/)连接同一套共享数据库。
- 共享接口位于 `app/api/plan/route.ts`，使用 Cloudflare D1 绑定 `DB`。写入按版本号核对，保留最近 24 份快照。客户端会合并不同项目的改动，同一个字段冲突时提示选择。
- 线上数据和本机收藏不随代码提交。请在网页「共享与备份」中导出最新行程。导入备份会替换所有人看到的内容。
- 使用 Node.js 22.14 或更新的兼容版本及支持 Cloudflare Workers 的操作系统。首次启动前依次运行以下命令，数据库迁移仅执行一次。

```sh
npm ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_careful_reptil.sql
npm run start
```

## 资料说明

2027 年 2 月 1 日晚间的 MF812 按旅行计划保留，请以机票为准。[史基浦机场航班查询](https://www.schiphol.nl/en/departures/MF0812/) · [OUIGO 官方车站](https://www.ouigo.com/trajets/paris-bruxelles) · [欧洲央行参考汇率](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html)

巴黎封面和伴手礼商品示意图使用 AI 生成。景点、美食和交通照片来自 Wikimedia Commons。地图使用 Leaflet 和 OpenStreetMap，实线为预先计算的步行参考，虚线为示意。航班机型和交通工具照片仅作示意。交通运营方发布的线路图供行前查阅，更新以运营方网站为准。
