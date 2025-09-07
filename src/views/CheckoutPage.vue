<template>
  <div class="checkout-page">
    <b-container class="my-5">
      <h1 class="page-title mb-4">Checkout</h1>

      <div
        v-if="cartStore.items.length === 0"
        class="text-center empty-cart-section"
      >
        <p>Your cart is empty. You cannot proceed to checkout.</p>
        <b-button variant="dark" to="/">Start Shopping</b-button>
      </div>

      <b-row v-else>
        <b-col md="7">
          <div class="form-section">
            <h4 class="section-title">Shipping Information</h4>
            <b-form @submit.prevent="placeOrder">
              <b-row>
                <b-col sm="6">
                  <b-form-group label="First Name" label-for="first-name">
                    <b-form-input
                      id="first-name"
                      v-model="form.firstName"
                      required
                    ></b-form-input>
                  </b-form-group>
                </b-col>
                <b-col sm="6">
                  <b-form-group label="Last Name" label-for="last-name">
                    <b-form-input
                      id="last-name"
                      v-model="form.lastName"
                      required
                    ></b-form-input>
                  </b-form-group>
                </b-col>
              </b-row>

              <b-form-group label="Address" label-for="address">
                <b-form-input
                  id="address"
                  v-model="form.address"
                  required
                ></b-form-input>
              </b-form-group>

              <b-form-group label="City" label-for="city">
                <b-form-input
                  id="city"
                  v-model="form.city"
                  required
                ></b-form-input>
              </b-form-group>

              <b-row>
                <b-col sm="6">
                  <b-form-group label="Email" label-for="email">
                    <b-form-input
                      id="email"
                      type="email"
                      v-model="form.email"
                      required
                    ></b-form-input>
                  </b-form-group>
                </b-col>
                <b-col sm="6">
                  <b-form-group label="Phone Number" label-for="phone">
                    <b-form-input
                      id="phone"
                      type="tel"
                      v-model="form.phone"
                      required
                    ></b-form-input>
                  </b-form-group>
                </b-col>
              </b-row>

              <hr class="my-4" />

              <h4 class="section-title">Payment Information</h4>
              <p class="text-muted">
                For demonstration purposes, we are only accepting Cash on
                Delivery.
              </p>
              <b-form-radio
                v-model="form.paymentMethod"
                name="payment-method"
                value="cod"
                checked
              >
                Cash on Delivery
              </b-form-radio>

              <b-button
                type="submit"
                variant="dark"
                size="lg"
                class="w-100 mt-4"
                >Place Order</b-button
              >
            </b-form>
          </div>
        </b-col>

        <b-col md="5">
          <div class="order-summary-card">
            <h4 class="summary-title">Your Order</h4>
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="summary-item"
            >
              <img :src="item.loadedImages[0]" class="summary-item-image" />
              <div class="summary-item-details">
                <span>{{ item.name }} (x{{ item.quantity }})</span>
                <strong
                  >EGP {{ (item.price * item.quantity).toFixed(2) }}</strong
                >
              </div>
            </div>
            <hr />
            <div class="summary-row">
              <span>Subtotal</span>
              <span>EGP {{ cartStore.totalPrice }}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span class="text-success">FREE</span>
            </div>
            <hr />
            <div class="summary-row total">
              <span>Total</span>
              <strong>EGP {{ cartStore.totalPrice }}</strong>
            </div>
          </div>
        </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
export default {
  name: "CheckoutPage",
  setup() {
    const cartStore = useCartStore();
    return { cartStore };
  },
  data() {
    return {
      form: {
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        email: "",
        phone: "",
        paymentMethod: "cod",
      },
    };
  },
  methods: {
    placeOrder() {
      const authStore = useAuthStore();

      const orderData = {
        id: `ORD-${Date.now()}`,
        date: new Date().toLocaleDateString(),
        items: this.cartStore.items,
        total: this.cartStore.totalPrice,
        status: "Processing",
      };

      authStore.addOrder(orderData);

      const userEmail = authStore.user ? authStore.user.email : null;
      this.cartStore.clearCart(userEmail);

      this.$router.push({
        name: "OrderConfirmation",
        query: {
          orderId: orderData.id,
          total: orderData.total,
          customerName: authStore.userName,
        },
      });
    },
  },

  beforeRouteEnter(to, from, next) {
    const cartStore = useCartStore();
    if (cartStore.items.length === 0) {
      next({ name: "Home" });
    } else {
      next();
    }
  },
};
</script>

<style scoped>
.checkout-page {
  background-color: #f8f9fa;
  font-family: "Poppins", sans-serif;
}
.page-title {
  font-weight: 700;
}
.form-section {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
.section-title {
  margin-bottom: 1.5rem;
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
.summary-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}
.summary-item-image {
  width: 50px;
  height: 65px;
  object-fit: cover;
  border-radius: 4px;
}
.summary-item-details {
  flex-grow: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
}
.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}
.summary-row.total {
  font-size: 1.2rem;
  font-weight: bold;
}
.empty-cart-section {
  padding: 4rem 0;
}
</style>
