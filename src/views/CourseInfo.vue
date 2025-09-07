<template>
  <div class="bg-white min-vh-100">
    <CourseHeader />

    <CourseOverviewSection
      v-for="section in courseSections"
      :key="section.order"
      :img="section.img"
      :order="section.order"
      :image-alt="section.imageAlt"
      :course-duration="section.courseDuration"
      :target-audience="section.targetAudience"
    />

    <CourseCTA />
  </div>
</template>

<script>
import CourseHeader from "@/components/sections/CourseHeader.vue";
import CourseOverviewSection from "@/components/sections/CourseOverviewSection.vue";
import CourseCTA from "@/components/sections/CourseCTA.vue";

import img1 from "@/assets/sewing-machine-person.jpg";
import img2 from "@/assets/sewing-hands.jpg";

export default {
  name: "CourseInfo",
  components: {
    CourseHeader,
    CourseOverviewSection,
    CourseCTA,
  },
  data() {
    return {
      courseSections: [
        {
          // كان: "md:!-order-1 order-2"
          // الآن Bootstrap: أولاً على الشاشات الكبيرة، ثانياً على الموبايل
          order: "order-2 order-md-1",
          img: img2,
          imageAlt: "Person operating Singer sewing machine",
          courseDuration: {
            title: "Course Duration:",
            items: [
              "Short Course: 1-3 months",
              "Diploma Program: 6-13 months",
              "Intensive Course: 2-4 Weeks (daily sessions)",
            ],
          },
          targetAudience: {
            title: "Who Is This Course For:",
            items: [
              "Fashion design students",
              "Tailors and seamstresses",
              "Aspiring designers",
              "Anyone interested in garment construction and design",
            ],
          },
        },
        {
          // يمكن تركه افتراضي أو ضبطه بشكل صريح
          order: "order-1",
          img: img1,
          imageAlt: "Hands working on sewing machine",
          courseDuration: {
            title: "Key modules:",
            items: [
              "Introduction to pattern making",
              "Body measurements",
              "Basic blocks (slopers)",
              "Pattern drafting techniques",
              "Garment constructions",
              "Advanced pattern making",
              "Fashion design integration",
            ],
          },
          targetAudience: {
            title: "Delivery Methods:",
            items: [
              "Offline (with video lessons, live sessions",
              "and assignments",
            ],
          },
        },
      ],
    };
  },
};
</script>

<style lang="scss" scoped></style>
