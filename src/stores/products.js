// src/stores/products.js
import { defineStore } from "pinia";
import axios from "axios";

export const useProductsStore = defineStore("products", {
  state: () => ({
    allProducts: [],
    loading: false,
    error: null,
  }),
  actions: {
    async fetchAllProducts() {
      this.loading = true;
      try {
        // Fetch men's products
        const menResponse = await axios.get("http://your-api.com/men");
        // Fetch women's products
        const womenResponse = await axios.get("http://your-api.com/women");

        // Combine the two arrays into a single list
        this.allProducts = [...menResponse.data, ...womenResponse.data];
      } catch (err) {
        this.error =
          "Failed to fetch products. Please check the network connection and API URL.";
      } finally {
        this.loading = false;
      }
    },
  },
  getters: {
    getAllProducts: (state) => state.allProducts,
  },
});
