<template>
  <section class="hero-section">
    <b-container fluid class="p-0">
      <b-row no-gutters class="align-items-center">
        <b-col lg="6" class="image-col">
          <img
            src="@/assets/fitt.webp"
            alt="Custom-made shirts"
            class="hero-image"
          />
        </b-col>

        <b-col lg="6" class="content-col">
          <div class="text-content">
            <h2 class="title-main">Custom-made dress shirts</h2>
            <h3 class="title-sub">YOURS IN EVERY DETAIL</h3>
            <p class="description">
              Why settle for off-the-rack when you can create a shirt that's
              truly yours? Design your perfect shirt from scratch — choose the
              fabric, the details, and make it one of a kind. Or, if you need
              something quick, pick from our expertly crafted selection. Either
              way, you'll get a shirt that fits like no other.
            </p>
            <div class="button-group">
              <b-button
                variant="primary"
                size="lg"
                class="cta-button"
                @click="$router.push('/shirt-designer')"
              >
                DESIGN ONE NOW
              </b-button>

              <b-button
                variant="outline-secondary"
                size="lg"
                class="cta-button"
                @click="$router.push('/viewcollectionpage')"
                >VIEW COLLECTION</b-button
              >
            </div>
          </div>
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
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@400;500&family=Montserrat:wght@400;700&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap");

.hero-section {
  height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-col {
  padding: 0;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.content-col {
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 50px;
  color: #3d2c21;
}

.text-content {
  text-align: left;
}

.title-main {
  font-family: "Great Vibes", cursive;
  font-size: 3rem;
  font-weight: 500;
  letter-spacing: 0;
  text-transform: capitalize;
  color: #3d2c21;
  margin-bottom: 0.5rem;
}

.title-sub {
  font-family: "Montserrat", sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #3d2c21;
  margin-top: -10px;
  margin-bottom: 25px;
  text-transform: uppercase;
}

.description {
  font-family: "Poppins", sans-serif;
  font-size: 1rem;
  line-height: 1.8;
  margin-bottom: 35px;
  max-width: 500px;
}

.button-group {
  display: flex;
  gap: 15px;
}

.cta-button {
  font-family: "Poppins", sans-serif;
  font-weight: 500;
  padding: 15px 30px;
  border-radius: 5px;
  border-width: 2px;
}

.btn-primary {
  background-color: #f0c14b;
  border-color: #f0c14b;
  color: #3d2c21;
}
.btn-primary:hover {
  background-color: #e0a800;
  border-color: #e0a800;
  color: #3d2c21;
}

.btn-outline-secondary {
  background-color: #3d2c21;
  border-color: #3d2c21;
  color: #ffffff;
}
.btn-outline-secondary:hover {
  background-color: #5a3d2b;
  border-color: #5a3d2b;
  color: #ffffff;
}

@media (max-width: 991px) {
  .hero-section {
    height: auto;
  }
  .content-col {
    padding: 40px 20px;
  }
  .text-content {
    text-align: center;
  }
  .button-group {
    justify-content: center;
  }
}
</style>
