<template>
  <section class="categories-section">
    <b-container fluid class="p-0">
      <b-row no-gutters>
        <!-- Men Category -->
        <b-col md="6">
          <router-link :to="{ name: 'MenProducts' }" class="category-card-link">
            <div
              class="category-card"
              :style="{
                backgroundImage: `url(${require('@/assets/men2.png')})`,
              }"
            >
              <div class="card-overlay"></div>
              <div class="card-content">
                <h2 class="category-title">MEN</h2>
                <p class="category-subtitle">ECOM WATCH NEW SERIES</p>
                <!-- تم تغيير a إلى span للحفاظ على التنسيق داخل الرابط -->
                <span class="category-link"
                  >PICK YOUR OWN <i class="bi bi-arrow-right"></i
                ></span>
              </div>
            </div>
          </router-link>
        </b-col>

        <!-- Women Category -->
        <b-col md="6">
          <router-link
            :to="{ name: 'WomenProducts' }"
            class="category-card-link"
          >
            <div
              class="category-card"
              :style="{
                backgroundImage: `url(${require('@/assets/woman2.png')})`,
              }"
            >
              <div class="card-overlay"></div>
              <div class="card-content">
                <h2 class="category-title">WOMEN</h2>
                <p class="category-subtitle">ECOM WATCH NEW SERIES</p>
                <span class="category-link"
                  >PICK YOUR OWN <i class="bi bi-arrow-right"></i
                ></span>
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
  name: "ProductCategoriesSection",
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;700;900&display=swap");

.category-card-link {
  text-decoration: none;
  display: block;
}

.categories-section {
  font-family: "Poppins", sans-serif;
}

.category-card {
  position: relative;
  height: 140vh;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  text-align: center;
  color: white;
  overflow: hidden;
  transition: transform 0.4s ease;
}

.category-card:hover {
  transform: scale(1.03);
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.8) 0%,
    rgba(0, 0, 0, 0) 60%
  );
  z-index: 1;
}

.card-content {
  position: relative;
  z-index: 2;
  padding: 50px 20px;
  transition: transform 0.3s ease;
}

.category-card:hover .card-content {
  transform: translateY(-10px);
}

.category-title {
  font-size: 3rem;
  font-weight: 900;
  text-transform: uppercase;
  margin-bottom: 8px;
  letter-spacing: 3px;
}

.category-subtitle {
  font-size: 1.1rem;
  font-weight: 300;
  margin-bottom: 25px;
  letter-spacing: 1.5px;
  opacity: 0.9;
}

.category-link {
  color: white;
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: color 0.3s ease;
}

.category-link:hover {
  color: #f0c14b;
}

.category-link .bi {
  margin-left: 8px;
  transition: transform 0.3s ease;
}

.category-link:hover .bi {
  transform: translateX(5px);
}

.row.no-gutters {
  margin-right: 0;
  margin-left: 0;
}
.row.no-gutters > [class^="col-"],
.row.no-gutters > [class*=" col-"] {
  padding-right: 0;
  padding-left: 0;
}

@media (max-width: 767px) {
  .category-card {
    height: 70vh;
  }
  .category-title {
    font-size: 2.2rem;
  }
}
</style>
