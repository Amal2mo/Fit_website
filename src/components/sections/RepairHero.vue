<template>
  <Container class="position-relative">
    <div
      class="position-relative overflow-hidden rounded-4"
      style="height: 500px"
    >
      <!-- الخلفية -->
      <img
        src="@/assets/hero.jpg"
        alt="Leather working tools and materials"
        class="w-100 h-100 object-fit-cover"
      />

      <!-- Overlay -->
      <div
        class="position-absolute top-0 start-0 w-100 h-100"
        style="background-color: rgba(0, 0, 0, 0.27)"
      ></div>

      <!-- Content Overlay -->
      <div
        class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
      >
        <div class="container px-4">
          <div class="ms-auto" style="max-width: 600px">
            <h1 class="fw-bold text-warning mb-3 display-4">
              Repair Your Favorite Items
            </h1>
            <p class="text-white fs-4 lh-lg">
              Expert repair services for clothes, shoes, and bags.
            </p>
          </div>
        </div>
      </div>
    </div>
  </Container>
</template>

<script>
import Container from "../base/Container.vue";

export default {
  name: "RepairHeroSection",
  components: {
    Container,
  },
};
</script>

<style scoped>
/* يضمن أن الصورة تبقى مغطية */
.object-fit-cover {
  object-fit: cover;
}
</style>
