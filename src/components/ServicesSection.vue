<template>
  <section class="services-section">
    <b-container>
      <b-row class="service-row align-items-center mb-5">
        <b-col lg="6" class="order-lg-2">
          <div class="service-image-container">
            <img
              src="@/assets/fixing.jpg"
              alt="Fixing Service"
              class="service-image img-fluid"
            />
          </div>
        </b-col>
        <b-col lg="6" class="order-lg-1 service-text-col">
          <div class="service-content-wrapper">
            <h2 class="service-title">FIXING</h2>
            <p class="service-subtitle">Lets get your valuable things back</p>
            <b-button
              class="cta-button"
              variant="primary"
              @click="$router.push('/fixing')"
            >
              LEARN MORE
            </b-button>
          </div>
        </b-col>
      </b-row>

      <b-row class="service-row align-items-center">
        <b-col lg="6">
          <div class="service-image-container">
            <img
              src="@/assets/course.jpeg"
              alt="Courses"
              class="service-image img-fluid"
            />
          </div>
        </b-col>
        <b-col lg="6" class="service-text-col">
          <div class="service-content-wrapper">
            <h2 class="service-title">COURSES</h2>
            <p class="service-subtitle">
              START YOUR IMAGINABLE JOURNEY WITH TAILORING
            </p>
            <b-button
              class="cta-button"
              variant="primary"
              :to="{ name: 'MainCourse' }"
              >LEARN MORE</b-button
            >
          </div>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
export default {
  name: "ServicesSection",
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@400;500&display=swap");

.services-section {
  background-color: #fdf5e6;
  padding: 100px 0;
}

.service-row {
  margin-bottom: 100px;
}

.service-image-container {
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.4s ease;
  height: 550px;
}

.service-image-container:hover {
  transform: scale(1.03);
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.service-text-col {
  padding: 40px;
}

.service-content-wrapper {
  text-align: left;
}

.service-title {
  font-family: "Playfair Display", serif;
  font-size: 3.5rem;
  font-weight: 700;
  color: #3d2c21;
  margin-bottom: 15px;
}

.service-subtitle {
  font-family: "Poppins", sans-serif;
  font-size: 1.3rem;
  color: #5a3d2b;
  line-height: 1.6;
  margin-bottom: 40px;
}

.cta-button {
  background-color: #3d2c21;
  border-color: #3d2c21;
  color: white;
  font-family: "Poppins", sans-serif;
  font-weight: 500;
  padding: 15px 40px;
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.cta-button:hover {
  background-color: #5a3d2b;
  border-color: #5a3d2b;
}

@media (max-width: 991px) {
  .service-row {
    text-align: center;
    margin-bottom: 60px;
  }
  .service-text-col {
    padding: 20px 0;
  }
  .service-image-container {
    height: 400px;
  }
}
</style>
