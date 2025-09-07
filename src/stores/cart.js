import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [],
    isCartVisible: false,
  }),
  getters: {
    totalItems: (state) =>
      state.items.reduce((total, item) => total + item.quantity, 0),
    totalPrice: (state) =>
      state.items
        .reduce((total, item) => total + item.price * item.quantity, 0)
        .toFixed(2),
  },
  actions: {
    toggleCart() {
      this.isCartVisible = !this.isCartVisible;
    },
    closeCart() {
      this.isCartVisible = false;
    },

    saveCart(userEmail) {
      if (userEmail) {
        const userCartKey = `cart_${userEmail}`;
        localStorage.setItem(userCartKey, JSON.stringify(this.items));
      }
    },

    loadUserCart(userEmail) {
      if (userEmail) {
        const userCartKey = `cart_${userEmail}`;
        const savedCart = localStorage.getItem(userCartKey);
        this.items = savedCart ? JSON.parse(savedCart) : [];
      } else {
        this.items = [];
      }
    },

    addProduct(product, userEmail) {
      if (!userEmail) {
        alert("Please log in to add items to your cart.");
        return;
      }
      const existingProduct = this.items.find((item) => item.id === product.id);
      if (existingProduct) {
        existingProduct.quantity++;
      } else {
        this.items.push({ ...product, quantity: 1 });
      }
      this.isCartVisible = true;
      this.saveCart(userEmail);
    },

    removeProduct(productId, userEmail) {
      this.items = this.items.filter((item) => item.id !== productId);
      this.saveCart(userEmail);
    },

    updateQuantity(productId, quantity, userEmail) {
      const product = this.items.find((item) => item.id === productId);
      if (product) {
        product.quantity = Math.max(1, quantity);
      }
      this.saveCart(userEmail);
    },

    clearCart(userEmail) {
      this.items = [];
      this.saveCart(userEmail);
    },
  },
});
