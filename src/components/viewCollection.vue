<template>
  <b-container fluid class="py-5 bg-light min-vh-100">
    <div v-if="product" class="bg-white rounded shadow-sm p-4 p-lg-5">
      <b-row>
        <b-col lg="6" class="mb-4 mb-lg-0">
          <b-img
            :src="product.image"
            :alt="product.name"
            fluid
            rounded
            class="w-100 h-auto object-fit-cover shadow-lg"
          ></b-img>
        </b-col>

        <b-col lg="6">
          <h1 class="display-4 font-weight-bold text-dark">
            {{ product.name }}
          </h1>
          <p class="h4 font-weight-bold text-primary mt-2">
            {{ product.price }}
          </p>
          <p class="text-muted mt-4 lead">{{ product.description }}</p>

          <div class="mt-4 mt-lg-5 space-y-4">
            <div>
              <h2 class="h5 font-weight-bold text-dark">Choose Collar</h2>
              <b-button-group class="mt-2">
                <b-button
                  v-for="collar in collars"
                  :key="collar"
                  @click="selectedCollar = collar"
                  :variant="
                    selectedCollar === collar ? 'primary' : 'outline-secondary'
                  "
                >
                  {{ collar }}
                </b-button>
              </b-button-group>
            </div>

            <div>
              <h2 class="h5 font-weight-bold text-dark">Sleeve Length</h2>
              <b-button-group class="mt-2">
                <b-button
                  v-for="sleeve in sleeves"
                  :key="sleeve"
                  @click="selectedSleeve = sleeve"
                  :variant="
                    selectedSleeve === sleeve ? 'primary' : 'outline-secondary'
                  "
                >
                  {{ sleeve }}
                </b-button>
              </b-button-group>
            </div>

            <div>
              <h2 class="h5 font-weight-bold text-dark">Select Size</h2>
              <b-form-select v-model="selectedSize" class="mt-2 w-100">
                <b-form-select-option :value="null" disabled
                  >Please select a size</b-form-select-option
                >
                <b-form-select-option
                  v-for="size in sizes"
                  :key="size"
                  :value="size"
                  >{{ size }}</b-form-select-option
                >
              </b-form-select>
            </div>
          </div>

          <div class="mt-4 mt-lg-5">
            <b-button block variant="dark" size="lg" class="font-weight-bold">
              Add to Cart
            </b-button>
          </div>
        </b-col>
      </b-row>
    </div>
    <div v-else class="text-center p-5">
      <p class="h3 text-muted">Product not found.</p>
    </div>
  </b-container>
</template>

