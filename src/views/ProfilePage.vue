<template>
  <div class="profile-page-wrapper">
    <b-container class="my-5">
      <b-row v-if="authStore.isAuthenticated && authStore.user">
        <b-col md="3">
          <div class="profile-sidebar">
            <div class="user-info text-center mb-4">
              <div class="user-avatar">
                {{ authStore.userName ? authStore.userName.charAt(0) : "?" }}
              </div>
              <h5 class="mt-2 mb-0">{{ authStore.userName }}</h5>
              <small class="text-muted">{{ authStore.user.email }}</small>
            </div>
            <b-nav vertical class="profile-nav">
              <b-nav-item
                :active="activeTab === 'profile'"
                @click="activeTab = 'profile'"
              >
                <i class="bi bi-person-circle"></i> My Profile
              </b-nav-item>
              <b-nav-item
                :active="activeTab === 'orders'"
                @click="activeTab = 'orders'"
              >
                <i class="bi bi-box-seam"></i> My Orders
              </b-nav-item>
              <b-nav-item
                :active="activeTab === 'address'"
                @click="activeTab = 'address'"
              >
                <i class="bi bi-geo-alt"></i> Address Book
              </b-nav-item>
              <b-nav-item @click="handleLogout">
                <i class="bi bi-box-arrow-right"></i> Logout
              </b-nav-item>
            </b-nav>
          </div>
        </b-col>

        <b-col md="9">
          <div class="profile-content">
            <div v-if="activeTab === 'profile'">
              <h3 class="content-title">Edit Profile</h3>
              <p class="text-muted">Manage your personal information.</p>
              <hr />
              <b-form @submit.prevent="saveProfile">
                <b-form-group label="Full Name" label-for="name">
                  <b-form-input
                    id="name"
                    v-model="profileForm.name"
                  ></b-form-input>
                </b-form-group>
                <b-form-group label="Email Address" label-for="email">
                  <b-form-input
                    id="email"
                    v-model="profileForm.email"
                    type="email"
                  ></b-form-input>
                </b-form-group>
                <b-button type="submit" variant="dark" class="mt-3"
                  >Save Changes</b-button
                >
              </b-form>
            </div>
            <div v-if="activeTab === 'orders'">
              <h3 class="content-title">My Orders</h3>
              <p class="text-muted">View your order history.</p>
              <hr />

              <div
                v-if="!authStore.orders || authStore.orders.length === 0"
                class="text-center empty-section"
              >
                <i class="bi bi-receipt-cutoff empty-icon"></i>
                <p class="mt-2">You have no past orders.</p>
              </div>

              <div v-else class="orders-list">
                <div
                  v-for="order in authStore.orders"
                  :key="order.id"
                  class="order-card"
                >
                  <div class="order-header">
                    <div><strong>Order ID:</strong> {{ order.id }}</div>
                    <div><strong>Date:</strong> {{ order.date }}</div>
                    <div><strong>Total:</strong> EGP {{ order.total }}</div>
                    <div
                      class="order-status"
                      :class="order.status.toLowerCase()"
                    >
                      {{ order.status }}
                    </div>
                  </div>
                  <div class="order-body">
                    <div
                      v-for="item in order.items"
                      :key="item.id"
                      class="order-item"
                    >
                      <img
                        :src="item.loadedImages[0]"
                        class="order-item-image"
                      />
                      <span>{{ item.name }} (x{{ item.quantity }})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="activeTab === 'address'">
              <h3 class="content-title">Address Book</h3>
              <p class="text-muted">Manage your shipping addresses.</p>
              <hr />
              <div class="text-center empty-section">
                <i class="bi bi-house-door empty-icon"></i>
                <p class="mt-2">You have no saved addresses.</p>
                <b-button variant="outline-dark" size="sm"
                  >Add New Address</b-button
                >
              </div>
            </div>
          </div>
        </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";
import { ref, reactive, onMounted } from "vue";

export default {
  name: "ProfilePage",
  setup() {
    const authStore = useAuthStore();
    const router = useRouter();
    const activeTab = ref("profile");

    const profileForm = reactive({
      name: "",
      email: "",
    });

    onMounted(() => {
      if (authStore.user) {
        profileForm.name = authStore.user.name;
        profileForm.email = authStore.user.email;
      }
    });

    const handleLogout = () => {
      authStore.logout();
      router.push("/");
    };

    const saveProfile = () => {
      authStore.updateUser(profileForm);
      alert("Profile updated successfully!");
    };

    return {
      authStore,
      handleLogout,
      activeTab,
      profileForm,
      saveProfile,
    };
  },
};
</script>

<style scoped>
.profile-page-wrapper {
  background-color: #f8f9fa;
  min-height: 80vh;
  font-family: "Poppins", sans-serif;
}

.profile-sidebar {
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  height: 100%;
}

.user-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #512e1f;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  font-weight: 500;
  margin: 0 auto;
}

.profile-nav .nav-link {
  color: #343a40;
  padding: 0.75rem 1rem;
  border-radius: 5px;
  margin-bottom: 5px;
  transition: background-color 0.2s, color 0.2s;
}

.profile-nav .nav-link i {
  margin-right: 10px;
  width: 20px;
}

.profile-nav .nav-link:hover {
  background-color: #f1f1f1;
}

.profile-nav .nav-link.active {
  background-color: #512e1f;
  color: white;
  font-weight: 500;
}

.profile-content {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.content-title {
  font-weight: 600;
}

.empty-section {
  padding: 3rem 0;
  color: #6c757d;
}

.empty-icon {
  font-size: 3rem;
  color: #ccc;
}
.order-card {
  border: 1px solid #e9ecef;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  overflow: hidden;
}
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f8f9fa;
  padding: 0.75rem 1.25rem;
  font-size: 0.9rem;
  flex-wrap: wrap;
  gap: 1rem;
}
.order-status {
  padding: 0.25rem 0.75rem;
  border-radius: 50px;
  font-weight: 500;
  color: white;
}
.order-status.processing {
  background-color: #ffc107;
  color: #333;
}
.order-status.shipped {
  background-color: #17a2b8;
}
.order-status.delivered {
  background-color: #28a745;
}
.order-body {
  padding: 1.25rem;
}
.order-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
}
.order-item-image {
  width: 40px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
}
</style>
