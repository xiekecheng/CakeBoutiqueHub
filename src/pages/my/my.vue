<template>
	<view class="page">
		<view class="profile">
			<image class="avatar" src="/static/logo.png" mode="aspectFill"></image>
			<text class="name">{{ userStore.isLogin ? userStore.nickname : "未登录" }}</text>
			<text class="tip">{{ userStore.isLogin ? "蛋糕客，欢迎回来" : "登录后可查看订单" }}</text>
		</view>
		<view class="menu">
			<view class="row" @click="goOrder">
				<text>我的订单</text>
				<text class="count" v-if="orderStore.count > 0">{{ orderStore.count }} 单</text>
				<text class="arrow">›</text>
			</view>
			<view class="row" @click="goCart">
				<text>购物车</text>
				<text class="count" v-if="cartStore.totalCount > 0">{{ cartStore.totalCount }} 件</text>
				<text class="arrow">›</text>
			</view>
			<view class="row" @click="goGoods">
				<text>全部商品</text>
				<text class="arrow">›</text>
			</view>
		</view>
		<view v-if="!userStore.isLogin" class="btn primary" @click="goLogin"><text>去登录</text></view>
		<view v-else class="btn ghost" @click="logout"><text>退出登录</text></view>
	</view>
</template>

<script setup>
import { useUserStore } from "@/stores/user.js";
import { useCartStore } from "@/stores/cart.js";
import { useOrderStore } from "@/stores/order.js";

const userStore = useUserStore();
const cartStore = useCartStore();
const orderStore = useOrderStore();

function goOrder() {
	uni.switchTab({ url: "/pages/order/order" });
}

function goCart() {
	uni.switchTab({ url: "/pages/cart/cart" });
}

function goGoods() {
	uni.switchTab({ url: "/pages/goods/goods" });
}

function goLogin() {
	uni.navigateTo({ url: "/pages/login/login" });
}

function logout() {
	uni.showModal({
		title: "提示",
		content: "确定退出登录吗？",
		success: (res) => {
			if (res.confirm) {
				userStore.logout();
				uni.showToast({ title: "已退出", icon: "success" });
			}
		},
	});
}
</script>

<style lang="scss" scoped>
.page { background: #f8f8f8; min-height: 100vh; padding: 30rpx; }
.profile { background: #fff; border-radius: 16rpx; padding: 40rpx 0; display: flex; flex-direction: column; align-items: center; }
.avatar { width: 140rpx; height: 140rpx; border-radius: 50%; }
.name { font-size: 34rpx; font-weight: bold; margin-top: 20rpx; }
.tip { font-size: 26rpx; color: #999; margin-top: 8rpx; }
.menu { background: #fff; border-radius: 16rpx; margin-top: 20rpx; }
.row { display: flex; align-items: center; padding: 28rpx; border-bottom: 1rpx solid #f1f1f1; font-size: 30rpx; }
.row:last-child { border-bottom: none; }
.count { margin-left: auto; font-size: 26rpx; color: #e76f51; }
.arrow { margin-left: auto; color: #bbb; font-size: 36rpx; }
.row .count + .arrow { margin-left: 12rpx; }
.btn { text-align: center; padding: 24rpx 0; border-radius: 40rpx; font-size: 30rpx; margin-top: 30rpx; }
.btn.primary { background: #e76f51; color: #fff; }
.btn.ghost { background: #fff; color: #666; }
</style>
