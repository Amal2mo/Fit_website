import { defineStore } from "pinia";

export const useTailorStore = defineStore("tailors", {
  state: () => ({
    allTailors: [
      {
        id: 1,
        name: "Giorgio Armani",
        image: require("@/assets/giorgio.png"),
        urlName: "giorgio-armani",
        quote:
          '"Hello, fashion enthusiast! Your journey to a perfect transformation begins right here."',
        description:
          "An Italian fashion designer and a billionaire. He first gained renown working for Cerruti 1881. He formed his company, Armani, in 1975.",
        skills: [
          "Bespoke Suits",
          "Dress Shirts",
          "Alterations",
          "Fabric Selection",
        ],
      },
      {
        id: 2,
        name: "Elie Saab",
        image: require("@/assets/Pic-Elie-Saab.jpg"),
        urlName: "elie-saab",
        quote: '"Crafting clothes is not just my job, it is my passion."',
        description:
          "Elie specializes in modern and contemporary fashion. He is always up-to-date with the latest trends and materials, bringing a fresh and stylish perspective to traditional tailoring.",
        skills: [
          "Modern Designs",
          "Casual Wear",
          "Pattern Making",
          "Fabric Innovation",
        ],
      },
      {
        id: 3,
        name: "Zuhair Murad",
        image: require("@/assets/zuhair.png"),
        urlName: "zuhair-murad",
        quote: '"Every stitch tells a story of elegance and precision."',
        description:
          "Zuhair Murad is renowned for his exquisite designs and meticulous craftsmanship, specializing in high-end fashion that blends traditional techniques with contemporary aesthetics.",
        skills: [
          "Haute Couture",
          "Bridal Wear",
          "Evening Gowns",
          "Custom Embellishments",
        ],
      },
    ],
  }),
  getters: {
    findTailorByName: (state) => (name) => {
      return state.allTailors.find((tailor) => tailor.urlName === name);
    },
    searchTailors: (state) => (query) => {
      if (!query) return [];
      const lowerCaseQuery = query.toLowerCase();
      return state.allTailors.filter((tailor) =>
        tailor.name.toLowerCase().includes(lowerCaseQuery)
      );
    },
  },
});
