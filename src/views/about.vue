<template>
  <div class="about !w-full">
    <hero />
    <what-we-do />
    <why-choose-us />
  </div>
</template>

<script>
import Hero from "@/components/ui/about/Hero.vue";
import WhatWeDo from "@/components/ui/about/WhatWeDo.vue";
import WhyChooseUs from "@/components/ui/about/WhyChooseUs.vue";

export default {
  name: "AboutView",
  components: {
    Hero,
    WhatWeDo,
    WhyChooseUs,
  },
};
</script>

<style>
.about {
  min-height: 100vh;
}
</style>
