<template>
  <Container>
    <div class="text-center mb-5">
      <h2 class="fw-semibold text-uppercase text-black display-5">
        WHY CHOOSE US
      </h2>
    </div>

    <div>
      <!-- Benefits List -->
      <div class="mb-5 py-4">
        <div
          v-for="benefit in benefits"
          :key="benefit"
          class="d-flex align-items-center mb-3"
        >
          <div class="me-3 text-success">
            <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <span class="fs-5 fw-medium text-dark">
            {{ benefit }}
          </span>
        </div>
      </div>

      <!-- Call-to-Action Buttons -->
      <div class="d-flex flex-column flex-sm-row gap-3 justify-content-between">
        <button
          class="btn btn-warning fw-bold px-4 py-3 fs-5 rounded-3 w-100 w-sm-auto"
          @click="$router.push('/services')"
        >
          See Our Services
        </button>
        <button
          class="btn btn-warning fw-bold px-4 py-3 fs-5 rounded-3 w-100 w-sm-auto"
          @click="$router.push('/courses')"
        >
          Start Learning Today
        </button>
      </div>
    </div>
  </Container>
</template>

<script>
import Container from "@/components/base/Container.vue";

export default {
  name: "WhyChooseUs",
  components: {
    Container,
  },
  data() {
    return {
      benefits: [
        "Expert tailors with years of experience",
        "Fast & reliable repair services",
        "Learn from certified sewing instructors",
        "Eco-friendly values (we believe in repair > replace)",
      ],
    };
  },
};
</script>
