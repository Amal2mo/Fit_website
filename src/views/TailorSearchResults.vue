<template>
  <div class="search-results-page">
    <b-container>
      <h1>Search Results</h1>
      <p v-if="searchQuery" class="search-term">
        Showing results for: <strong>"{{ searchQuery }}"</strong>
      </p>

      <div v-if="results.length > 0" class="results-grid mt-4">
        <div v-for="tailor in results" :key="tailor.id" class="tailor-card">
          <router-link
            :to="{
              name: 'TailorDetails',
              params: { tailorName: tailor.urlName },
            }"
          >
            <img :src="tailor.image" :alt="tailor.name" class="tailor-image" />
            <div class="tailor-info">
              <h3>{{ tailor.name }}</h3>
              <p>{{ tailor.quote }}</p>
            </div>
          </router-link>
        </div>
      </div>
      <div v-else class="no-results mt-4">
        <p>No tailors found matching your search.</p>
      </div>
    </b-container>
  </div>
</template>

<script>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useTailorStore } from "@/stores/tailors";

export default {
  name: "TailorSearchResults",
  setup() {
    const route = useRoute();
    const tailorStore = useTailorStore();

    const searchQuery = computed(() => route.query.q || "");

    // فلترة النتائج بناءً على كلمة البحث من الـ Store
    const results = computed(() => {
      return tailorStore.searchTailors(searchQuery.value);
    });

    return {
      searchQuery,
      results,
    };
  },
};
</script>

<style scoped>
.search-results-page {
  padding: 40px 15px;
  min-height: 60vh;
  background-color: #fdf5f5;
}
.search-term {
  font-size: 1.2rem;
  color: #555;
}
.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
}
.tailor-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.tailor-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}
.tailor-card a {
  text-decoration: none;
  color: inherit;
}
.tailor-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.tailor-info {
  padding: 20px;
}
.tailor-info h3 {
  margin: 0 0 10px 0;
  font-family: "Playfair Display", serif;
}
.tailor-info p {
  font-size: 0.9rem;
  color: #666;
  font-style: italic;
}
.no-results {
  text-align: center;
  padding: 50px;
  font-size: 1.2rem;
  color: #777;
}
</style>
