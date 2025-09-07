<template>
  <div class="bg-white min-vh-100">
    <section class="py-4">
      <RepairHero />
    </section>

    <section class="py-5">
      <div class="container">
        <ServicesGrid
          :services="repairServices"
          @request-repair="handleRequestRepair"
        />
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <TestimonialsSection :testimonials="customerTestimonials" />
      </div>
    </section>
  </div>
</template>

<script>
import RepairHero from "@/components/sections/RepairHero.vue";
import ServicesGrid from "@/components/sections/ServicesGrid.vue";
import TestimonialsSection from "@/components/sections/TestimonialsSection.vue";

import services from "@/assets/services.jpg";
import services2 from "@/assets/services2.jpg";
import services3 from "@/assets/services3.jpg";
import services4 from "@/assets/services4.jpg";

import avatart1 from "@/assets/avatar1.jpg";
import avatart2 from "@/assets/avatar2.jpg";
import avatart3 from "@/assets/avatar3.jpg";

export default {
  name: "RepairServicesPage",
  components: {
    RepairHero,
    ServicesGrid,
    TestimonialsSection,
  },
  data() {
    return {
      repairServices: [
        {
          title: "Clothes Alteration",
          image: services,
          serviceType: "clothes-alteration",
        },
        {
          title: "Shoe Sole Repair",
          image: services2,
          serviceType: "shoe-repair",
        },
        {
          title: "Bags Fixing",
          image: services3,
          serviceType: "bags-fixing",
        },
        {
          title: "Leather Conditioning",
          image: services4,
          serviceType: "leather-conditioning",
        },
      ],
      customerTestimonials: [
        {
          quote:
            "I thought my favorite bag was ruined, but they brought it back to life! The stitching and repair are perfect.",
          avatar: avatart1,
          name: "J. K. Kim",
        },
        {
          quote:
            "The sole of my leather shoes were almost gone, but they repaired it professionally. Great service and fast delivery!",
          avatar: avatart2,
          name: "Michael T.",
        },
        {
          quote:
            "I was nervous and unsure how to send my old items, but the process was smooth and seamless. Great!",
          avatar: avatart3,
          name: "Ray M. S.",
        },
      ],
    };
  },
  methods: {
    handleRequestRepair(serviceType) {
      console.log(`Requesting repair for: ${serviceType}`);
      // استبدل هذا بمنطقك (نافذة مودال / تنقّل إلى صفحة نموذج...)
      alert(`Requesting repair for: ${serviceType}`);
    },
  },
};
</script>
