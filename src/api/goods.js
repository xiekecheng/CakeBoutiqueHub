import { MOCK_GOODS } from "@/mock/goods.js";
import { mockDelay } from "@/utils/request.js";

// 现阶段走 mock 数据。切真实后端时，把下面三个函数换成 request() 调用，例如：
// import { request } from "@/utils/request.js";
// export function getGoodsList() { return request({ url: "/goods/list", method: "GET" }); }

export async function getGoodsList() {
  await mockDelay(300);
  return { list: MOCK_GOODS };
}

export async function getGoodsDetail(id) {
  await mockDelay(200);
  const item = MOCK_GOODS.find((g) => String(g.id) === String(id));
  if (!item) throw new Error("商品不存在");
  return item;
}

export async function getRecommendGoods() {
  await mockDelay(200);
  return { list: MOCK_GOODS.slice(0, 4) };
}
