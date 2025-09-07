<template>
  <div class="product-card">
    <router-link :to="'/product/' + product.id">
      <img :src="product.image" :alt="product.name" class="product-image" />
    </router-link>
    <div class="product-details">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-price">{{ product.price }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    product: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  padding: 1rem;
  text-align: center;
  border-radius: 8px;
}
.product-image {
  width: 100%;
  height: auto;
}
.product-name {
  font-size: 1.2rem;
  margin-top: 0.5rem;
}
.product-price {
  color: #555;
}
</style>
