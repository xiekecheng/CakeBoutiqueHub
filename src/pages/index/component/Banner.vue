<template>
	<view>
		<swiper
			class="swiper"
			circular
			:indicator-dots="indicatorDots"
			:autoplay="autoplay"
			:interval="interval"
			:duration="duration"
		>
			<swiper-item v-for="b in banners" :key="b.id">
				<image class="swiper-img" :src="b.image" mode="aspectFill"></image>
			</swiper-item>
		</swiper>
	</view>
</template>

<script setup>
import { MOCK_BANNERS } from "@/mock/goods.js";

const props = defineProps({
	banners: {
		type: Array,
		default: () => MOCK_BANNERS,
	},
});

const indicatorDots = true;
const autoplay = true;
const interval = 2000;
const duration = 500;
</script>

<style scoped>
.swiper {
	height: 300rpx;
}
.swiper-img {
	width: 100%;
	height: 300rpx;
	display: block;
}
</style>
