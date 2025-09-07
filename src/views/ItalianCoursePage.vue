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
  name: "ItalianCoursePage",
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
          items: [
            "Short Course: 1-3 months",
            "Diploma Program: 6-13 months",
            "Intensive Course: 2-4 Weeks",
          ],
        },
        audience: {
          title: "Who Is This Course For:",
          items: [
            "Fashion design students",
            "Tailors and seamstresses",
            "Aspiring designers",
          ],
        },
        modules: {
          title: "Key modules:",
          items: [
            "Introduction to pattern making",
            "Body measurements",
            "Basic blocks (slopers)",
            "Garment construction",
          ],
        },
        delivery: {
          title: "Delivery Methods:",
          items: ["Offline (in person at fashion school)"],
        },
      },
    };
  },
};
</script>
