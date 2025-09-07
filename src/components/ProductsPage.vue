<template>
  <div class="products-page">
    <b-container>
      <div class="hero-banner my-5">
        <img :src="bannerImage" alt="Collection Banner" class="hero-image" />
        <div class="hero-overlay">
          <h1 class="hero-title">
            {{ tailorInfo.name }}'s {{ category }} Collection
          </h1>
          <p class="hero-subtitle">30%-50% OFF</p>
        </div>
      </div>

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

      <b-row v-if="filteredProducts.length > 0">
        <b-col
          v-for="product in filteredProducts"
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
              <p v-if="product.colors" class="product-colors">
                {{ product.colors }} color{{ product.colors > 1 ? "s" : "" }}
              </p>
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

      <div class="text-center my-5">
        <p class="showing-results">
          Showing {{ filteredProducts.length }} of
          {{ allProductsForCategory.length }} items
        </p>
        <b-button variant="light" class="load-more-btn"
          >Load more products</b-button
        >
      </div>
    </b-container>
  </div>
</template>

<script>
import { db } from "@/db.js";

export default {
  name: "TailorProductsPage",
  props: {
    tailorName: { type: String, required: true },
    category: { type: String, required: true },
  },
  data() {
    return {
      activeSubCategory: "all",
    };
  },
  computed: {
    tailorInfo() {
      return db.tailors[this.tailorName] || {};
    },
    bannerImage() {
      const bannerName = db.banners[this.category.toLowerCase()];
      if (!bannerName) return "";
      try {
        return require(`@/assets/${bannerName}`);
      } catch (e) {
        return "";
      }
    },
    subCategories() {
      return this.tailorInfo.subCategories?.[this.category.toLowerCase()] || [];
    },
    allProductsForCategory() {
      const productsData =
        this.tailorInfo.products?.[this.category.toLowerCase()] || [];
      return productsData.map((product) => {
        const loadedImages = product.images.map((imageName) => {
          try {
            return require(`@/assets/products/${imageName}`);
          } catch (e) {
            return "";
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
  },
  methods: {
    nextImage(product) {
      product.currentImageIndex =
        (product.currentImageIndex + 1) % product.loadedImages.length;
    },
    prevImage(product) {
      product.currentImageIndex =
        (product.currentImageIndex - 1 + product.loadedImages.length) %
        product.loadedImages.length;
    },
  },
  watch: {
    tailorName() {
      this.activeSubCategory = "all";
    },
    category() {
      this.activeSubCategory = "all";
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

.product-card-wrapper {
  text-align: left;
}
.product-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
}
.product-image-container {
  width: 100%;
  padding-top: 125%;
  position: relative;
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
  background-color: rgba(255, 255, 255, 0.7);
  border: none;
  font-size: 18px;
  padding: 8px 12px;
  z-index: 10;
  cursor: pointer;
  border-radius: 50%;
}
.arrow.prev {
  left: 10px;
}
.arrow.next {
  right: 10px;
}

.product-info-footer {
  padding: 15px 5px;
}
.product-name {
  font-size: 0.9rem;
  font-weight: 500;
  color: #333;
  text-transform: uppercase;
  margin: 0 0 5px 0;
}
.product-colors {
  font-size: 0.8rem;
  color: #777;
  margin: 0;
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

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
