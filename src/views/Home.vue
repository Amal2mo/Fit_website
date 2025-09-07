<template>
  <div>
    <HeroSection />
    <HowItWorksSection />
    <ProductCategoriesSection id="categories-section" />
    <ServicesSection />
    <CtaSection />
    <MeetOurTailors />
  </div>
</template>

<script>
import HeroSection from "../components/HeroSection.vue";
import HowItWorksSection from "../components/HowItWorksSection.vue";
import ProductCategoriesSection from "../components/ProductCategoriesSection.vue";
import ServicesSection from "../components/ServicesSection.vue";
import CtaSection from "../components/CtaSection.vue";
import MeetOurTailors from "../components/MeetOurTailors.vue";

export default {
  name: "HomePage",
  components: {
    HeroSection,
    HowItWorksSection,
    ProductCategoriesSection,
    ServicesSection,
    CtaSection,
    MeetOurTailors,
  },
};
</script>

<style scoped></style>
