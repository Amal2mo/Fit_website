<template>
  <section class="py-5">
    <div class="text-center mb-4">
      <div class="bg-light py-3 mb-4">
        <h2 class="h3 fw-bold text-dark">What People Say About Us</h2>
      </div>
    </div>

    <Container>
      <div class="row g-4">
        <div
          class="col-12 col-md-6 col-lg-4"
          v-for="testimonial in testimonials"
          :key="testimonial.name"
        >
          <TestimonialCard
            :quote="testimonial.quote"
            :avatar="testimonial.avatar"
            :name="testimonial.name"
          />
        </div>
      </div>
    </Container>
  </section>
</template>

<script>
import Container from "@/components/base/Container.vue";
import TestimonialCard from "@/components/sections/TestimonialCard.vue";

export default {
  name: "TestimonialsSectionComponent",
  components: {
    Container,
    TestimonialCard,
  },
  props: {
    testimonials: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
};
</script>
