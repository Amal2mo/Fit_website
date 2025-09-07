<template>
  <div>
    <div
      class="cart-overlay"
      :class="{ 'is-visible': cartStore.isCartVisible }"
      @click="cartStore.closeCart()"
    ></div>

    <div class="cart-flyout" :class="{ 'is-visible': cartStore.isCartVisible }">
      <div class="cart-header">
        <h3>Shopping Cart</h3>
        <button class="close-btn" @click="cartStore.closeCart()">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div v-if="cartStore.items.length === 0" class="empty-cart-message">
        <p>Your cart is currently empty.</p>
      </div>

      <div v-else class="cart-body">
        <!-- Cart Items -->
        <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
          <img
            :src="item.loadedImages[0]"
            :alt="item.name"
            class="item-image"
          />
          <div class="item-details">
            <p class="item-name">{{ item.name }}</p>
            <p class="item-price">
              {{ item.quantity }} x ${{ item.price.toFixed(2) }}
            </p>
          </div>
          <button class="remove-item" @click="cartStore.removeProduct(item.id)">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>

      <div class="cart-footer" v-if="cartStore.items.length > 0">
        <div class="subtotal">
          <span>Subtotal</span>
          <strong>${{ cartStore.totalPrice }}</strong>
        </div>
        <router-link
          to="/cart"
          @click="cartStore.closeCart()"
          class="btn-view-cart"
        >
          View Cart
        </router-link>

        <router-link
          to="/checkout"
          @click="cartStore.closeCart()"
          class="btn-checkout"
        >
          Proceed to Checkout
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { useCartStore } from "@/stores/cart";

export default {
  name: "CartFlyout",
  setup() {
    const cartStore = useCartStore();
    return { cartStore };
  },
};
</script>

<style scoped>
.cart-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}
.cart-overlay.is-visible {
  opacity: 1;
  visibility: visible;
}

.cart-flyout {
  position: fixed;
  top: 0;
  right: -400px;
  width: 380px;
  height: 100%;
  background-color: white;
  box-shadow: -4px 0 15px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  transition: right 0.4s ease-in-out;
  display: flex;
  flex-direction: column;
}
.cart-flyout.is-visible {
  right: 0;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
}
.cart-header h3 {
  margin: 0;
  font-size: 1.2rem;
}
.close-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
}

.cart-body {
  padding: 20px;
  overflow-y: auto;
  flex-grow: 1;
}
.cart-item {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}
.item-image {
  width: 70px;
  height: 90px;
  object-fit: cover;
  margin-right: 15px;
}
.item-details {
  flex-grow: 1;
}
.item-name {
  font-weight: 500;
  margin: 0 0 5px;
}
.item-price {
  color: #666;
  margin: 0;
}
.remove-item {
  background: none;
  border: none;
  color: #888;
  cursor: pointer;
}
.remove-item:hover {
  color: #d9534f;
}

.empty-cart-message {
  text-align: center;
  padding: 40px 20px;
  color: #777;
}

.cart-footer {
  padding: 20px;
  border-top: 1px solid #eee;
  background-color: #f8f9fa;
}
.subtotal {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 1.1rem;
}
.btn-view-cart,
.btn-checkout {
  display: block;
  width: 100%;
  padding: 12px;
  border-radius: 5px;
  text-align: center;
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;
}
.btn-view-cart {
  background-color: white;
  color: black;
  border: 1px solid black;
  margin-bottom: 10px;
}
.btn-checkout {
  background-color: #512e1f;
  color: white;
  border: none;
}
</style>
