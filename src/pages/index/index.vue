<template>
  <view class="content">
    <image class="logo" src="/static/logo.png"></image>
    <view class="text-area">
      <text class="title">{{ title }}</text>
    </view>
    <Banner :banners="banners"></Banner>
    <view class="section">
      <text class="section-title">推荐商品</text>
      <view class="grid">
        <view class="card" v-for="g in recommend" :key="g.id" @click="goDetail(g.id)">
          <image class="card-img" :src="g.image" mode="aspectFill"></image>
          <text class="card-name">{{ g.name }}</text>
          <view class="card-row">
            <text class="card-price">{{ formatPrice(g.price) }}</text>
            <text class="card-add" @click.stop="addToCart(g)">加购</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import Banner from "./component/Banner.vue";
import { getRecommendGoods } from "@/api/goods.js";
import { MOCK_BANNERS } from "@/mock/goods.js";
import { useCartStore } from "@/stores/cart.js";
import { formatPrice } from "@/utils/format.js";

const title = ref("Cake Boutique");
const banners = ref(MOCK_BANNERS);
const recommend = ref([]);
const cartStore = useCartStore();

function goDetail(id) {
  uni.navigateTo({ url: "/pages/goods/detail?id=" + id });
}

function addToCart(g) {
  cartStore.addToCart(g, 1);
  uni.showToast({ title: "已加入购物车", icon: "success" });
}

onLoad(async () => {
  try {
    const res = await getRecommendGoods();
    recommend.value = res.list || [];
  } catch (e) {}
});
</script>

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}

.section {
  width: 100%;
  padding: 30rpx;
  box-sizing: border-box;
}

.section-title {
  font-size: 34rpx;
  font-weight: bold;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  margin-top: 20rpx;
}

.card {
  width: calc(50% - 10rpx);
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  padding-bottom: 20rpx;
}

.card-img {
  width: 100%;
  height: 260rpx;
}

.card-name {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  padding: 16rpx 16rpx 0;
}

.card-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12rpx 16rpx 0;
}

.card-price {
  color: #e76f51;
  font-weight: bold;
}

.card-add {
  background: #e76f51;
  color: #fff;
  font-size: 24rpx;
  padding: 8rpx 20rpx;
  border-radius: 30rpx;
}
</style>
