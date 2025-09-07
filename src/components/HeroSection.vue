<template>
  <section class="hero-section">
    <video autoplay muted loop class="hero-video">
      <source src="@/assets/intro.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    <div class="hero-overlay"></div>
    <b-container class="hero-content text-center">
      <b-row class="justify-content-center">
        <b-col md="10" lg="8">
          <h1 class="hero-title">Dress Your Best, Leave Out The Rest!</h1>
          <p class="hero-subtitle">just of a standard one</p>
          <div class="rating-section my-4">
            <div class="stars">
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-half"></i>
            </div>
            <span class="rating-text"><strong>4.8 of 5</strong></span>
            <span class="trustpilot-logo"
              ><i class="bi bi-star-fill"></i> Trustpilot</span
            >
          </div>
          <h2 class="price-text my-4">STARTING AT $100</h2>
          <router-link to="/signup">
            <b-button class="btn btn-warning btn-lg start-button">
              START HERE
            </b-button>
          </router-link>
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
@import url("https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&display=swap");

.hero-section {
  position: relative;
  height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  overflow: hidden;
}

.hero-video {
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  z-index: 0;
  transform: translateX(-50%) translateY(-50%);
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

.hero-title {
  font-family: "Great Vibes", cursive;
  font-size: 5rem;
  font-weight: normal;
  margin-bottom: 0.5rem;
}
.hero-subtitle {
  font-family: "Great Vibes", cursive;
  font-size: 2.2rem;
  opacity: 0.9;
  margin-bottom: 2rem;
}
.rating-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  font-family: "Montserrat", sans-serif;
}
.rating-section .stars i {
  color: #ffffff;
  font-size: 1.2rem;
  margin: 0 2px;
}
.rating-text {
  font-size: 1rem;
}
.trustpilot-logo {
  font-size: 1rem;
  font-weight: bold;
}
.trustpilot-logo i {
  margin-right: 5px;
}
.price-text {
  font-family: "Montserrat", sans-serif;
  font-size: 2.5rem;
  font-weight: 900;
  letter-spacing: 1px;
}
.start-button {
  background-color: #f0c14b;
  border-color: #f0c14b;
  color: #111;
  font-family: "Montserrat", sans-serif;
  font-weight: bold;
  padding: 15px 50px;
  border-radius: 4px;
  font-size: 1.1rem;
  transition: background-color 0.3s ease;
}
.start-button:hover {
  background-color: #e0a800;
  border-color: #e0a800;
}
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  .hero-subtitle {
    font-size: 1.2rem;
  }
  .price-text {
    font-size: 2rem;
  }
  .rating-section {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
