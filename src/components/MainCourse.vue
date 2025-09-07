<template>
  <div>
    <AppHero />
    <CourseGrid />
  </div>
</template>

<script>
// import AppNavbar from "../components/AppNavbar.vue";
import AppHero from "./AppHero.vue";
import CourseGrid from "../components/CourseGrid.vue";
// import AppFooter from "../components/AppFooter.vue";

export default {
  name: "MainCourse",
  components: {
    AppHero,
    CourseGrid,
    // AppNavbar,
    // AppFooter
  },
};
</script>
