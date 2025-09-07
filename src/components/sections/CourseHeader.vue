<template>
  <Container class="position-relative">
    <!-- Background Image -->
    <div class="position-relative overflow-hidden">
      <img
        src="@/assets/fabric-banner.jpg"
        alt="Draped fabric"
        class="w-100 d-block object-fit-cover banner-img"
        style="border-radius: 1.25rem"
      />

      <div
        class="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-between align-items-center text-center p-4"
      >
        <h1 class="fw-bold text-capitalize text-white display-5 mt-3">
          Italian Pattern course
        </h1>

        <p class="text-warning fs-5 lh-lg mx-auto pb-4" style="max-width: 90%">
          To teach students the fundamental and advanced techniques of
          Italian-style pattern drafting and garment construction, with a focus
          on precision and couture-level quality.
        </p>
      </div>
    </div>
  </Container>
</template>

<script>
import Container from "../base/Container.vue";

export default {
  name: "CourseHeader",
  components: {
    Container,
  },
};
</script>

<style scoped>
/* يحاكي aspect-[2.123] */
.banner-img {
  aspect-ratio: 2.123 / 1;
}
</style>
