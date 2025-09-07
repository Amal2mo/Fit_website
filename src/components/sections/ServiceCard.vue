<template>
  <div
    class="position-relative overflow-hidden rounded-3 shadow-lg service-card"
    style="aspect-ratio: 2.41 / 1; max-height: 500px"
  >
    <!-- Background Image -->
    <div class="position-relative h-100">
      <img
        :src="image"
        :alt="title"
        class="w-100 h-100 object-fit-cover transition"
      />
      <!-- Dark overlay for text readability -->
      <div
        class="position-absolute top-0 start-0 w-100 h-100"
        style="background-color: rgba(0, 0, 0, 0.25)"
      ></div>
    </div>

    <!-- Content Overlay -->
    <div
      class="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-between pb-4"
    >
      <!-- Title -->
      <div class="text-center">
        <h3
          class="text-white fw-bold fs-3 py-3 mb-3"
          style="background-color: rgba(0, 0, 0, 0.5)"
        >
          {{ title }}
        </h3>
      </div>

      <!-- CTA Button -->
      <div class="text-center">
        <button
          class="btn btn-warning fw-bold px-5 py-2 rounded-pill shadow-sm"
          @click="$router.push('/fixingRequest')"
        >
          Request Repair
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ServiceCardComponent",
  props: {
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    serviceType: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped>
/* تأثير الزوم على الصورة */
.service-card img {
  transition: transform 0.4s ease;
}
.service-card:hover img {
  transform: scale(1.05);
}
</style>
