<template>
  <div class="all-products-page py-5">
    <b-container>
      <h1 class="text-center mb-5">All Products</h1>
      <b-row>
        <b-col
          lg="4"
          md="6"
          sm="12"
          class="mb-4"
          v-for="product in allProducts"
          :key="product.id"
        >
          <div class="product-card">
            <router-link :to="`/product/${product.id}`">
              <div
                class="image-container"
                @mouseover="product.isHovered = true"
                @mouseleave="product.isHovered = false"
              >
                <img
                  :src="product.loadedImages[product.currentImageIndex]"
                  :alt="product.name"
                  class="product-image"
                />
                <transition name="fade">
                  <div v-if="product.isHovered" class="image-overlay">
                    <p class="overlay-text">{{ product.name }}</p>
                    <p class="overlay-colors">
                      {{ product.colors }} colors available
                    </p>
                  </div>
                </transition>
                <button
                  class="arrow prev"
                  @click.prevent="prevImage(product)"
                  v-if="product.loadedImages.length > 1"
                >
                  &#10094;
                </button>
                <button
                  class="arrow next"
                  @click.prevent="nextImage(product)"
                  v-if="product.loadedImages.length > 1"
                >
                  &#10095;
                </button>
              </div>
            </router-link>
            <div class="product-info mt-3">
              <h5 class="product-title">{{ product.name }}</h5>
              <p class="product-price">EGP {{ product.price }}</p>
            </div>
          </div>
        </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
import { db } from "@/db.js";
import { ref, onMounted } from "vue";

export default {
  name: "AllProducts",
  setup() {
    const allProducts = ref([]);

    const loadAllProducts = () => {
      const productsList = [];
      for (const tailorKey in db.tailors) {
        const tailor = db.tailors[tailorKey];
        for (const categoryKey in tailor.products) {
          const products = tailor.products[categoryKey];
          products.forEach((product) => {
            const loadedImages = product.images.map((imageName) => {
              try {
                // Ensure correct path and handle missing images
                return require(`@/assets/products/${imageName}`);
              } catch (e) {
                console.error(`Could not load image: ${imageName}`, e);
                return "https://via.placeholder.com/400x500.png?text=Image+Not+Found";
              }
            });

            productsList.push({
              ...product,
              loadedImages,
              currentImageIndex: 0,
              isHovered: false,
            });
          });
        }
      }
      allProducts.value = productsList;
    };

    const nextImage = (product) => {
      product.currentImageIndex =
        (product.currentImageIndex + 1) % product.loadedImages.length;
    };

    const prevImage = (product) => {
      product.currentImageIndex =
        (product.currentImageIndex - 1 + product.loadedImages.length) %
        product.loadedImages.length;
    };

    onMounted(loadAllProducts);

    return {
      allProducts,
      nextImage,
      prevImage,
    };
  },
};
</script>

<style scoped>
.product-card {
  position: relative;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
}
.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
.image-container {
  position: relative;
  overflow: hidden;
  cursor: pointer;
}
.product-image {
  width: 100%;
  height: auto;
  display: block;
}
.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
  color: white;
  padding: 20px 15px;
  text-align: center;
  transition: opacity 0.3s ease;
}
.overlay-text {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
  text-transform: capitalize;
}
.overlay-colors {
  font-size: 0.9rem;
  font-weight: 300;
  margin: 0;
  opacity: 0.8;
}
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(0, 0, 0, 0.5);
  border: none;
  color: white;
  font-size: 20px;
  padding: 10px;
  cursor: pointer;
  border-radius: 50%;
  transition: background-color 0.3s;
  z-index: 10;
}
.arrow:hover {
  background-color: rgba(0, 0, 0, 0.8);
}
.arrow.prev {
  left: 10px;
}
.arrow.next {
  right: 10px;
}
.product-info {
  text-align: center;
  padding: 15px 10px;
}
.product-title {
  font-family: "Poppins", sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  color: #3d2c21;
}
.product-price {
  font-size: 1.1rem;
  color: #977158;
  font-weight: 600;
}
</style>