<script>
export default {
  name: "ProductDetailsPage",
  data() {
    return {
      product: null,
      selectedCollar: "Classic",
      selectedSleeve: "Long",
      selectedSize: null,
      collars: ["Classic", "Cutaway", "Button-Down"],
      sleeves: ["Long", "Short"],
      sizes: ["S", "M", "L", "XL", "XXL"],
    };
  },
  created() {
    this.fetchProductDetails();
  },
  methods: {
    fetchProductDetails() {
      const productId = parseInt(this.$route.params.productId);
      const dummyProducts = [
        {
          id: 1,
          name: "Classic White Shirt",
          description:
            "A timeless classic for any occasion. Made from 100% premium cotton for ultimate comfort and durability.",
          price: "50$",
          image: require("../assets/classic-white-shirt.jpg"),
          color: "White",
          category: "Formal",
        },
        {
          id: 2,
          name: "Navy Blue Polo",
          description:
            "Perfect for a casual day out. Features a soft-touch fabric and a classic fit that moves with you.",
          price: "45$",
          image: require("../assets/navy-blue-polo.jpg"),
          color: "Blue",
          category: "Casual",
        },
        {
          id: 3,
          name: "Striped Dress Shirt",
          description:
            "Elevate your business look with this sophisticated striped shirt. Its slim fit design offers a modern silhouette.",
          price: "60$",
          image: "https://via.placeholder.com/800x800/808080",
          color: "Gray",
          category: "Formal",
        },
        {
          id: 4,
          name: "Green Henley",
          description:
            "Stylish and comfortable, this henley is a versatile piece for your wardrobe. Ideal for layering or wearing on its own.",
          price: "40$",
          image: "https://via.placeholder.com/800x800/008000",
          color: "Green",
          category: "Casual",
        },
        {
          id: 5,
          name: "Red Plaid Flannel",
          description:
            "Cozy and rustic, this flannel shirt is perfect for cooler weather. Crafted from brushed cotton for extra softness.",
          price: "55$",
          image: "https://via.placeholder.com/800x800/FF0000",
          color: "Red",
          category: "Casual",
        },
        {
          id: 6,
          name: "Black Oxford Shirt",
          description:
            "A versatile staple that belongs in every closet. The Oxford weave provides a durable yet breathable fabric.",
          price: "50$",
          image: "https://via.placeholder.com/800x800/000",
          color: "Black",
          category: "Formal",
        },
        {
          id: 7,
          name: "Sky Blue Shirt",
          description:
            "Lightweight and breathable, ideal for warm weather or business trips. The subtle texture adds a touch of sophistication.",
          price: "48$",
          image: "https://via.placeholder.com/800x800/87CEEB",
          color: "Blue",
          category: "Formal",
        },
        {
          id: 8,
          name: "Yellow T-Shirt",
          description:
            "Bright and cheerful, this tee is a great way to add a pop of color to your outfit. Made from a comfortable cotton blend.",
          price: "25$",
          image: "https://via.placeholder.com/800x800/FFFF00",
          color: "Yellow",
          category: "Casual",
        },
        {
          id: 9,
          name: "Burgundy Shirt",
          description:
            "Rich color, great texture. This shirt is perfect for a stylish evening look or a sophisticated casual event.",
          price: "52$",
          image: "https://via.placeholder.com/800x800/800020",
          color: "Red",
          category: "Formal",
        },
        {
          id: 10,
          name: "White Polo Shirt",
          description:
            "Classic polo style with a modern fit. The pique knit fabric is soft and breathable, great for everyday wear.",
          price: "45$",
          image: "https://via.placeholder.com/800x800/FFFFFF",
          color: "White",
          category: "Casual",
        },
        {
          id: 11,
          name: "Charcoal Gray Shirt",
          description:
            "Modern and sleek, this shirt offers a sharp look. Can be dressed up or down for any occasion.",
          price: "58$",
          image: "https://via.placeholder.com/800x800/36454F",
          color: "Gray",
          category: "Formal",
        },
        {
          id: 12,
          name: "Olive Green Shirt",
          description:
            "Earthy tones, great for outdoors. The rugged yet refined look makes it a versatile choice.",
          price: "49$",
          image: "https://via.placeholder.com/800x800/556B2F",
          color: "Green",
          category: "Casual",
        },
        {
          id: 13,
          name: "Light Blue Dress Shirt",
          description:
            "A must-have for a professional look. This shirt provides a clean and crisp finish.",
          price: "55$",
          image: "https://via.placeholder.com/800x800/ADD8E6",
          color: "Blue",
          category: "Formal",
        },
        {
          id: 14,
          name: "Black Graphic Tee",
          description:
            "Express your style with a unique graphic. Made for comfort and durability.",
          price: "30$",
          image: "https://via.placeholder.com/800x800/000000",
          color: "Black",
          category: "Casual",
        },
        {
          id: 15,
          name: "Floral Pattern Shirt",
          description:
            "Stand out with a bold floral print. A perfect statement piece for your casual collection.",
          price: "65$",
          image: "https://via.placeholder.com/800x800/FFC0CB",
          color: "Multi",
          category: "Casual",
        },
        {
          id: 16,
          name: "Red Checked Shirt",
          description:
            "A classic red checked shirt, perfect for a casual yet stylish look. Made from a comfortable and durable cotton blend.",
          price: "55$",
          image: "https://via.placeholder.com/800x800/8B0000",
          color: "Red",
          category: "Checked",
        },
        {
          id: 17,
          name: "Blue Checked Flannel",
          description:
            "Stay warm and fashionable with this blue checked flannel. Ideal for a cozy outdoor feel.",
          price: "60$",
          image: "https://via.placeholder.com/800x800/0000FF",
          color: "Blue",
          category: "Checked",
        },
      ];

      this.product = dummyProducts.find((p) => p.id === productId);
    },
  },
};
</script>

<style scoped>
.space-y-4 > *:not(:first-child) {
  margin-top: 1.5rem !important;
}
.space-y-5 > *:not(:first-child) {
  margin-top: 3rem !important;
}
</style>
