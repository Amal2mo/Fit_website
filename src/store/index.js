import { createStore } from "vuex";

export default createStore({
  state: {
    cartItems: [],
  },
  mutations: {
    addToCart(state, payload) {
      const existingItem = state.cartItems.find(
        (item) =>
          item.id === payload.id && item.selectedSize === payload.selectedSize
      );

      if (existingItem) {
        existingItem.quantity += payload.quantity;
      } else {
        state.cartItems.push(payload);
      }
    },
  },
  actions: {
    addToCart({ commit }, payload) {
      commit("addToCart", payload);
    },
  },
  getters: {
    cartItemCount: (state) => {
      return state.cartItems.length;
    },
  },
});
