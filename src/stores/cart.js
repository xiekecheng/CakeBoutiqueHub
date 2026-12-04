import { defineStore } from "pinia";

function loadFromStorage() {
  try {
    const raw = uni.getStorageSync("cake_cart");
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function saveToStorage(items) {
  try {
    uni.setStorageSync("cake_cart", JSON.stringify(items));
  } catch (e) {}
}

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: loadFromStorage(),
  }),
  getters: {
    totalCount: (s) => s.items.reduce((sum, it) => sum + (it.qty || 0), 0),
    selectedCount: (s) =>
      s.items.filter((it) => it.selected).reduce((sum, it) => sum + (it.qty || 0), 0),
    selectedTotal: (s) => {
      const t = s.items
        .filter((it) => it.selected)
        .reduce((sum, it) => sum + it.price * it.qty, 0);
      return Math.round(t * 100) / 100;
    },
    isAllSelected: (s) => s.items.length > 0 && s.items.every((it) => it.selected),
    getQtyById: (s) => (id) => {
      const it = s.items.find((x) => String(x.id) === String(id));
      return it ? it.qty : 0;
    },
  },
  actions: {
    persist() {
      saveToStorage(this.items);
    },
    addToCart(goods, qty = 1) {
      if (!goods) return;
      const ex = this.items.find((x) => String(x.id) === String(goods.id));
      if (ex) {
        ex.qty = Math.min(99, ex.qty + qty);
        ex.selected = true;
      } else {
        this.items.push({
          id: goods.id,
          name: goods.name,
          price: goods.price,
          image: goods.image,
          qty: Math.max(1, Math.min(99, qty)),
          selected: true,
        });
      }
      this.persist();
    },
    removeFromCart(id) {
      this.items = this.items.filter((x) => String(x.id) !== String(id));
      this.persist();
    },
    updateQty(id, qty) {
      const it = this.items.find((x) => String(x.id) === String(id));
      if (!it) return;
      it.qty = Math.max(1, Math.min(99, Number(qty) || 1));
      this.persist();
    },
    toggleSelect(id) {
      const it = this.items.find((x) => String(x.id) === String(id));
      if (!it) return;
      it.selected = !it.selected;
      this.persist();
    },
    toggleSelectAll() {
      const all = this.isAllSelected;
      this.items.forEach((it) => {
        it.selected = !all;
      });
      this.persist();
    },
    clearSelected() {
      this.items = this.items.filter((it) => !it.selected);
      this.persist();
    },
    clearCart() {
      this.items = [];
      this.persist();
    },
    checkout() {
      const selected = this.items.filter((it) => it.selected);
      if (!selected.length) return null;
      const total =
        Math.round(selected.reduce((s, it) => s + it.price * it.qty, 0) * 100) / 100;
      const order = {
        orderNo: "CB" + Date.now(),
        total,
        count: selected.reduce((s, it) => s + it.qty, 0),
        items: selected.map((it) => ({ ...it })),
      };
      // 只清除已选中的，保留未选中的
      this.items = this.items.filter((it) => !it.selected);
      this.persist();
      return order;
    },
  },
});
