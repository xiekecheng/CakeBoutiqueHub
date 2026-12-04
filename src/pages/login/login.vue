<template>
  <view class="login">
    <text class="title">登录</text>
    <text class="tip">mock 登录：填个昵称即可，不走真实后端，密码不发送、不保存。</text>
    <input class="input" v-model="nickname" placeholder="昵称，例如：蛋糕客" />
    <input class="input" v-model="password" password placeholder="密码（mock，不校验）" />
    <view class="btn" @click="doLogin"><text>登录</text></view>
    <view class="back" @click="goBack"><text>先逛逛，稍后再说</text></view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { useUserStore } from "@/stores/user.js";

const nickname = ref("");
const password = ref("");
const userStore = useUserStore();

function doLogin() {
  const name = nickname.value.trim();
  if (!name) {
    uni.showToast({ title: "请先填昵称", icon: "none" });
    return;
  }
  userStore.mockLogin(name);
  uni.showToast({ title: "登录成功", icon: "success" });
  setTimeout(() => {
    uni.switchTab({ url: "/pages/my/my" });
  }, 500);
}

function goBack() {
  uni.switchTab({ url: "/pages/index/index" });
}
</script>

<style scoped>
.login { padding: 80rpx 40rpx; display: flex; flex-direction: column; }
.title { font-size: 44rpx; font-weight: bold; }
.tip { font-size: 26rpx; color: #999; margin: 16rpx 0 40rpx; line-height: 1.6; }
.input { border: 1rpx solid #ddd; border-radius: 12rpx; padding: 24rpx; margin-bottom: 24rpx; font-size: 30rpx; }
.btn { background: #e76f51; color: #fff; text-align: center; padding: 24rpx 0; border-radius: 40rpx; font-size: 30rpx; margin-top: 16rpx; }
.back { text-align: center; color: #999; font-size: 28rpx; margin-top: 30rpx; }
</style>
