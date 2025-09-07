<template>
  <div class="card text-center bg-warning-subtle rounded-3 p-4 h-100">
    <!-- أيقونة -->
    <div class="d-flex justify-content-center mb-3">
      <IconStar />
    </div>

    <h3 class="fw-bold text-dark mb-3 display-6">
      {{ title }}
    </h3>

    <!-- الوصف -->
    <p class="fw-semibold text-dark fs-5 text-start px-2">
      {{ description }}
    </p>
  </div>
</template>

<script>
import IconStar from "@/components/icons/Star.vue";

export default {
  name: "ServiceCard",
  components: {
    IconStar,
  },
  props: {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped>
/* لو بدك نفس الخلفية الأصلية بالضبط (#FEEFD6) */
.bg-warning-subtle {
  background-color: #feefd6 !important;
}
</style>
