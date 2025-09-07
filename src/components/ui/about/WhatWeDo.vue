<template>
  <Container>
    <div class="text-center mb-5">
      <h2 class="fw-semibold text-uppercase pb-3 display-5 text-black">
        WHAT WE DO
      </h2>
    </div>

    <div class="row g-4">
      <div
        class="col-12 col-md-4"
        v-for="service in services"
        :key="service.title"
      >
        <ServiceCard
          :title="service.title"
          :description="service.description"
        />
      </div>
    </div>
  </Container>
</template>

<script>
import Container from "@/components/base/Container.vue";
import ServiceCard from "@/components/base/ServiceCard.vue";

export default {
  name: "WhatWeDo",
  components: {
    Container,
    ServiceCard,
  },
  data() {
    return {
      services: [
        {
          title: "Custom Tailoring",
          description: "Get perfectly fitted garments tailored just for you.",
        },
        {
          title: "Repairs",
          description:
            "Revive and extend the life of your favorite clothes, bags, and shoes.",
        },
        {
          title: "Sewing Courses",
          description:
            "Learn sewing with beginner-friendly courses taught by professionals.",
        },
      ],
    };
  },
};
</script>
