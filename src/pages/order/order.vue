<template>
	<view class="page">
		<view v-if="orderStore.orders.length === 0" class="empty">
			<text class="empty-text">还没有订单</text>
			<view class="go-btn" @click="goGoods"><text>去逛逛</text></view>
		</view>
		<view v-else class="list">
			<view class="card" v-for="o in orderStore.orders" :key="o.orderNo">
				<view class="head">
					<text class="no">订单 {{ o.orderNo }}</text>
					<text class="status">{{ o.status }}</text>
				</view>
				<text class="time">{{ o.createdAt }}</text>
				<view class="item" v-for="it in o.items" :key="it.id">
					<image class="thumb" :src="it.image" mode="aspectFill"></image>
					<text class="name">{{ it.name }} × {{ it.qty }}</text>
					<text class="price">{{ formatPrice(it.price * it.qty) }}</text>
				</view>
				<view class="foot">
					<text>共 {{ o.count }} 件</text>
					<text class="total">实付 {{ formatPrice(o.total) }}</text>
				</view>
			</view>
			<view class="clear" @click="askClear"><text>清空订单记录</text></view>
		</view>
	</view>
</template>

<script setup>
import { useOrderStore } from "@/stores/order.js";
import { formatPrice } from "@/utils/format.js";

const orderStore = useOrderStore();

function goGoods() {
	uni.switchTab({ url: "/pages/goods/goods" });
}

function askClear() {
	uni.showModal({
		title: "提示",
		content: "确定清空全部订单记录吗？（仅清本地 mock 记录）",
		success: (res) => {
			if (res.confirm) orderStore.clearOrders();
		},
	});
}
</script>

<style lang="scss" scoped>
.page { background: #f8f8f8; min-height: 100vh; padding: 20rpx; }
.empty { text-align: center; padding: 160rpx 0; }
.empty-text { color: #999; font-size: 30rpx; }
.go-btn { margin: 40rpx auto 0; width: 240rpx; background: #e76f51; color: #fff; padding: 20rpx 0; border-radius: 40rpx; font-size: 28rpx; text-align: center; }
.list { display: flex; flex-direction: column; gap: 20rpx; }
.card { background: #fff; border-radius: 16rpx; padding: 24rpx; }
.head { display: flex; justify-content: space-between; }
.no { font-size: 28rpx; font-weight: bold; }
.status { font-size: 26rpx; color: #e76f51; }
.time { font-size: 24rpx; color: #999; display: block; margin: 8rpx 0 16rpx; }
.item { display: flex; align-items: center; gap: 16rpx; padding: 12rpx 0; }
.thumb { width: 100rpx; height: 100rpx; border-radius: 10rpx; }
.name { flex: 1; font-size: 28rpx; }
.price { font-size: 28rpx; font-weight: bold; }
.foot { display: flex; justify-content: space-between; margin-top: 16rpx; padding-top: 16rpx; border-top: 1rpx solid #eee; font-size: 28rpx; }
.total { color: #e76f51; font-weight: bold; }
.clear { text-align: center; color: #999; font-size: 26rpx; padding: 30rpx 0; }
</style>
