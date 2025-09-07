<template>
  <b-card class="shadow-sm mb-4">
    <b-card-title class="h5 mb-3">Filter by:</b-card-title>
    <b-list-group flush>
      <b-list-group-item>
        <h6 class="font-weight-bold mb-2">Color</h6>
        <div class="d-flex flex-wrap gap-2">
          <b-button
            v-for="color in colors"
            :key="color"
            @click="selectFilter('color', color)"
            :class="{ 'border-primary': selectedFilters.color === color }"
            class="rounded-circle p-0"
            style="width: 30px; height: 30px; border: 2px solid #dee2e6"
            :style="{ backgroundColor: color.toLowerCase() }"
          >
          </b-button>
        </div>
      </b-list-group-item>
      <b-list-group-item>
        <h6 class="font-weight-bold mb-2">Category</h6>
        <div class="d-flex flex-wrap gap-2">
          <b-button
            v-for="category in categories"
            :key="category"
            @click="selectFilter('category', category)"
            :variant="
              selectedFilters.category === category
                ? 'primary'
                : 'outline-secondary'
            "
            class="rounded-pill small"
          >
            {{ category }}
          </b-button>
        </div>
      </b-list-group-item>
    </b-list-group>
  </b-card>
</template>

<script>
export default {
  data() {
    return {
      colors: ["Red", "Blue", "Green", "Black", "White"],
      categories: ["Striped", "Solid", "Sporty"],
      selectedFilters: {
        color: null,
        category: null,
      },
    };
  },
  methods: {
    selectFilter(type, value) {
      this.selectedFilters[type] =
        this.selectedFilters[type] === value ? null : value;
      this.$emit("filter-changed", this.selectedFilters);
    },
  },
};
</script>

<style scoped>
.gap-2 > * {
  margin: 0.25rem;
}
</style>
