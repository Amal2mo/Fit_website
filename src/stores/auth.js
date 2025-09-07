import { defineStore } from "pinia";
import { useCartStore } from "./cart";

export const useAuthStore = defineStore("auth", {
  state: () => {
    const user = JSON.parse(localStorage.getItem("user"));

    let orders = [];
    if (user && user.email) {
      const userOrdersKey = `orders_${user.email}`;
      const savedOrders = localStorage.getItem(userOrdersKey);
      orders = savedOrders ? JSON.parse(savedOrders) : [];
    }

    return {
      user,
      orders,
    };
  },
  getters: {
    isAuthenticated: (state) => !!state.user,
    userName: (state) => (state.user ? state.user.name : "Guest"),
  },
  actions: {
    addOrder(orderData) {
      if (this.user && this.user.email) {
        this.orders.unshift(orderData);
        const userOrdersKey = `orders_${this.user.email}`;
        localStorage.setItem(userOrdersKey, JSON.stringify(this.orders));
      }
    },

    login(userData) {
      const cartStore = useCartStore();
      this.user = { name: userData.name, email: userData.email };
      localStorage.setItem("user", JSON.stringify(this.user));
      cartStore.loadUserCart(this.user.email);
      const userOrdersKey = `orders_${this.user.email}`;
      const savedOrders = localStorage.getItem(userOrdersKey);
      this.orders = savedOrders ? JSON.parse(savedOrders) : [];
    },

    logout() {
      const cartStore = useCartStore();
      this.user = null;
      localStorage.removeItem("user");
      cartStore.items = [];
      this.orders = [];
    },

    updateUser(newUserData) {
      if (this.user) {
        this.user.name = newUserData.name;
        this.user.email = newUserData.email;
        localStorage.setItem("user", JSON.stringify(this.user));
      }
    },
  },
});
