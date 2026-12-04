<template>
	<view class="page">
		<view v-if="loading" class="loading"><text>加载中...</text></view>
		<view v-else-if="!goods" class="empty"><text>商品不存在</text></view>
		<view v-else>
			<image class="big" :src="goods.image" mode="aspectFill"></image>
			<view class="body">
				<text class="name">{{ goods.name }}</text>
				<view class="price-row">
					<text class="price">{{ formatPrice(goods.price) }}</text>
					<text class="old">{{ formatPrice(goods.originalPrice) }}</text>
					<text class="sales">已售 {{ goods.sales }} · 库存 {{ goods.stock }}</text>
				</view>
				<text class="desc">{{ goods.desc }}</text>
				<view class="qty-row">
					<text>数量</text>
					<view class="stepper">
						<text class="step" @click="changeQty(-1)">-</text>
						<text class="qty">{{ qty }}</text>
						<text class="step" @click="changeQty(1)">+</text>
					</view>
				</view>
			</view>
			<view class="footer">
				<view class="btn ghost" @click="addToCart"><text>加入购物车</text></view>
				<view class="btn primary" @click="buyNow"><text>立即购买</text></view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { getGoodsDetail } from "@/api/goods.js";
import { useCartStore } from "@/stores/cart.js";
import { formatPrice } from "@/utils/format.js";

const goods = ref(null);
const loading = ref(true);
const qty = ref(1);
const cartStore = useCartStore();

function changeQty(delta) {
	qty.value = Math.max(1, Math.min(99, qty.value + delta));
}

function addToCart() {
	if (!goods.value) return;
	cartStore.addToCart(goods.value, qty.value);
	uni.showToast({ title: "已加入购物车", icon: "success" });
}

function buyNow() {
	addToCart();
	uni.switchTab({ url: "/pages/cart/cart" });
}

onLoad(async (options) => {
	loading.value = true;
	try {
		goods.value = await getGoodsDetail(options.id);
	} catch (e) {
		uni.showToast({ title: "商品不存在", icon: "none" });
	} finally {
		loading.value = false;
	}
});
</script>

<style lang="scss" scoped>
.page { background: #f8f8f8; min-height: 100vh; padding-bottom: 140rpx; }
.loading, .empty { text-align: center; color: #999; padding: 100rpx 0; }
.big { width: 100%; height: 600rpx; }
.body { padding: 30rpx; background: #fff; }
.name { font-size: 38rpx; font-weight: bold; }
.price-row { display: flex; align-items: baseline; gap: 12rpx; margin: 16rpx 0; }
.price { font-size: 40rpx; color: #e76f51; font-weight: bold; }
.old { font-size: 26rpx; color: #bbb; text-decoration: line-through; }
.sales { font-size: 24rpx; color: #999; margin-left: auto; }
.desc { font-size: 28rpx; color: #666; line-height: 1.6; }
.qty-row { display: flex; justify-content: space-between; align-items: center; margin-top: 30rpx; font-size: 30rpx; }
.stepper { display: flex; align-items: center; gap: 20rpx; }
.step { width: 56rpx; height: 56rpx; line-height: 56rpx; text-align: center; background: #f1f1f1; border-radius: 50%; font-size: 32rpx; }
.qty { font-size: 32rpx; min-width: 50rpx; text-align: center; }
.footer { position: fixed; left: 0; right: 0; bottom: 0; display: flex; gap: 20rpx; padding: 20rpx 30rpx 40rpx; background: #fff; }
.btn { flex: 1; text-align: center; padding: 24rpx 0; border-radius: 40rpx; font-size: 30rpx; }
.btn.ghost { background: #fff1ec; color: #e76f51; }
.btn.primary { background: #e76f51; color: #fff; }
</style>
