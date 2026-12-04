<template>
	<view class="page">
		<view v-if="cartStore.items.length === 0" class="empty">
			<text class="empty-text">购物车还是空的</text>
			<view class="go-btn" @click="goGoods"><text>去逛逛</text></view>
		</view>
		<view v-else>
			<view class="list">
				<view class="item" v-for="it in cartStore.items" :key="it.id">
					<view class="check" :class="{ on: it.selected }" @click="cartStore.toggleSelect(it.id)">
						<text v-if="it.selected">✓</text>
					</view>
					<image class="thumb" :src="it.image" mode="aspectFill"></image>
					<view class="info">
						<text class="name">{{ it.name }}</text>
						<text class="price">{{ formatPrice(it.price) }}</text>
						<view class="stepper">
							<text class="step" @click="cartStore.updateQty(it.id, it.qty - 1)">-</text>
							<text class="qty">{{ it.qty }}</text>
							<text class="step" @click="cartStore.updateQty(it.id, it.qty + 1)">+</text>
						</view>
					</view>
					<text class="del" @click="askRemove(it)">删除</text>
				</view>
			</view>
			<view class="footer">
				<view class="select-all" @click="cartStore.toggleSelectAll()">
					<view class="check" :class="{ on: cartStore.isAllSelected }">
						<text v-if="cartStore.isAllSelected">✓</text>
					</view>
					<text>全选</text>
				</view>
				<view class="total">
					<text>合计：</text>
					<text class="total-price">{{ formatPrice(cartStore.selectedTotal) }}</text>
				</view>
				<view class="checkout" @click="checkout">
					<text>结算 ({{ cartStore.selectedCount }})</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { useCartStore } from "@/stores/cart.js";
import { useOrderStore } from "@/stores/order.js";
import { formatPrice } from "@/utils/format.js";

const cartStore = useCartStore();
const orderStore = useOrderStore();

function goGoods() {
	uni.switchTab({ url: "/pages/goods/goods" });
}

function askRemove(it) {
	uni.showModal({
		title: "提示",
		content: "确定删除 " + it.name + " 吗？",
		success: (res) => {
			if (res.confirm) cartStore.removeFromCart(it.id);
		},
	});
}

function checkout() {
	if (cartStore.selectedCount === 0) {
		uni.showToast({ title: "请先选择商品", icon: "none" });
		return;
	}
	const order = cartStore.checkout();
	if (!order) return;
	orderStore.addOrder(order);
	uni.showModal({
		title: "下单成功（mock）",
		content: "订单号：" + order.orderNo + "\n金额：" + formatPrice(order.total) + "\n共 " + order.count + " 件",
		showCancel: false,
		success: () => {
			uni.switchTab({ url: "/pages/order/order" });
		},
	});
}
</script>

<style lang="scss" scoped>
.page { background: #f8f8f8; min-height: 100vh; padding: 20rpx 20rpx 160rpx; }
.empty { text-align: center; padding: 160rpx 0; }
.empty-text { color: #999; font-size: 30rpx; }
.go-btn { margin: 40rpx auto 0; width: 240rpx; background: #e76f51; color: #fff; padding: 20rpx 0; border-radius: 40rpx; font-size: 28rpx; }
.list { display: flex; flex-direction: column; gap: 20rpx; }
.item { display: flex; align-items: center; background: #fff; border-radius: 16rpx; padding: 20rpx; }
.check { width: 40rpx; height: 40rpx; border-radius: 50%; border: 2rpx solid #ccc; text-align: center; line-height: 40rpx; color: #fff; flex-shrink: 0; }
.check.on { background: #e76f51; border-color: #e76f51; }
.thumb { width: 140rpx; height: 140rpx; border-radius: 12rpx; margin-left: 16rpx; flex-shrink: 0; }
.info { flex: 1; margin-left: 20rpx; display: flex; flex-direction: column; }
.name { font-size: 30rpx; font-weight: bold; }
.price { font-size: 30rpx; color: #e76f51; font-weight: bold; margin: 10rpx 0; }
.stepper { display: flex; align-items: center; gap: 16rpx; }
.step { width: 48rpx; height: 48rpx; line-height: 48rpx; text-align: center; background: #f1f1f1; border-radius: 50%; }
.qty { min-width: 40rpx; text-align: center; }
.del { color: #999; font-size: 26rpx; margin-left: 16rpx; }
.footer { position: fixed; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 20rpx; padding: 20rpx 30rpx 40rpx; background: #fff; }
.select-all { display: flex; align-items: center; gap: 10rpx; font-size: 28rpx; }
.total { flex: 1; text-align: right; font-size: 28rpx; }
.total-price { color: #e76f51; font-weight: bold; font-size: 34rpx; }
.checkout { background: #e76f51; color: #fff; padding: 20rpx 36rpx; border-radius: 40rpx; font-size: 28rpx; }
</style>
