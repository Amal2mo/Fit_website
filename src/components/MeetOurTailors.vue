<template>
  <section class="tailors-section py-5">
    <b-container>
      <div class="text-center mb-5">
        <h2 class="title-main">MEET OUR TALENTED TAILORS</h2>
        <p class="description">
          A team of dedicated professionals ready to bring your ideas to life.
        </p>
      </div>

      <b-row class="justify-content-center">
        <b-col
          lg="4"
          md="6"
          class="mb-4"
          v-for="(tailor, index) in tailors"
          :key="index"
        >
          <router-link
            :to="{
              name: 'TailorDetails',
              params: { tailorName: tailor.urlName },
            }"
            class="tailor-card-link"
          >
            <div class="tailor-card h-100">
              <div class="image-stack-card">
                <div class="image-bg-card"></div>
                <img
                  :src="tailor.image"
                  :alt="tailor.name"
                  class="image-fg-card"
                />
                <div class="image-overlay-box-card"></div>
              </div>
              <div class="text-content-card text-center mt-4">
                <h4 class="tailor-name">{{ tailor.name }}</h4>
                <p class="tailor-title">{{ tailor.title }}</p>
              </div>
            </div>
          </router-link>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
export default {
  name: "TailorsSection",
  data() {
    return {
      tailors: [
        {
          name: "Zuhair Murad",
          title: " fashion designer",
          image: require("@/assets/zuhair.png"),
          urlName: "zuhair-murad",
        },
        {
          name: "Elie Saab",
          title: " fashion designer",
          image: require("@/assets/elieback.avif"),
          urlName: "elie-saab",
        },
        {
          name: "Giorgio Armani",
          title: "Fashion Designer",
          image: require("@/assets/giorgio.png"),
          urlName: "Giorgio Armani",
        },
      ],
    };
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@400;500&display=swap");

.tailors-section {
  background-color: #977158;
  color: #fdf5e6;
  padding: 80px 0;
}

.title-main {
  font-family: "Playfair Display", serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: #fdf5e6;
  margin-bottom: 10px;
}

.description {
  font-family: "Poppins", sans-serif;
  font-size: 1.1rem;
  color: #e0c9a6;
}

.tailor-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
  height: 100%;
}

.tailor-card {
  background-color: #3d2c21;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
}

.tailor-card:hover {
  transform: translateY(-5px);
  cursor: pointer;
}

.image-stack-card {
  position: relative;
  width: 100%;
  padding-top: 140%;
  margin-bottom: 15px;
}

.image-bg-card,
.image-fg-card,
.image-overlay-box-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.image-bg-card {
  width: 90%;
  height: 90%;
  background-color: #5a3d2b;
  border-radius: 8px;
  z-index: 1;
}

.image-fg-card {
  width: 90%;
  height: 90%;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
  z-index: 2;
  top: 10%;
  left: 10%;
}

.image-overlay-box-card {
  width: 40%;
  height: 40%;
  background-color: white;
  bottom: -5%;
  left: -5%;
  top: auto;
  border-radius: 8px;
  z-index: 1;
}

.text-content-card {
  text-align: center;
  margin-top: auto;
}

.tailor-name {
  font-family: "Playfair Display", serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #fdf5e6;
}

.tailor-title {
  font-family: "Poppins", sans-serif;
  font-size: 1rem;
  font-weight: 400;
  color: #e0c9a6;
}
</style>
