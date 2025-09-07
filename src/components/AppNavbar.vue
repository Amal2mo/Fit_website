<template>
  <header class="app-header">
    <div class="top-bar text-center">
      <b-container fluid>
        <b-row class="align-items-center justify-content-center">
          <b-col md="auto" class="py-2">
            <span class="top-bar-item"
              ><i class="bi bi-check-lg"></i> MADE-TO-MEASURE</span
            >
          </b-col>
          <b-col md="auto" class="py-2 d-none d-md-block">
            <span class="top-bar-item"
              ><i class="bi bi-check-lg"></i> 300,000+ CUSTOMERS</span
            >
          </b-col>
          <b-col md="auto" class="py-2 d-none d-lg-block">
            <span class="top-bar-item"
              ><i class="bi bi-check-lg"></i> FREE REMAKE GUARANTEE</span
            >
          </b-col>
          <b-col md="auto" class="py-2 d-none d-lg-block">
            <span class="top-bar-item"
              ><i class="bi bi-check-lg"></i> FREE SHIPPING</span
            >
          </b-col>
        </b-row>
      </b-container>
    </div>

    <div class="main-navbar">
      <div class="nav-section left-section">
        <button class="menu-btn" @click="uiStore.toggleSidebar()">
          <i class="bi bi-list"></i>
        </button>
        <router-link to="/" class="logo-link">
          <img
            src="@/assets/logo.png"
            alt="Fit Tailoring House Logo"
            class="logo-img"
          />
        </router-link>
      </div>

      <nav class="nav-section links-section">
        <router-link to="/" class="nav-link" active-class="active" exact
          >Home</router-link
        >
        <router-link to="/products" class="nav-link" active-class="active"
          >Products</router-link
        >
        <router-link to="/about" class="nav-link" active-class="active"
          >About Us</router-link
        >
        <router-link to="/faq" class="nav-link" active-class="active"
          >FAQ</router-link
        >
      </nav>

      <div class="nav-section icons-section">
        <router-link
          v-if="authStore.isAuthenticated"
          to="/profile"
          class="nav-icon"
        >
          <i class="bi bi-person-check"></i>
        </router-link>
        <router-link v-else to="/login" class="nav-icon">
          <i class="bi bi-person"></i>
        </router-link>

        <a
          href="#"
          class="nav-icon cart-icon"
          @click.prevent="cartStore.toggleCart()"
        >
          <i class="bi bi-cart"></i>
          <span v-if="cartStore.totalItems > 0" class="cart-badge">{{
            cartStore.totalItems
          }}</span>
        </a>
      </div>
    </div>

    <div class="promo-bar text-center">
      <span>2-3 ITEMS: -10%, 4+ ITEMS: -20% USE CODE: MULTIBUY</span>
    </div>
  </header>
</template>

<script>
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
import { useUiStore } from "@/stores/ui";

export default {
  name: "AppNavbar",
  setup() {
    const cartStore = useCartStore();
    const authStore = useAuthStore();
    const uiStore = useUiStore();

    return { cartStore, authStore, uiStore };
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&display=swap");
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css");

.app-header {
  font-family: "Montserrat", sans-serif;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 100%;
  background-color: #fdf5f5;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
}
.top-bar {
  background-color: #512e1f;
  color: white;
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0;
  height: 30px;
  display: flex;
  align-items: center;
}
.top-bar-item {
  margin: 0 10px;
}
.top-bar .bi {
  margin-right: 5px;
}

.main-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 25px;
  width: 100%;
  box-sizing: border-box;
  height: 70px;
  position: relative;
}

.nav-section {
  display: flex;
  align-items: center;
}

.left-section {
  gap: 35px;
}

.menu-btn {
  background: none;
  border: none;
  font-size: 2.2rem;
  color: #000;
  cursor: pointer;
  padding: 0;
}

.logo-img {
  height: 60px;
  width: auto;
  object-fit: contain;
  display: block;
}

.links-section {
  justify-content: center;
  gap: 45px;
}
.nav-link {
  color: #333;
  text-decoration: none;
  font-weight: 500;
  font-size: 1.1rem;
  padding: 5px 0;
  position: relative;
  transition: color 0.3s;
}
.nav-link::after {
  content: "";
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  background-color: #512e1f;
  transition: width 0.3s ease-in-out;
}
.nav-link.active,
.nav-link:hover {
  color: #000000;
}
.nav-link.active::after,
.nav-link:hover::after {
  width: 100%;
}

.icons-section {
  justify-content: flex-end;
  gap: 25px;
}
.nav-icon i {
  font-size: 1.5rem;
  color: #333;
}

.cart-icon {
  position: relative;
  cursor: pointer;
}
.cart-badge {
  position: absolute;
  top: -5px;
  right: -10px;
  background-color: #d9534f;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 0.7rem;
  font-weight: bold;
}
.promo-bar {
  background-color: #512e1f;
  color: white;
  font-size: 0.9rem;
  font-weight: 500;
  padding: 5px 0;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 992px) {
  .main-navbar {
    padding: 5px 15px;
  }
  .links-section {
    display: none;
  }
  .left-section {
    flex: 1;
    justify-content: flex-start;
  }
  .logo-link {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
  }
  .icons-section {
    flex: 1;
    justify-content: flex-end;
  }
}
</style>
