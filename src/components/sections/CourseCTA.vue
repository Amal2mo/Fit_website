<template>
  <Container class="bg-light mb-5 py-5">
    <div class="mx-auto text-center" style="max-width: 900px">
      <!-- Learning Outcome -->
      <div class="mb-5">
        <h2 class="h3 fw-bold text-warning mb-4">Learning Outcome:</h2>
        <p class="text-secondary fs-5 lh-lg mx-auto" style="max-width: 700px">
          By the end of this course students will be able to draft professional
          quality patterns using Italian methods, modify patterns to create
          custom designs, apply fitting and finishing techniques, and work with
          clients to design full collections.
        </p>
      </div>

      <!-- Call to Action -->
      <div
        class="bg-white p-5 rounded-3 shadow mx-auto"
        style="max-width: 600px"
      >
        <p class="fs-4 text-secondary mb-4">
          Join our course for just
          <span class="text-warning fw-bold">
            2000 <span class="text-dark">EGP!</span>
          </span>
        </p>
        <RouterLink
          to="/registration"
          class="btn btn-brown btn-lg fw-bold text-uppercase px-5 py-3"
        >
          Start Enrolling Now
        </RouterLink>
      </div>
    </div>
  </Container>
</template>

<script>
import Container from "@/components/base/Container.vue";
import { RouterLink } from "vue-router";

export default {
  name: "CourseCTA",
  components: {
    Container,
    RouterLink,
  },
};
</script>

<style scoped>
/* زر بني مخصص */
.btn-brown {
  --bs-btn-bg: #5d3500;
  --bs-btn-border-color: #5d3500;
  --bs-btn-hover-bg: #4a2a00;
  --bs-btn-hover-border-color: #4a2a00;
  --bs-btn-color: #fff;
  --bs-btn-hover-color: #fff;
}
</style>
