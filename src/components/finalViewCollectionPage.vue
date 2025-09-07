<template>
  <b-container fluid class="py-5 bg-light min-vh-100">
    <b-row class="text-center mb-5">
      <b-col>
        <h1 class="display-4 font-weight-bold text-dark">
          Discover Our Collection
        </h1>
        <p class="lead text-muted">
          Find your perfect style among our curated selection of shirts.
        </p>
      </b-col>
    </b-row>

    <b-row>
      <b-col lg="3">
        <FilterSection @filter-changed="applyFilters" />
      </b-col>

      <b-col lg="9">
        <b-row>
          <b-col
            v-for="product in filteredProducts"
            :key="product.id"
            cols="12"
            md="6"
            lg="4"
            class="mb-4"
          >
            <ProductCard :product="product" />
          </b-col>
        </b-row>
      </b-col>
    </b-row>

    <b-row class="text-center mt-5 p-4 bg-white rounded shadow-sm">
      <b-col>
        <h2 class="h3 font-weight-bold text-dark mb-2">
          Quality and Craftsmanship
        </h2>
        <p class="text-muted">
          Each shirt is made with the finest materials and attention to detail,
          ensuring a perfect fit and long-lasting quality.
        </p>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import ProductCard from "@/components/ProductCard.vue";
import FilterSection from "@/components/FilterSection.vue";

export default {
  name: "finalViewCollectionPage",
  components: {
    ProductCard,
    FilterSection,
  },
  data() {
    return {
      products: [],
      filters: {
        color: null,
        category: null,
      },
    };
  },
  computed: {
    filteredProducts() {
      return this.products.filter((product) => {
        const matchesColor =
          !this.filters.color ||
          product.color.toLowerCase() === this.filters.color.toLowerCase();
        const matchesCategory =
          !this.filters.category ||
          product.category.toLowerCase() ===
            this.filters.category.toLowerCase();
        return matchesColor && matchesCategory;
      });
    },
  },
  created() {
    this.fetchProducts();
  },
  methods: {
    fetchProducts() {
      // Dummy data, replace with a real API call later
      this.products = [
        {
          id: 1,
          name: "Classic White Shirt",
          description: "A timeless classic for any occasion.",
          price: "50$",
          image:
            "https://images.tailorstore.com/YToxOntzOjU6IndpZHRoIjtpOjcyMDt9/images%252Fcatalog%252F2452764_0.jpg",
          color: "White",
          category: "Soild",
        },
        {
          id: 2,
          name: "Navy Blue Polo",
          description: "Perfect for a casual day out.",
          price: "45$",
          image: "",
          color: "Blue",
          category: "Casual",
        },
        {
          id: 3,
          name: "Striped Dress Shirt",
          description: "Elevate your business look.",
          price: "60$",
          image:
            "https://static.zara.net/assets/public/61e6/2fae/59ce470cbd02/af5be5dbc990/05555119922-p/05555119922-p.jpg?ts=1750953792212&w=750",
          color: "Gray",
          category: "Striped",
        },
        {
          id: 4,
          name: "Green Henley",
          description: "Stylish and comfortable.",
          price: "40$",
          image: "https://via.placeholder.com/400x400/008000",
          color: "Green",
          category: "Casual",
        },
        {
          id: 5,
          name: "Red Plaid Flannel",
          description: "Cozy and rustic.",
          price: "55$",
          image: "https://via.placeholder.com/400x400/FF0000",
          color: "Red",
          category: "Casual",
        },
        {
          id: 6,
          name: "Black Oxford Shirt",
          description: "A versatile staple.",
          price: "50$",
          image:
            "https://dstoreegypt.com/cdn/shop/files/np-196820-k10k109891-black-0.jpg?v=1750726897",
          color: "Black",
          category: "Solid",
        },
        {
          id: 7,
          name: "Sky Blue Shirt",
          description: "Lightweight and breathable.",
          price: "48$",
          image:
            "https://images.tailorstore.com/YToxOntzOjU6IndpZHRoIjtpOjcyMDt9/images%252Fcatalog%252F2452753_2.jpg",
          color: "Blue",
          category: "Solid",
        },
        {
          id: 8,
          name: "Yellow T-Shirt",
          description: "Bright and cheerful.",
          price: "25$",
          image: "https://via.placeholder.com/400x400/FFFF00",
          color: "Yellow",
          category: "Casual",
        },
        {
          id: 9,
          name: "Burgundy Shirt",
          description: "Rich color, great texture.",
          price: "52$",
          image: "https://via.placeholder.com/400x400/800020",
          color: "Red",
          category: "Solid",
        },
        {
          id: 10,
          name: "White Polo Shirt",
          description: "Classic polo style.",
          price: "45$",
          image:
            "https://images.asos-media.com/products/asos-design-essentials-polo-in-white-pique/205910677-1-white?$n_640w$&wid=513&fit=constrain",
          color: "White",
          category: "Casual",
        },
        {
          id: 11,
          name: "Charcoal Gray Shirt",
          description: "Modern and sleek.",
          price: "58$",
          image: "https://via.placeholder.com/400x400/36454F",
          color: "Gray",
          category: "Solid",
        },
        {
          id: 12,
          name: "Olive Green Shirt",
          description: "Earthy tones, great for outdoors.",
          price: "49$",
          image: "https://via.placeholder.com/400x400/556B2F",
          color: "Green",
          category: "Casual",
        },
        {
          id: 13,
          name: "Light Blue Dress Shirt",
          description: "A must-have for a professional look.",
          price: "55$",
          image: "https://via.placeholder.com/400x400/ADD8E6",
          color: "Blue",
          category: "Solid",
        },
        {
          id: 14,
          name: "Black Graphic Tee",
          description: "Express your style with a unique graphic.",
          price: "30$",
          image:
            "https://static.bershka.net/assets/public/db9d/6eef/871b4511879f/d9693eccd54f/02969696800-a4o/02969696800-a4o.jpg?ts=1745491440388&w=800",
          color: "Black",
          category: "Casual",
        },
        {
          id: 15,
          name: "Floral Pattern Shirt",
          description: "Stand out with a bold floral print.",
          price: "65$",
          image:
            "https://m.media-amazon.com/images/I/712CRZP75lL._AC_SY550_.jpg",
          color: "Multi",
          category: "Striped",
        },
      ];
    },
    applyFilters(newFilters) {
      this.filters = newFilters;
    },
  },
};
</script>

<style scoped>
/* Add any custom styles here if needed, but Bootstrap Vue handles most of it */
</style>
