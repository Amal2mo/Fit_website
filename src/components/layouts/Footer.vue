<template>
  <footer class="pt-5 pt-lg-0" style="margin-top: 20rem">
    <!-- الخلفية العامة -->
    <div
      class="position-relative"
      style="
        background: linear-gradient(
          281.91deg,
          #0f0e0e 20.11%,
          #381d11 67.04%,
          #6a4434 98.32%
        );
      "
    >
      <section
        class="position-absolute start-50 translate-middle-x w-100"
        style="top: -20rem; max-width: 1200px"
      >
        <!-- صندوق أبيض للأيقونات -->
        <div class="position-relative">
          <div
            class="mx-auto bg-white py-4 py-lg-5"
            style="width: min(90%, 1100px); transform: translateY(20px)"
          >
            <div class="container">
              <div
                class="row row-cols-2 row-cols-lg-4 g-4 text-center"
                style="font-size: 2.5rem"
              >
                <div class="d-flex justify-content-center align-items-center">
                  <IconTooling class="icon-xl text-dark" />
                </div>
                <div class="d-flex justify-content-center align-items-center">
                  <IconEcosystem class="icon-xl text-dark" />
                </div>
                <div class="d-flex justify-content-center align-items-center">
                  <IconDocumentation class="icon-xl text-dark" />
                </div>
                <div class="d-flex justify-content-center align-items-center">
                  <IconCommunity class="icon-xl text-dark" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="position-relative shadow-lg" style="background: #56372a">
          <!-- ألسنة الزوايا -->
          <span
            class="position-absolute top-0 start-0 d-block"
            style="
              width: 80px;
              height: 50px;
              background: #56372a;
              transform: translateY(-100%);
            "
          ></span>
          <span
            class="position-absolute top-0 end-0 d-block"
            style="
              width: 80px;
              height: 50px;
              background: #56372a;
              transform: translateY(-100%);
            "
          ></span>

          <div class="container px-4 py-5">
            <div
              class="text-white text-center text-lg-start mx-auto"
              style="max-width: 94%"
            >
              <h2
                class="fw-bold text-uppercase mb-4"
                style="
                  letter-spacing: 0.08em;
                  line-height: 1.1;
                  font-size: clamp(1.25rem, 2.5vw + 1rem, 3rem);
                "
              >
                DRESS YOUR BEST, LEAVE OUT THE REST!
              </h2>
              <button class="btn btn-warning fw-medium px-4 py-2">
                CONTACT US
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- محتوى الفوتر -->
      <div class="container" style="padding-bottom: 20px">
        <div class="row g-4" style="padding-top: 20rem !important">
          <!-- INFORMATION -->
          <div class="col-12 col-md-6 col-lg-4">
            <h3 class="text-white fs-4 fw-bold text-uppercase mb-3">
              INFORMATION
            </h3>
            <p class="text-white-50 small mb-4">
              We specialize in custom-made fashion for men and women. From
              repairing your favorite bag or shoes to tailoring your dream
              outfit - we've got you covered.
            </p>
            <div class="d-flex gap-3 mt-3">
              <Facebook class="icon-lg text-light" />
              <Instagram class="icon-lg text-light" />
              <LinkedIn class="icon-lg text-light" />
              <Twitter class="icon-lg text-light" />
            </div>
          </div>

          <!-- NAVIGATION -->
          <div class="col-12 col-md-6 col-lg-4">
            <h3 class="text-white fs-5 fw-bold text-uppercase mb-3">
              NAVIGATION
            </h3>
            <ul class="list-unstyled d-flex flex-column gap-3">
              <li class="d-flex align-items-center gap-2">
                <IconArrow class="icon-lg text-light" />
                <RouterLink
                  to="/registration"
                  class="link-light link-underline-opacity-0 link-underline-opacity-100-hover"
                >
                  registration
                </RouterLink>
              </li>
              <li class="d-flex align-items-center gap-2">
                <IconArrow class="icon-lg text-light" />
                <RouterLink
                  to="/about"
                  class="link-light link-underline-opacity-0 link-underline-opacity-100-hover"
                >
                  About Us
                </RouterLink>
              </li>
              <li class="d-flex align-items-center gap-2">
                <IconArrow class="icon-lg text-light" />
                <RouterLink
                  to="/fixing"
                  class="link-light link-underline-opacity-0 link-underline-opacity-100-hover"
                >
                  fixing
                </RouterLink>
              </li>
              <li class="d-flex align-items-center gap-2">
                <IconArrow class="icon-lg text-light" />
                <RouterLink
                  to="/course-info"
                  class="link-light link-underline-opacity-0 link-underline-opacity-100-hover"
                >
                  Course Info
                </RouterLink>
              </li>
            </ul>
          </div>

          <!-- CONTACT US -->
          <div class="col-12 col-lg-4">
            <h3 class="text-white fs-5 fw-bold text-uppercase mb-3">
              CONTACT US
            </h3>
            <div class="mb-4">
              <div class="d-flex align-items-center gap-2 my-3">
                <svg
                  class="me-2"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="white"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span class="text-white-50 small"
                  >Where elegance begins - Egypt</span
                >
              </div>
              <div class="d-flex align-items-center gap-2">
                <svg
                  class="me-2"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="white"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span class="text-white-50 small">support@fitcouture.com</span>
              </div>
            </div>

            <!-- الاشتراك -->
            <div>
              <input
                type="email"
                placeholder="Email Address"
                class="form-control form-control-lg mb-3 bg-white text-dark"
              />
              <button class="btn btn-warning fw-medium px-4 py-2">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- الشريط السفلي -->
    <div
      class="border-top"
      style="
        background: linear-gradient(
          281.91deg,
          #0f0e0e 20.11%,
          #381d11 67.04%,
          #6a4434 98.32%
        );
      "
    >
      <div class="container py-3">
        <div
          class="d-flex flex-column flex-md-row justify-content-between align-items-center text-secondary small"
        >
          <div>ALLRIGHT RESERVED - FIT</div>
          <div class="d-flex align-items-center gap-3 mt-2 mt-md-0">
            <a
              href="#"
              class="link-light link-underline-opacity-0 link-underline-opacity-100-hover"
              >DISCLAIMER</a
            >
            <span class="text-white-50">|</span>
            <a
              href="#"
              class="link-light link-underline-opacity-0 link-underline-opacity-100-hover"
              >PRIVACY POLICY</a
            >
            <span class="text-white-50">|</span>
            <a
              href="#"
              class="link-light link-underline-opacity-0 link-underline-opacity-100-hover"
              >TERM OF USE</a
            >
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import IconTooling from "@/components/icons/IconTooling.vue";
import IconEcosystem from "@/components/icons/IconEcosystem.vue";
import IconDocumentation from "@/components/icons/IconDocumentation.vue";
import IconCommunity from "@/components/icons/IconCommunity.vue";
import Facebook from "@/components/icons/FacebookIcon.vue";
import Twitter from "@/components/icons/TwitterIcon.vue";
import Instagram from "@/components/icons/InstagramIcon.vue";
import LinkedIn from "@/components/icons/LinkedInIcon.vue";
import IconArrow from "@/components/icons/ArrowIcon.vue";

export default {
  name: "AppFooter",
  components: {
    IconTooling,
    IconEcosystem,
    IconDocumentation,
    IconCommunity,
    Facebook,
    Twitter,
    Instagram,
    LinkedIn,
    IconArrow,
  },
};
</script>

<style scoped>
/* أحجام الأيقونات */
.icon-xl svg {
  width: 3rem;
  height: 3rem;
}
.icon-lg svg {
  width: 1.75rem;
  height: 1.75rem;
}

/* اجعل لون الأيقونة يرث من currentColor ليتأثر بـ text-dark / text-light */
.icon-xl svg,
.icon-lg svg {
  fill: currentColor; /* للأيقونات التي تستخدم fill */
  stroke: currentColor; /* للأيقونات التي تستخدم stroke */
}
</style>
