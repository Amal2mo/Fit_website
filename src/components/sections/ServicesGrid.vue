<template>
  <Container>
    <div class="row g-4">
      <div v-for="service in services" :key="service.serviceType">
        <ServiceCard
          :title="service.title"
          :image="service.image"
          :service-type="service.serviceType"
          @request-repair="handleRequestRepair"
        />
      </div>
    </div>
  </Container>
</template>

<script>
import Container from "@/components/base/Container.vue";
import ServiceCard from "@/components/sections/ServiceCard.vue";

export default {
  name: "ServicesGridSection",
  components: {
    Container,
    ServiceCard,
  },
  props: {
    services: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
  methods: {
    handleRequestRepair(serviceType) {
      this.$emit("request-repair", serviceType);
    },
  },
};
</script>
