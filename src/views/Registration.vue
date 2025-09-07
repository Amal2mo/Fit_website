<template>
  <Container class="bg-white pb-2">
    <!-- Header Section -->
    <div class="bg-white">
      <div class="container px-4 py-4 py-lg-5">
        <!-- Header Image -->
        <div class="mb-4 mb-lg-5">
          <img
            src="@/assets/thread-spools.jpg"
            alt="Thread spools"
            class="w-100 rounded-3 shadow-sm object-fit-cover aspect-22"
          />
        </div>

        <!-- Course Title -->
        <h1 class="display-5 fw-bold text-warning text-center mb-2 py-3">
          Italian Pattern course
        </h1>
        <p class="text-secondary fs-5 text-center">
          To register for the course, which costs 2000 EGP
        </p>
      </div>
    </div>

    <!-- Enrollment Form -->
    <Container>
      <form>
        <!-- Personal Details Section -->
        <div class="mb-5">
          <h2 class="h3 fw-bold text-warning mb-4">Enroll Now:</h2>

          <div class="row g-3 mb-3">
            <div class="col-12 col-md-6">
              <label class="form-label fw-medium text-secondary"
                >First Name</label
              >
              <input
                type="text"
                placeholder="Write your name"
                class="form-control form-control-lg"
              />
            </div>
            <div class="col-12 col-md-6">
              <label class="form-label fw-medium text-secondary"
                >Last Name</label
              >
              <input
                type="text"
                placeholder="Write your name"
                class="form-control form-control-lg"
              />
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label fw-medium text-secondary">Address</label>
            <input
              type="text"
              placeholder="Write your address"
              class="form-control form-control-lg"
            />
          </div>

          <div class="row g-3 mb-3">
            <div class="col-12 col-md-6">
              <label class="form-label fw-medium text-secondary">Country</label>
              <select class="form-select form-select-lg">
                <option value="egypt" selected>Egypt</option>
                <option value="usa">USA</option>
                <option value="uk">UK</option>
                <option value="canada">Canada</option>
              </select>
            </div>
            <div class="col-12 col-md-6">
              <label class="form-label fw-medium text-secondary">Email</label>
              <input
                type="email"
                placeholder="Write your email"
                class="form-control form-control-lg"
              />
            </div>
          </div>

          <div class="row g-3">
            <div class="col-12 col-md-6">
              <label class="form-label fw-medium text-secondary"
                >Password</label
              >
              <div class="position-relative">
                <input
                  :type="showPassword ? 'text' : 'password'"
                  v-model="password"
                  placeholder="Enter your password"
                  class="form-control form-control-lg pe-5"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="btn btn-link p-0 position-absolute top-50 end-0 translate-middle-y me-3"
                  aria-label="Toggle password visibility"
                >
                  <svg
                    v-if="showPassword"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    class="text-secondary"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                    />
                  </svg>
                  <svg
                    v-else
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    class="text-secondary"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div class="col-12 col-md-6">
              <label class="form-label fw-medium text-secondary"
                >Password Confirmation</label
              >
              <div class="position-relative">
                <input
                  :type="showPasswordConfirm ? 'text' : 'password'"
                  v-model="passwordConfirm"
                  placeholder="Confirm your password"
                  class="form-control form-control-lg pe-5"
                />
                <button
                  type="button"
                  @click="showPasswordConfirm = !showPasswordConfirm"
                  class="btn btn-link p-0 position-absolute top-50 end-0 translate-middle-y me-3"
                  aria-label="Toggle password confirmation visibility"
                >
                  <svg
                    v-if="showPasswordConfirm"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    class="text-secondary"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                    />
                  </svg>
                  <svg
                    v-else
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    class="text-secondary"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Payment Method Section -->
        <div class="mb-5">
          <h2 class="h3 fw-bold text-warning my-4">Select Payment Method</h2>

          <div class="d-flex flex-wrap align-items-center gap-4 mb-4">
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="payment"
                value="credit-card"
                id="pm1"
                checked
              />
              <label class="form-check-label fw-medium text-secondary" for="pm1"
                >Credit Card</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="payment"
                value="paypal"
                id="pm2"
              />
              <label class="form-check-label fw-medium text-secondary" for="pm2"
                >PayPal</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="payment"
                value="in-school"
                id="pm3"
              />
              <label class="form-check-label fw-medium text-secondary" for="pm3"
                >In school</label
              >
            </div>
          </div>

          <!-- Credit Card Details -->
          <div class="bg-light p-4 rounded-3">
            <div class="row g-3 mb-3">
              <div class="col-12 col-md-6">
                <label class="form-label fw-medium text-secondary"
                  >Card Number</label
                >
                <div class="position-relative">
                  <input
                    :type="showCardNumber ? 'text' : 'password'"
                    v-model="cardNumber"
                    placeholder="Enter card number"
                    class="form-control form-control-lg pe-5"
                  />
                  <button
                    type="button"
                    @click="showCardNumber = !showCardNumber"
                    class="btn btn-link p-0 position-absolute top-50 end-0 translate-middle-y me-3"
                    aria-label="Toggle card number visibility"
                  >
                    <svg
                      v-if="showCardNumber"
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      class="text-secondary"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                      />
                    </svg>
                    <svg
                      v-else
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      class="text-secondary"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label fw-medium text-secondary"
                  >Expiration Date</label
                >
                <input
                  type="text"
                  placeholder="MM/YY"
                  class="form-control form-control-lg"
                />
              </div>
            </div>

            <div class="row g-3">
              <div class="col-12 col-md-6">
                <label class="form-label fw-medium text-secondary"
                  >Security Code</label
                >
                <input
                  type="text"
                  placeholder="CVC"
                  class="form-control form-control-lg"
                />
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label fw-medium text-secondary"
                  >Country</label
                >
                <select class="form-select form-select-lg">
                  <option value="egypt" selected>Egypt</option>
                  <option value="usa">USA</option>
                  <option value="uk">UK</option>
                  <option value="canada">Canada</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary and Submit -->
        <div
          class="d-flex flex-column flex-md-row justify-content-between align-items-start"
        >
          <div class="text-end mb-3 mb-md-0">
            <span class="text-secondary fs-4 fw-semibold">Total Price: </span>
            <span class="fs-4 fw-bold text-warning">2000 EGP</span>
          </div>
          <button
            type="submit"
            class="btn btn-brown btn-lg fw-semibold px-4 mt-2"
          >
            Confirm Enrollment
          </button>
        </div>
      </form>
    </Container>
  </Container>
</template>

<script>
import Container from "@/components/base/Container.vue";

export default {
  name: "RegistrationPage",
  components: {
    Container,
  },
  data() {
    return {
      // Password visibility states
      showPassword: false,
      showPasswordConfirm: false,
      showCardNumber: false,
      // Form data
      password: "",
      passwordConfirm: "",
      cardNumber: "",
    };
  },
};
</script>

<style scoped>
.object-fit-cover {
  object-fit: cover;
}
.aspect-22 {
  aspect-ratio: 2.2 / 1;
}

.btn-brown {
  --bs-btn-bg: #5d3500;
  --bs-btn-border-color: #5d3500;
  --bs-btn-hover-bg: #4b2a00;
  --bs-btn-hover-border-color: #4b2a00;
  --bs-btn-active-bg: #3f2300;
  --bs-btn-active-border-color: #3f2300;
  --bs-btn-color: #fff;
  --bs-btn-hover-color: #fff;
}
</style>
