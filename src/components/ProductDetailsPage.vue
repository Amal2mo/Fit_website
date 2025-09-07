<template>
  <div class="product-details-page py-5">
    <b-container v-if="product">
      <b-row>
        <b-col lg="7" class="mb-4">
          <div
            class="main-image-container"
            @mouseover="isHovering = true"
            @mouseleave="isHovering = false"
          >
            <img :src="activeImage" :alt="product.name" class="main-image" />
            <transition name="fade">
              <div v-if="isHovering" class="image-overlay">
                <p class="overlay-text">{{ product.name }}</p>
                <p class="overlay-colors" v-if="product.colors">
                  {{ product.colors }} colors available
                </p>
              </div>
            </transition>
            <button
              class="arrow prev"
              @click="prevImage"
              v-if="product.loadedImages.length > 1"
            >
              &#10094;
            </button>
            <button
              class="arrow next"
              @click="nextImage"
              v-if="product.loadedImages.length > 1"
            >
              &#10095;
            </button>
          </div>
          <div class="thumbnail-container mt-3">
            <img
              v-for="(img, index) in product.loadedImages"
              :key="index"
              :src="img"
              @click="setActiveImage(img)"
              class="thumbnail-img"
              :class="{ active: activeImage === img }"
            />
          </div>
        </b-col>

        <b-col lg="5">
          <div class="product-info-panel">
            <h1 class="product-title">{{ product.name }}</h1>
            <p class="product-price">EGP {{ product.price }}</p>
            <p class="product-description">{{ product.description }}</p>

            <div class="my-4">
              <h5 class="options-title">Size</h5>
              <b-form-radio-group
                v-model="selectedSize"
                :options="['S', 'M', 'L', 'XL']"
                buttons
                button-variant="outline-dark"
              ></b-form-radio-group>
            </div>

            <div class="my-4">
              <h5 class="options-title">Quantity</h5>
              <b-form-spinbutton
                v-model="quantity"
                min="1"
                max="10"
              ></b-form-spinbutton>
            </div>

            <b-button
              variant="dark"
              size="lg"
              class="w-100 mt-4"
              @click="addToCart"
            >
              <i class="bi bi-cart-plus"></i> Add to Cart
            </b-button>
          </div>
        </b-col>
      </b-row>
    </b-container>
    <div v-else class="text-center py-5">
      <h2>Product not found.</h2>
    </div>
  </div>
</template>

<script>
import { ref, watch, onMounted } from "vue";
import { db } from "@/db.js";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";

export default {
  name: "ProductDetailsPage",
  props: {
    productId: {
      type: [String, Number],
      required: true,
    },
  },
  setup(props) {
    const cartStore = useCartStore();
    const authStore = useAuthStore();

    const product = ref(null);
    const activeImage = ref(null);
    const selectedSize = ref("M");
    const quantity = ref(1);
    const isHovering = ref(false);
    const currentImageIndex = ref(0);

    const loadProductData = () => {
      const idToFind = parseInt(props.productId, 10);
      let foundProduct = null;

      for (const tailorKey in db.tailors) {
        const tailor = db.tailors[tailorKey];
        for (const categoryKey in tailor.products) {
          const products = tailor.products[categoryKey];
          foundProduct = products.find((p) => p.id === idToFind);
          if (foundProduct) break;
        }
        if (foundProduct) break;
      }

      if (foundProduct) {
        const loadedImages = (foundProduct.images || []).map((imgName) => {
          try {
            if (!imgName) throw new Error("Image name is empty.");
            return require(`@/assets/products/${imgName}`);
          } catch (e) {
            console.error(
              `Could not load image: "${imgName}". Using placeholder.`
            );
            return "https://via.placeholder.com/600x750.png?text=Image+Not+Found";
          }
        });

        product.value = {
          ...foundProduct,
          loadedImages,
        };

        if (product.value.loadedImages.length > 0) {
          currentImageIndex.value = 0;
          activeImage.value = product.value.loadedImages[0];
        } else {
          activeImage.value =
            "https://via.placeholder.com/600x750.png?text=No+Images";
        }
      } else {
        product.value = null;
      }
    };

    const setActiveImage = (image) => {
      activeImage.value = image;
      currentImageIndex.value = product.value.loadedImages.indexOf(image);
    };

    const prevImage = () => {
      if (product.value.loadedImages.length > 1) {
        currentImageIndex.value =
          (currentImageIndex.value - 1 + product.value.loadedImages.length) %
          product.value.loadedImages.length;
        activeImage.value = product.value.loadedImages[currentImageIndex.value];
      }
    };

    const nextImage = () => {
      if (product.value.loadedImages.length > 1) {
        currentImageIndex.value =
          (currentImageIndex.value + 1) % product.value.loadedImages.length;
        activeImage.value = product.value.loadedImages[currentImageIndex.value];
      }
    };

    const addToCart = () => {
      if (!selectedSize.value) {
        alert("Please select a size.");
        return;
      }
      const productToAdd = {
        ...product.value,
        quantity: quantity.value,
        selectedSize: selectedSize.value,
      };
      const userEmail = authStore.user ? authStore.user.email : null;
      cartStore.addProduct(productToAdd, userEmail);
    };

    watch(() => props.productId, loadProductData);
    onMounted(loadProductData);

    return {
      product,
      activeImage,
      selectedSize,
      quantity,
      isHovering,
      currentImageIndex,
      setActiveImage,
      prevImage,
      nextImage,
      addToCart,
    };
  },
};
</script>

<style scoped>
.product-details-page {
  background-color: #f8f9fa;
  font-family: "Poppins", sans-serif;
}
.main-image-container {
  position: relative;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
}
.main-image {
  width: 100%;
  height: auto;
  display: block;
  background-color: #eee;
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
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.thumbnail-container {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 5px;
}
.thumbnail-img {
  width: 80px;
  height: 100px;
  object-fit: cover;
  cursor: pointer;
  border: 2px solid transparent;
  border-radius: 4px;
  transition: border-color 0.3s;
  background-color: #eee;
}
.thumbnail-img:hover {
  border-color: #977158;
}
.thumbnail-img.active {
  border-color: #3d2c21;
}
.product-info-panel {
  padding: 20px;
}
.product-title {
  font-family: "Playfair Display", serif;
  font-size: 2.5rem;
}
.product-price {
  font-size: 1.8rem;
  color: #977158;
  font-weight: 600;
}
.product-description {
  margin-top: 20px;
  line-height: 1.7;
}
.options-title {
  font-size: 1rem;
  text-transform: uppercase;
  color: #6c757d;
}
.btn-outline-dark:not(:disabled):not(.disabled).active,
.btn-outline-dark:not(:disabled):not(.disabled):active,
.show > .btn-outline-dark.dropdown-toggle {
  background-color: #3d2c21;
  border-color: #3d2c21;
  color: white;
}
</style>
