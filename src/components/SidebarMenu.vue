<template>
  <div>
    <div
      v-if="uiStore.isSidebarOpen"
      class="sidebar-overlay"
      @click="uiStore.closeSidebar"
    ></div>

    <aside class="sidebar-menu" :class="{ 'is-open': uiStore.isSidebarOpen }">
      <div class="sidebar-header">
        <img src="@/assets/logo.png" alt="Logo" class="sidebar-logo" />
        <button class="close-btn" @click="uiStore.closeSidebar">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div class="sidebar-content">
        <div class="search-section">
          <form @submit.prevent="handleSearch" class="search-form">
            <i class="bi bi-search search-icon"></i>
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Find a Tailor..."
              class="search-input"
            />
          </form>
        </div>

        <div class="user-section">
          <div v-if="authStore.isAuthenticated">
            <i class="bi bi-person-circle"></i>
            <span>Hello, {{ authStore.user.name || "Guest" }}</span>
            <router-link
              to="/profile"
              class="profile-link"
              @click="uiStore.closeSidebar"
              >View Profile</router-link
            >
          </div>
          <div v-else>
            <router-link
              to="/login"
              class="login-link"
              @click="uiStore.closeSidebar"
            >
              <i class="bi bi-box-arrow-in-right"></i> Login / Sign Up
            </router-link>
          </div>
        </div>

        <nav class="main-nav">
          <router-link to="/" @click="uiStore.closeSidebar"
            ><i class="bi bi-house-door"></i> Home</router-link
          >
          <router-link to="/products" @click="uiStore.closeSidebar"
            ><i class="bi bi-box-seam"></i> Products</router-link
          >
          <router-link to="/about" @click="uiStore.closeSidebar"
            ><i class="bi bi-info-circle"></i> About Us</router-link
          >
          <router-link to="/faq" @click="uiStore.closeSidebar"
            ><i class="bi bi-question-circle"></i> FAQ</router-link
          >
        </nav>

        <div class="cta-section">
          <router-link
            to="/shirt-designer"
            class="cta-link"
            @click="uiStore.closeSidebar"
          >
            ✨ Design Your Shirt Now
          </router-link>
        </div>

        <div class="sidebar-footer">
          <a href="#">Contact Us</a>
          <div class="social-icons">
            <a href="#"><i class="bi bi-instagram"></i></a>
            <a href="#"><i class="bi bi-facebook"></i></a>
            <a href="#"><i class="bi bi-twitter"></i></a>
          </div>
        </div>
      </div>
    </aside>
  </div>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useUiStore } from "@/stores/ui";
import { useAuthStore } from "@/stores/auth";

export default {
  name: "SidebarMenu",
  setup() {
    const uiStore = useUiStore();
    const authStore = useAuthStore();
    const router = useRouter();
    const searchQuery = ref("");

    const handleSearch = () => {
      if (searchQuery.value.trim() === "") return;

      router.push({ name: "TailorSearch", query: { q: searchQuery.value } });

      searchQuery.value = "";
      uiStore.closeSidebar();
    };

    return {
      uiStore,
      authStore,
      searchQuery,
      handleSearch,
    };
  },
};
</script>

<style scoped>
.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1999;
  transition: opacity 0.3s ease;
}

.sidebar-menu {
  position: fixed;
  top: 0;
  left: -300px;
  width: 300px;
  height: 100%;
  background-color: #3d2c21;
  color: #fdf5e6;
  box-shadow: 4px 0 15px rgba(0, 0, 0, 0.2);
  z-index: 2000;
  transition: left 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
}

.sidebar-menu.is-open {
  left: 0;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #512e1f;
}

.sidebar-logo {
  height: 40px;
  width: auto;
}

.close-btn {
  background: none;
  border: none;
  color: #fdf5e6;
  font-size: 1.5rem;
  cursor: pointer;
}

.sidebar-content {
  padding: 20px;
  overflow-y: auto;
}

.search-section {
  padding-bottom: 20px;
  margin-bottom: 20px;
  border-bottom: 1px solid #512e1f;
}

.search-form {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  padding: 10px 15px 10px 40px;
  border-radius: 20px;
  border: 1px solid #512e1f;
  background-color: #fdf5e6;
  color: #3d2c21;
  font-size: 1rem;
}
.search-input::placeholder {
  color: #8a6d5d;
}
.search-input:focus {
  outline: none;
  border-color: #e0c9a6;
}

.search-icon {
  position: absolute;
  left: 15px;
  color: #8a6d5d;
  font-size: 1.1rem;
}

.user-section,
.main-nav,
.cta-section {
  border-bottom: 1px solid #512e1f;
  padding-bottom: 20px;
  margin-bottom: 20px;
}

.user-section span {
  font-weight: bold;
  display: block;
  margin-bottom: 5px;
}
.profile-link,
.login-link {
  font-size: 0.9rem;
  color: #e0c9a6;
  text-decoration: none;
}
.login-link {
  font-size: 1.1rem;
  font-weight: bold;
}

.main-nav a {
  display: flex;
  align-items: center;
  gap: 15px;
  color: #fdf5e6;
  text-decoration: none;
  padding: 12px 0;
  font-size: 1.1rem;
  transition: background-color 0.2s;
}
.main-nav a:hover {
  color: #e0c9a6;
}
.main-nav i {
  font-size: 1.3rem;
}

.cta-link {
  display: block;
  background-color: #e0c9a6;
  color: #3d2c21;
  text-align: center;
  padding: 15px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.3s;
}
.cta-link:hover {
  background-color: #cdaa83;
}

.sidebar-footer {
  text-align: center;
  padding-top: 20px;
}
.sidebar-footer a {
  color: #e0c9a6;
  text-decoration: none;
}
.social-icons {
  margin-top: 15px;
  display: flex;
  justify-content: center;
  gap: 20px;
}
.social-icons a {
  font-size: 1.5rem;
}
</style>
