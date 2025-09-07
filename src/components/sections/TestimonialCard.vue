<template>
  <div
    class="card shadow-sm rounded-3 border-0"
    style="background-color: #f5f5dc"
  >
    <div class="card-body">
      <!-- Quote -->
      <p class="text-secondary fs-5 fst-italic mb-4" style="min-height: 8rem">
        “{{ quote }}”
      </p>

      <div class="d-flex align-items-center mt-3">
        <!-- Avatar -->
        <div class="me-3 flex-shrink-0">
          <img
            :src="avatar"
            :alt="name"
            class="rounded-circle"
            style="width: 48px; height: 48px; object-fit: cover"
          />
        </div>

        <!-- Name -->
        <div>
          <p class="fw-semibold text-dark mb-0">{{ name }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "TestimonialCard",
  props: {
    quote: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
  },
};
</script>
