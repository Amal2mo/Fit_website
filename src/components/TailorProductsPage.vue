<template>
  <div class="products-page">
    <b-container>
      <div class="hero-banner my-5">
        <img :src="bannerImage" alt="Collection Banner" class="hero-image" />
        <div class="hero-overlay">
          <h1 v-if="tailorInfo.name" class="hero-title">
            {{ tailorInfo.name }}'s {{ category }} Collection
          </h1>
          <p class="hero-subtitle">30%-50% OFF</p>
        </div>
      </div>

      <!-- Filters Section -->
      <div class="filters-section my-4 text-center">
        <b-button
          variant="outline-secondary"
          class="filter-btn"
          @click="activeSubCategory = 'all'"
          :class="{ active: activeSubCategory === 'all' }"
          >View All</b-button
        >
        <b-button
          v-for="cat in subCategories"
          :key="cat"
          variant="outline-secondary"
          class="filter-btn"
          @click="activeSubCategory = cat"
          :class="{ active: activeSubCategory === cat }"
          >{{ cat }}</b-button
        >
      </div>

      <b-row v-if="displayedProducts.length > 0">
        <b-col
          v-for="product in displayedProducts"
          :key="product.id"
          lg="4"
          md="6"
          class="mb-5"
        >
          <div class="product-card-wrapper">
            <router-link
              :to="{
                name: 'ProductDetails',
                params: { productId: product.id },
              }"
              class="product-card-link"
              @mouseover="product.isHovered = true"
              @mouseleave="product.isHovered = false"
            >
              <div class="product-image-container">
                <img
                  :src="product.loadedImages[product.currentImageIndex]"
                  :alt="product.name"
                  class="product-image"
                />
                <transition name="fade">
                  <div v-if="product.isHovered && product.images.length > 1">
                    <button
                      class="arrow prev"
                      @click.prevent="prevImage(product)"
                    >
                      &#10094;
                    </button>
                    <button
                      class="arrow next"
                      @click.prevent="nextImage(product)"
                    >
                      &#10095;
                    </button>
                  </div>
                </transition>
              </div>
            </router-link>
            <div class="product-info-footer">
              <p class="product-name">{{ product.name }}</p>
              <div class="product-meta">
                <p class="product-price" v-if="product.price">
                  ${{ product.price.toFixed(2) }}
                </p>
                <b-button
                  variant="dark"
                  size="sm"
                  class="add-to-cart-btn"
                  @click="addToCart(product)"
                >
                  Add to Cart
                </b-button>
              </div>
            </div>
          </div>
        </b-col>
      </b-row>

      <b-row v-else>
        <b-col class="text-center my-5">
          <p class="no-products-message">
            No products found for this category.
          </p>
        </b-col>
      </b-row>

      <div class="text-center my-5" v-if="filteredProducts.length > 0">
        <p class="showing-results">
          Showing {{ displayedProducts.length }} of
          {{ filteredProducts.length }} items
        </p>
        <b-button
          v-if="hasMoreProducts"
          variant="light"
          class="load-more-btn"
          @click="loadMore"
        >
          Load More Products
        </b-button>
      </div>
    </b-container>
  </div>
</template>

<script>
import { db } from "@/db.js";
import { useTailorStore } from "@/stores/tailors";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";

