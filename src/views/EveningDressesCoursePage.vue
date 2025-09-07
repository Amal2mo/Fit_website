<template>
  <div class="min-h-screen bg-white">
    <CourseHeader />
    <CourseOverviewSection
      :img="images.img1"
      image-alt="A person sewing fabric on a sewing machine"
      :course-duration="courseData.duration"
      :target-audience="courseData.audience"
      order="md:!-order-1 order-2"
    />
    <CourseOverviewSection
      :img="images.img2"
      image-alt="Hands working on a sewing machine"
      :course-duration="courseData.modules"
      :target-audience="courseData.delivery"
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
  name: "EveningDressesCoursePage",
  components: {
    CourseHeader,
    CourseOverviewSection,
    CourseCTA,
  },
  data() {
    return {
      images: {
        img1: img1,
        img2: img2,
      },
      courseData: {
        duration: {
          title: "Course Duration:",
          items: ["Short Course: 2-3 months"],
        },
        audience: {
          title: "Who Is This Course For:",
          items: [
            "Designers specializing in formal wear",
            "Seamstresses wanting to expand their skills",
            "Anyone interested in high-fashion garment construction",
          ],
        },
        modules: {
          title: "Key modules:",
          items: [
            "Working with delicate fabrics (silk, chiffon)",
            "Draping and structuring evening gowns",
            "Applying embellishments (beads, lace, sequins)",
            "Finishing techniques for a perfect fit",
          ],
        },
        delivery: {
          title: "Delivery Methods:",
          items: ["Offline (in person at our fashion school)"],
        },
      },
    };
  },
};
</script>
