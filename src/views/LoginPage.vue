<template>
  <div class="login-page">
    <b-container>
      <div class="login-box">
        <h2 class="text-center mb-4">Login or Register</h2>
        <b-form @submit.prevent="handleLogin">
          <b-form-group label="Your Name" label-for="name">
            <b-form-input id="name" v-model="form.name" required></b-form-input>
          </b-form-group>
          <b-form-group label="Email Address" label-for="email">
            <b-form-input
              id="email"
              type="email"
              v-model="form.email"
              required
            ></b-form-input>
          </b-form-group>
          <b-button type="submit" variant="dark" class="w-100 mt-3"
            >Login</b-button
          >
        </b-form>
      </div>
    </b-container>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";

export default {
  name: "LoginPage",
  setup() {
    const authStore = useAuthStore();
    const router = useRouter();
    const form = { name: "", email: "" };

    const handleLogin = () => {
      authStore.login(form);
      router.push("/profile");
    };

    return { form, handleLogin };
  },
};
</script>

<style scoped>
.login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  background-color: #f8f9fa;
}
.login-box {
  max-width: 400px;
  margin: auto;
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
</style>
