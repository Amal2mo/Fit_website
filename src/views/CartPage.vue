<template>
  <div class="cart-page">
    <b-container class="my-5">
      <h1 class="page-title mb-4">Your Shopping Cart</h1>

      <div
        v-if="!cartStore.items || cartStore.items.length === 0"
        class="empty-cart-section text-center"
      >
        <i class="bi bi-cart-x empty-cart-icon"></i>
        <p class="mt-3">Your cart is currently empty.</p>
        <b-button variant="dark" to="/" class="mt-2"
          >Continue Shopping</b-button
        >
      </div>

      <b-row v-else>
        <b-col lg="8">
          <div class="items-list">
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="cart-item-card"
            >
              <img
                :src="item.loadedImages[0]"
                :alt="item.name"
                class="item-image"
              />
              <div class="item-info">
                <h5 class="item-name">{{ item.name }}</h5>
                <p class="item-meta">Size: {{ item.selectedSize || "N/A" }}</p>
                <p class="item-price">EGP {{ item.price.toFixed(2) }}</p>
              </div>
              <div class="item-controls">
                <b-form-spinbutton
                  v-model="item.quantity"
                  @change="cartStore.updateQuantity(item.id, item.quantity)"
                  min="1"
                  max="10"
                  class="quantity-spinner"
                ></b-form-spinbutton>
                <b-button
                  variant="outline-danger"
                  size="sm"
                  @click="cartStore.removeProduct(item.id)"
                  class="remove-btn"
                >
                  <i class="bi bi-trash"></i>
                </b-button>
              </div>
            </div>
          </div>
        </b-col>

        <b-col lg="4">
          <div class="order-summary-card">
            <h4 class="summary-title">Order Summary</h4>
            <div class="summary-row">
              <span>Subtotal ({{ cartStore.totalItems }} items)</span>
              <span>EGP {{ cartStore.totalPrice }}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span class="text-success">FREE</span>
            </div>
            <hr />
            <div class="summary-row total">
              <span>Total</span>
              <span>EGP {{ cartStore.totalPrice }}</span>
            </div>

            <b-button
              variant="dark"
              size="lg"
              block
              to="/checkout"
              class="checkout-btn"
              >Proceed to Checkout</b-button
            >
          </div>
        </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";
export default {
  setup() {
    const cartStore = useCartStore();
    const authStore = useAuthStore();

    const updateItemQuantity = (item) => {
      cartStore.updateQuantity(
        item.id,
        item.quantity,
        authStore.user ? authStore.user.email : null
      );
    };

    const removeItem = (itemId) => {
      cartStore.removeProduct(
        itemId,
        authStore.user ? authStore.user.email : null
      );
    };

    return { cartStore, updateItemQuantity, removeItem };
  },
};
</script>

<style scoped>
.cart-page {
  background-color: #f8f9fa;
  min-height: 80vh;
  font-family: "Poppins", sans-serif;
}
.page-title {
  font-weight: 700;
}
.empty-cart-section {
  padding: 4rem 0;
}
.empty-cart-icon {
  font-size: 5rem;
  color: #ccc;
}
.items-list {
  background-color: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
.cart-item-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid #eee;
}
.cart-item-card:last-child {
  border-bottom: none;
}
.item-image {
  width: 100px;
  height: 125px;
  object-fit: cover;
  border-radius: 4px;
}
.item-info {
  flex-grow: 1;
}
.item-name {
  font-weight: 600;
  margin-bottom: 0.25rem;
}
.item-meta {
  font-size: 0.9rem;
  color: #6c757d;
  margin-bottom: 0.5rem;
}
.item-price {
  font-weight: 500;
}
.item-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}
.quantity-spinner {
  width: 100px;
}
.remove-btn {
  border-radius: 50px;
}
.order-summary-card {
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 20px;
}
.summary-title {
  margin-bottom: 1.5rem;
}
.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}
.summary-row.total {
  font-size: 1.2rem;
  font-weight: bold;
}
.checkout-btn {
  width: 100%;
  margin-top: 1rem;
}
</style>
