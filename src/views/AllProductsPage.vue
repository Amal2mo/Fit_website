<template>
  <div class="products-page">
    <b-container>
      <div class="hero-banner my-5">
        <img :src="bannerImage" alt="Collection Banner" class="hero-image" />
        <div class="hero-overlay">
          <h1 class="hero-title">The {{ category }} Collection</h1>
          <p class="hero-subtitle">Discover Styles from All Our Designers</p>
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
          v-for="subCat in availableSubCategories"
          :key="subCat"
          variant="outline-secondary"
          class="filter-btn"
          @click="activeSubCategory = subCat"
          :class="{ active: activeSubCategory === subCat }"
          >{{ subCat }}</b-button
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
          <div class="product-card">
            <div
              class="product-image-container"
              @mouseover="product.isHovered = true"
              @mouseleave="product.isHovered = false"
            >
              <router-link
                :to="{
                  name: 'ProductDetails',
                  params: { productId: product.id },
                }"
              >
                <img
                  :src="product.loadedImages[0]"
                  :alt="product.name"
                  class="product-image"
                />
              </router-link>
              <b-button
                variant="dark"
                size="sm"
                class="add-to-cart-btn"
                v-if="product.isHovered"
                @click="handleAddToCart(product)"
              >
                Add to Cart
              </b-button>
            </div>
            <div class="product-info-footer">
              <p class="product-name">{{ product.name }}</p>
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
    </b-container>
  </div>
</template>

<script>
import { computed, ref } from "vue";
import { db } from "@/db.js";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";

export default {
  name: "AllProductsPage",
  props: {
    category: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const cartStore = useCartStore();
    const authStore = useAuthStore();
    const activeSubCategory = ref("all");

    const allProductsForCategory = computed(() => {
      let products = [];
      for (const tailorKey in db.tailors) {
        const tailor = db.tailors[tailorKey];
        const categoryProducts = tailor.products[props.category] || [];

        const productsWithLoadedImages = categoryProducts.map((p) => ({
          ...p,
          loadedImages: (p.images || []).map((imgName) => {
            try {
              return require(`@/assets/products/${imgName}`);
            } catch (e) {
              return "https://via.placeholder.com/400x500.png?text=Img+Error";
            }
          }),
          isHovered: false,
        }));
        products = products.concat(productsWithLoadedImages);
      }
      return products;
    });

    const availableSubCategories = computed(() => {
      const subCategoriesSet = new Set();
      for (const tailorKey in db.tailors) {
        const tailor = db.tailors[tailorKey];
        const subCats = tailor.subCategories[props.category] || [];
        subCats.forEach((cat) => subCategoriesSet.add(cat));
      }
      return Array.from(subCategoriesSet);
    });

    const filteredProducts = computed(() => {
      if (activeSubCategory.value === "all") {
        return allProductsForCategory.value;
      }
      return allProductsForCategory.value.filter(
        (p) => p.subCategory === activeSubCategory.value
      );
    });

    const handleAddToCart = (product) => {
      const productToAdd = { ...product, quantity: 1, selectedSize: "M" };
      const userEmail = authStore.user ? authStore.user.email : null;
      cartStore.addProduct(productToAdd, userEmail);
    };

    const bannerImage = computed(() => {
      const bannerName = db.banners?.[props.category.toLowerCase()];
      if (!bannerName) return "https://via.placeholder.com/1200x450";
      try {
        return require(`@/assets/${bannerName}`);
      } catch (e) {
        return "https://via.placeholder.com/1200x450";
      }
    });

    return {
      activeSubCategory,
      availableSubCategories,
      filteredProducts,
      handleAddToCart,
      bannerImage,
    };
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
}
.add-to-cart-btn {
  position: absolute;
  bottom: -50px;
  left: 50%;
  transform: translateX(-50%);
  background-color: #333;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 20px;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.3s ease, bottom 0.3s ease;
  z-index: 10;
}
.product-image-container:hover .add-to-cart-btn {
  opacity: 1;
  bottom: 15px;
}
.product-info-footer {
  padding: 15px;
}
.product-name {
  font-size: 1rem;
  font-weight: 500;
  color: #333;
  text-transform: capitalize;
  margin: 0;
}
.no-products-message {
  font-size: 1.2rem;
  color: #777;
}
</style>