export default {
  name: "TailorProductsPage",
  props: {
    tailorName: { type: String, required: true },
    category: { type: String, required: true },
  },
  setup() {
    const cartStore = useCartStore();
    const authStore = useAuthStore();
    const tailorStore = useTailorStore();
    return { cartStore, authStore, tailorStore };
  },
  data() {
    return {
      activeSubCategory: "all",
      initialItems: 10,
      loadMoreStep: 3,
      currentDisplayedCount: 9,
    };
  },
  computed: {
    tailorInfo() {
      const tailorData = this.tailorStore.findTailorByName(this.tailorName);
      if (tailorData) {
        return tailorData;
      }
      return { name: this.tailorName };
    },
    bannerImage() {
      const bannerName = db.banners?.[this.category.toLowerCase()];
      if (!bannerName) return "https://via.placeholder.com/1200x450";
      try {
        return require(`@/assets/${bannerName}`);
      } catch (e) {
        return "https://via.placeholder.com/1200x450";
      }
    },
    subCategories() {
      const tailorDataFromDb = db.tailors[this.tailorName] || {};
      return (
        tailorDataFromDb.subCategories?.[this.category.toLowerCase()] || []
      );
    },
    allProductsForCategory() {
      const tailorDataFromDb = db.tailors[this.tailorName] || {};
      const productsData =
        tailorDataFromDb.products?.[this.category.toLowerCase()] || [];
      return productsData.map((product) => {
        const loadedImages = (product.images || []).map((imageName) => {
          try {
            if (!imageName) throw new Error("Image name is empty.");
            return require(`@/assets/products/${imageName}`);
          } catch (e) {
            return "https://via.placeholder.com/400x500.png?text=Image+Error";
          }
        });
        return {
          ...product,
          loadedImages,
          currentImageIndex: 0,
          isHovered: false,
        };
      });
    },
    filteredProducts() {
      if (this.activeSubCategory === "all") {
        return this.allProductsForCategory;
      }
      return this.allProductsForCategory.filter(
        (p) => p.subCategory === this.activeSubCategory
      );
    },
    displayedProducts() {
      return this.filteredProducts.slice(0, this.currentDisplayedCount);
    },
    hasMoreProducts() {
      return this.currentDisplayedCount < this.filteredProducts.length;
    },
  },
  methods: {
    loadMore() {
      this.currentDisplayedCount += this.loadMoreStep;
    },
    addToCart(product) {
      const productToAdd = {
        ...product,
        quantity: 1,
        selectedSize: "M",
      };
      const userEmail = this.authStore.user ? this.authStore.user.email : null;
      this.cartStore.addProduct(productToAdd, userEmail);
    },
    nextImage(product) {
      if (product.loadedImages.length > 1) {
        product.currentImageIndex =
          (product.currentImageIndex + 1) % product.loadedImages.length;
      }
    },
    prevImage(product) {
      if (product.loadedImages.length > 1) {
        product.currentImageIndex =
          (product.currentImageIndex - 1 + product.loadedImages.length) %
          product.loadedImages.length;
      }
    },
  },
  watch: {
    activeSubCategory() {
      this.currentDisplayedCount = this.initialItems;
    },
    tailorName() {
      this.activeSubCategory = "all";
      this.currentDisplayedCount = this.initialItems;
    },
    category() {
      this.activeSubCategory = "all";
      this.currentDisplayedCount = this.initialItems;
    },
  },
};
</script>

<style scoped>
.products-page {
  background-color: #ffffff;
  font-family: "Poppins", sans-serif;
}
.hero-banner {
  position: relative;
  border-radius: 15px;
  overflow: hidden;
  height: 450px;
}
.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background-color: #eee;
}
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  text-transform: capitalize;
}
.hero-title {
  font-size: 3rem;
  font-weight: 700;
}
.filters-section .filter-btn {
  margin: 5px;
  border-radius: 20px;
  padding: 8px 25px;
  border-color: #ccc;
  color: #555;
  background-color: transparent;
  transition: background-color 0.3s, color 0.3s;
}
.filters-section .filter-btn.active,
.filters-section .filter-btn:hover {
  background-color: #333;
  color: white;
  border-color: #333;
}
.product-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  transition: box-shadow 0.3s ease-in-out;
  text-align: left;
  display: flex;
  flex-direction: column;
  height: 100%;
}
.product-card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}
.product-image-container {
  position: relative;
  width: 100%;
  padding-top: 125%;
  background-color: #f8f9fa;
  overflow: hidden;
}
.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
}
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.9);
  border: none;
  color: #333;
  font-size: 18px;
  padding: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s, transform 0.2s;
}
.arrow:hover {
  background-color: white;
  transform: translateY(-50%) scale(1.1);
}
.arrow.prev {
  left: 12px;
}
.arrow.next {
  right: 12px;
}
.product-info-footer {
  padding: 15px;
  margin-top: auto;
}
.product-name {
  font-size: 1rem;
  font-weight: 500;
  color: #333;
  text-transform: capitalize;
  margin: 0 0 10px 0;
}
.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.product-price {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0;
}
.add-to-cart-btn {
  border-radius: 25px;
  padding: 6px 18px;
  font-size: 0.8rem;
  font-weight: 500;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
.showing-results {
  color: #777;
}
.load-more-btn {
  border: 1px solid #ccc;
  padding: 10px 30px;
}
.no-products-message {
  font-size: 1.2rem;
  color: #777;
}
</style>
