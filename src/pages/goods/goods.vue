<template>
	<view class="page">
		<view class="header">
			<text class="header-title">全部商品</text>
			<view class="cart-btn" @click="goCart">
				<text>购物车</text>
				<text v-if="cartStore.totalCount > 0" class="badge">{{ cartStore.totalCount }}</text>
			</view>
		</view>
		<view v-if="loading" class="loading"><text>加载中...</text></view>
		<view v-else-if="list.length === 0" class="empty"><text>暂无商品</text></view>
		<view v-else class="list">
			<view class="item" v-for="g in list" :key="g.id" @click="goDetail(g.id)">
				<image class="thumb" :src="g.image" mode="aspectFill"></image>
				<view class="info">
					<text class="name">{{ g.name }}</text>
					<text class="desc">{{ g.desc }}</text>
					<view class="row">
						<text class="price">{{ formatPrice(g.price) }}</text>
						<text class="old">{{ formatPrice(g.originalPrice) }}</text>
						<text class="sales">已售 {{ g.sales }}</text>
					</view>
				</view>
				<view class="add-btn" @click.stop="addToCart(g)"><text>加购</text></view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { getGoodsList } from "@/api/goods.js";
import { useCartStore } from "@/stores/cart.js";
import { formatPrice } from "@/utils/format.js";

const list = ref([]);
const loading = ref(true);
const cartStore = useCartStore();

async function load() {
	loading.value = true;
	try {
		const res = await getGoodsList();
		list.value = res.list || [];
	} catch (e) {
		uni.showToast({ title: "加载失败", icon: "none" });
	} finally {
		loading.value = false;
	}
}

function goDetail(id) {
	uni.navigateTo({ url: "/pages/goods/detail?id=" + id });
}

function addToCart(g) {
	cartStore.addToCart(g, 1);
	uni.showToast({ title: "已加入购物车", icon: "success" });
}

function goCart() {
	uni.switchTab({ url: "/pages/cart/cart" });
}

onLoad(() => {
	load();
});
</script>

<style lang="scss" scoped>
.page { padding: 20rpx; background: #f8f8f8; min-height: 100vh; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.header-title { font-size: 36rpx; font-weight: bold; }
.cart-btn { position: relative; font-size: 28rpx; color: #e76f51; padding: 10rpx 20rpx; background: #fff; border-radius: 30rpx; }
.badge { position: absolute; top: -10rpx; right: -10rpx; background: #e76f51; color: #fff; font-size: 22rpx; min-width: 36rpx; height: 36rpx; line-height: 36rpx; text-align: center; border-radius: 18rpx; padding: 0 6rpx; }
.loading, .empty { text-align: center; color: #999; padding: 100rpx 0; }
.list { display: flex; flex-direction: column; gap: 20rpx; }
.item { display: flex; background: #fff; border-radius: 16rpx; padding: 20rpx; align-items: center; }
.thumb { width: 160rpx; height: 160rpx; border-radius: 12rpx; flex-shrink: 0; }
.info { flex: 1; margin-left: 20rpx; display: flex; flex-direction: column; }
.name { font-size: 32rpx; font-weight: bold; }
.desc { font-size: 26rpx; color: #999; margin: 8rpx 0; }
.row { display: flex; align-items: baseline; gap: 12rpx; }
.price { font-size: 32rpx; color: #e76f51; font-weight: bold; }
.old { font-size: 24rpx; color: #bbb; text-decoration: line-through; }
.sales { font-size: 24rpx; color: #999; margin-left: auto; }
.add-btn { background: #e76f51; color: #fff; font-size: 26rpx; padding: 12rpx 24rpx; border-radius: 30rpx; flex-shrink: 0; }
</style>
