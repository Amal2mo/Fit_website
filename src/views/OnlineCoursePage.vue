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
  name: "OnlineCoursePage",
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
            "Flexible: Learn at your own pace",
            "Access to all videos for 1 year",
          ],
        },
        audience: {
          title: "Who Is This Course For:",
          items: [
            "Busy professionals",
            "Students outside of our location",
            "Self-motivated learners",
          ],
        },
        modules: {
          title: "Key modules:",
          items: [
            "Full library of video lessons",
            "Downloadable PDF patterns",
            "Online forum support",
            "Monthly live Q&A sessions",
          ],
        },
        delivery: {
          title: "Delivery Methods:",
          items: ["Online (pre-recorded video lessons and live sessions)"],
        },
      },
    };
  },
};
</script>
