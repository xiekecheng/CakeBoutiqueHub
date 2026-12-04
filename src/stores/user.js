import { defineStore } from "pinia";

function read(key) {
  try {
    return uni.getStorageSync(key) || "";
  } catch (e) {
    return "";
  }
}

export const useUserStore = defineStore("user", {
  state: () => ({
    token: read("cake_token"),
    nickname: read("cake_nickname"),
  }),
  getters: {
    isLogin: (s) => !!s.token,
  },
  actions: {
    mockLogin(nickname = "蛋糕客") {
      this.token = "mock-token-" + Date.now();
      this.nickname = nickname;
      try {
        uni.setStorageSync("cake_token", this.token);
        uni.setStorageSync("cake_nickname", nickname);
      } catch (e) {}
    },
    logout() {
      this.token = "";
      this.nickname = "";
      try {
        uni.removeStorageSync("cake_token");
        uni.removeStorageSync("cake_nickname");
      } catch (e) {}
    },
  },
});
