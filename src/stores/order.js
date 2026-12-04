import { defineStore } from "pinia";

function loadFromStorage() {
  try {
    const raw = uni.getStorageSync("cake_orders");
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function saveToStorage(orders) {
  try {
    uni.setStorageSync("cake_orders", JSON.stringify(orders));
  } catch (e) {}
}

// 订单是 mock 的：结算时由购物车 checkout() 生成，存在本地，不走后端。
export const useOrderStore = defineStore("order", {
  state: () => ({
    orders: loadFromStorage(),
  }),
  getters: {
    count: (s) => s.orders.length,
  },
  actions: {
    persist() {
      saveToStorage(this.orders);
    },
    addOrder(order) {
      if (!order) return;
      this.orders.unshift({
        ...order,
        createdAt: new Date().toLocaleString(),
        status: "待取货",
      });
      this.persist();
    },
    clearOrders() {
      this.orders = [];
      this.persist();
    },
  },
});
