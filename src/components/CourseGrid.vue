<template>
  <section class="grid">
    <CourseCard
      v-for="(course, index) in courses"
      :key="index"
      :image="images[course.image]"
      :title="course.title"
      :description="course.description"
    />
  </section>
</template>

<script setup>
import CourseCard from "./CourseCard.vue";
import { courses } from "../stores/courses";

const imageFiles = require.context("../assets", false, /\.(jpg|png|jpeg)$/);

const images = {};
imageFiles.keys().forEach((key) => {
  const fileName = key.replace("./", "");
  images[fileName] = imageFiles(key);
});
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(280px, 1fr));
  gap: 30px;
  padding: 50px 5%;
}

@media (max-width: 992px) {
  .grid {
    grid-template-columns: repeat(2, minmax(250px, 1fr));
  }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
