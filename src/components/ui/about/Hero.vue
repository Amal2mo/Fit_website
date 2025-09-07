<template>
  <section class="container mt-5">
    <div class="row align-items-center g-4">
      <!-- النص -->
      <div class="col-md-6 ps-lg-5 ps-2">
        <h1 class="fw-bold mb-4 display-4">WHO WE ARE</h1>
        <p class="fw-semibold fs-3">
          Crafting, Repairing &amp; Teaching one stitch at a time.
        </p>
      </div>

      <!-- الصورة -->
      <div class="col-md-6">
        <img
          src="@/assets/about-us.jpg"
          alt="Tailor at work"
          class="w-100 shadow-lg object-fit-cover rounded"
        />
      </div>
    </div>
  </section>

  <!-- قسم عن البراند -->
  <Container
    class="container bg-warning-subtle mt-5 p-4 p-lg-5 rounded-3 fw-medium"
  >
    <h3 class="fw-bold text-center mb-4 display-5">ABOUT OUR BRAND</h3>
    <p class="fs-5 mb-3">
      We are a modern tailoring brand that brings fashion, function, and
      learning together. Our team of experienced tailors, repair specialists,
      and sewing instructors is dedicated to helping you:
    </p>
    <ul class="fs-5 text-dark list-unstyled ps-3">
      <li class="mb-2">• Wear clothes that truly fit.</li>
      <li class="mb-2">• Restore your favorite garments.</li>
      <li class="mb-2">• Learn to sew your own style.</li>
    </ul>
  </Container>
</template>

<script>
import Container from "@/components/base/Container.vue";

export default {
  name: "AboutHero",
  components: {
    Container,
  },
};
</script>

<style scoped>
.object-fit-cover {
  object-fit: cover;
}
</style>
