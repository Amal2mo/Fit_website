<template>
  <div class="login-page">
    <b-container>
      <div class="login-box">
        <h2 class="text-center mb-4">I’m a Service Provider</h2>
        <img class="loginPhoto" src="@/assets/course.jpeg" alt="" />
        <router-link to="/login">
          <b-button type="submit" variant="dark" class="w-100 mt-3"
            >Login as Service Provider</b-button
          >
        </router-link>
      </div>
    </b-container>
    <b-container>
      <div class="login-box">
        <h2 class="text-center mb-4">I’m a User</h2>
        <img class="loginPhoto" src="@/assets/women1.jpg" alt="" />
        <router-link to="/login">
          <b-button type="submit" variant="dark" class="w-100 mt-3"
            >Login as User</b-button
          >
        </router-link>
      </div>
    </b-container>
  </div>
</template>

<script>
export default {
  name: "signupPage",
};
</script>

<style scoped>
.login-page {
  display: flex;
  align-items: center;
  justify-content: space-around;
  min-height: 80vh;
  background-color: #f8f9fa;
  margin-left: 100px;
  margin-right: 100px;
}
.login-box {
  max-width: 400px;
  margin: auto;
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
.loginPhoto {
  border-radius: 50%;
  border: none;
  height: 200px;
  width: 200px;
  margin-left: 60px;
  margin-bottom: 30px;
}
</style>
