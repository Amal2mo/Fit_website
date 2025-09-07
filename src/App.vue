<template>
  <div class="" id="app">
    <AppNavbar />
    <SidebarMenu />
    <main class="main-content">
      <router-view />
    </main>
    <ShirtDesignerBootstrap />
    <AppFooter />
    <CartFlyout />
  </div>
</template>

<script>
import AppNavbar from "./components/AppNavbar.vue";
import AppFooter from "@/components/layouts/Footer.vue";
import CartFlyout from "@/components/CartFlyout.vue";
// import ShirtDesignerBootstrap from "./components/ShirtDesignerBootstrap.vue";
import { useCartStore } from "@/stores/cart";
import { onMounted } from "vue";
import SidebarMenu from "./components/SidebarMenu.vue";

export default {
  name: "App",
  components: {
    AppNavbar,
    AppFooter,
    CartFlyout,
    SidebarMenu,
    // ShirtDesignerBootstrap,
  },
  setup() {
    const cartStore = useCartStore();

    onMounted(() => {
      cartStore.loadUserCart();
    });

    return {};
  },
};
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap");

body {
  margin: 0;
  font-family: "Open Sans", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #333;
  line-height: 1.6;
}

#app {
  overflow-x: hidden;
}

.main-content {
  padding-top: 130px;
}

.btn-primary {
  background-color: #795548;
  border-color: #795548;
  color: white;
  padding: 12px 25px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1em;
  text-transform: uppercase;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.btn-primary:hover {
  background-color: #5d4037;
  border-color: #5d4037;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #333;
}

section {
  padding: 60px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}
</style>
