<template>
  <section class="hero-section">
    <div class="hero-overlay"></div>
    <b-container class="hero-content text-center">
      <b-row class="justify-content-center">
        <b-col md="10" lg="8">
          <h1 class="hero-title">Repaire your Favorite Items</h1>
          <p class="hero-subtitle">
            Expert repair services for clothes, shoes, and bags.
          </p>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
export default {
  name: "HeroSection",
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&display=swap");

.hero-section {
  position: relative;
  height: 85vh;
  background: url("../assets/banner.jpg") no-repeat center center;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
}

/* العنوان والنص */
.hero-title {
  font-family: "Montserrat", sans-serif;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  animation: fadeIn 1.5s ease forwards;
  opacity: 0;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  font-weight: bold;
  animation: fadeIn 1.8s ease forwards;
  opacity: 0;
}

/* زرار النبض */
.pulse-btn {
  background-color: rgb(93, 53, 0);
  color: white;
  border: none;
  font-weight: bold;
  padding: 15px 50px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: transform 0.3s ease, background-color 0.3s ease;
}

.pulse-btn:hover {
  transform: scale(1.05);
  background-color: #60380a;
}

/* Animation */
@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  .hero-subtitle {
    font-size: 1rem;
  }
  .pulse-btn {
    padding: 12px 30px;
    font-size: 1rem;
  }
}
</style>
