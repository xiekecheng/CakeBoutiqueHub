# CakeBoutiqueHub

蛋糕精品店 uni-app（Vue 3 + Vite 4）。

## 本分支：购物车闭环（feat/cart-pinia-mock）

- Pinia：`src/stores/cart.js`（购物车，`uni.setStorageSync` 持久化，刷新不丢）、`src/stores/user.js`（最小登录态，mock token）
- 请求层：`src/utils/request.js`（`uni.request` 封装，`BASE_URL` 为空即 mock 模式，token 自动带 `Authorization`）
- 商品 mock：`src/mock/goods.js`（8 个蛋糕）+ `src/api/goods.js`（`getGoodsList` / `getGoodsDetail` / `getRecommendGoods`）
- 闭环路径：首页推荐 / 商品列表 → 商品详情 → 加购 → 购物车（选 / 加减 / 删除 / 全选 / 合计）→ 结算（mock，生成订单号 `CB + 时间戳`，只清除已选中）
- 顺带修了首页 `{{ title }}` 未定义的 bug，Banner 改成 props + 真实图片轮播
- 新增 `src/pages/goods/detail.vue`，并在 `src/pages.json` 注册

## 怎么跑

```bash
npm install
npm run dev:h5        # H5
npm run dev:mp-weixin # 微信小程序
```

注意：`package.json` 加了 `pinia ^2.1.7`，但 `package-lock.json` 本次未更新，本地必须先跑 `npm install`。

## 切真实后端

只改两处：

1. `src/utils/request.js` 的 `BASE_URL` 改成后端域名
2. `src/api/goods.js` 把 mock 调用换成 `request({ url: "/goods/list" })`（文件里已留示例注释）

## 第二批优化（同分支追加）

- 订单闭环：`src/stores/order.js`（本地持久化）+ 订单页重写，结算后订单会落到订单列表，不再只弹个框就丢了
- 我的页重写：显示昵称 / 订单数 / 购物车件数，登录 / 退出登录
- 登录页重写：mock 登录，填昵称即可，密码不发送、不保存
- 标题修正：`pages.json` 全局标题改为 Cake Boutique，登录页标题改为“登录”

## 未做的事

- `package-lock.json` 未更新，未在本地跑 build
- 无真实支付 / 登录后端，结算和登录都是 mock
- tabBar 图标仍缺（除首页外图标被注释），manifest.json 的 name/appid 仍为空
