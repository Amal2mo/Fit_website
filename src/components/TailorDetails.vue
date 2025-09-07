<template>
  <div v-if="tailor" class="tailor-details-page py-5">
    <b-container>
      <b-row class="align-items-center">
        <b-col lg="6" class="text-center text-lg-left mb-4 mb-lg-0">
          <div class="tailor-image-card">
            <img
              :src="tailor.image"
              :alt="tailor.name"
              class="main-tailor-img"
            />
            <div class="tailor-info-box">
              <h2 class="tailor-name">{{ tailor.name }}</h2>
              <p class="tailor-quote">{{ tailor.quote }}</p>
            </div>
          </div>
        </b-col>

        <b-col lg="6" class="text-content">
          <h3 class="section-title">ABOUT ME</h3>
          <p class="section-description">{{ tailor.description }}</p>

          <h3 class="section-title mt-5">EXPERTISE</h3>
          <b-row>
            <b-col
              md="6"
              class="mt-3"
              v-for="skill in tailor.skills"
              :key="skill"
            >
              <div class="skill-item">
                <i class="bi bi-check-circle-fill"></i>
                <span>{{ skill }}</span>
              </div>
            </b-col>
          </b-row>
        </b-col>
      </b-row>

      <b-row class="mt-5">
        <b-col lg="6" class="mb-4">
          <router-link
            :to="{
              name: 'TailorProducts',
              params: { tailorName: tailor.urlName, category: 'men' },
            }"
            class="collection-card-link"
          >
            <div class="collection-card">
              <img
                src="@/assets/men_sec.png"
                alt="Men's Collection"
                class="collection-img"
              />
              <div class="collection-overlay">
                <h4 class="collection-title">MEN</h4>
                <p class="collection-subtitle">Let's Start Your Journey Boss</p>
              </div>
            </div>
          </router-link>
        </b-col>
        <b-col lg="6" class="mb-4">
          <router-link
            :to="{
              name: 'TailorProducts',
              params: { tailorName: tailor.urlName, category: 'women' },
            }"
            class="collection-card-link"
          >
            <div class="collection-card">
              <img
                src="@/assets/women_sec.webp"
                alt="Women's Collection"
                class="collection-img"
              />
              <div class="collection-overlay">
                <h4 class="collection-title">WOMEN</h4>
                <p class="collection-subtitle">
                  Let's Start Your Journey Our Beautiful Lady
                </p>
              </div>
            </div>
          </router-link>
        </b-col>
      </b-row>
    </b-container>
  </div>
  <div v-else class="text-center py-5">
    <h3>Tailor not found.</h3>
  </div>
</template>

<script>
export default {
  name: "TailorDetails",
  data() {
    return {
      tailor: null,
      allTailors: [
        {
          name: "Giorgio Armani",
          image: require("@/assets/giorgio.png"),
          urlName: "Giorgio Armani",
          quote:
            '"Hello, fashion enthusiast! Your journey to a perfect transformation begins right here."',
          description:
            " is an Italian fashion designer and a billionaire. He first gained renown working for Cerruti 1881. He formed his company, Armani, in 1975.",
          skills: [
            "Bespoke Suits",
            "Dress Shirts",
            "Alterations",
            "Fabric Selection",
          ],
        },
        {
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
    };
  },
  created() {
    const tailorName = this.$route.params.tailorName;
    this.tailor = this.allTailors.find((t) => t.urlName === tailorName);
  },
  mounted() {
    const loggedInUser = {
      name: "Manar Abdelmonem",
      email: "manarabdelmonem74@gmail.com",
    };

    if (!loggedInUser || !loggedInUser.email) {
      if (window.Tawk_API && window.Tawk_API.hideWidget) {
        window.Tawk_API.hideWidget();
      }
      return;
    }

    if (window.Tawk_API && window.Tawk_API.visitor) {
      return;
    }

    var Tawk_API = window.Tawk_API || {};

    Tawk_API.visitor = {
      name: loggedInUser.name,
      email: loggedInUser.email,
    };

    window.Tawk_API = Tawk_API;

    (function () {
      var s1 = document.createElement("script"),
        s0 = document.getElementsByTagName("script")[0];
      s1.async = true;
      s1.src = "https://embed.tawk.to/68a66e5cf5235a192606da03/1j351u74u";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");
      s0.parentNode.insertBefore(s1, s0);
    })();
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@400;500&display=swap");
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.7.2/font/bootstrap-icons.css");

.tailor-details-page {
  background-color: #3d2c21;
  color: #fdf5e6;
}

.tailor-image-card {
  position: relative;
  max-width: 400px;
  margin: 0 auto;
}

.main-tailor-img {
  width: 100%;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5);
}

.tailor-info-box {
  background-color: #e0c9a6;
  color: #3d2c21;
  padding: 20px;
  border-radius: 10px;
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
}

.tailor-name {
  font-family: "Playfair Display", serif;
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.tailor-quote {
  font-family: "Poppins", sans-serif;
  font-size: 1rem;
  font-style: italic;
  margin-bottom: 0;
}

.section-title {
  font-family: "Playfair Display", serif;
  font-size: 2.2rem;
  font-weight: 700;
  color: #fdf5e6;
  margin-top: 60px;
}

.section-description {
  font-family: "Poppins", sans-serif;
  font-size: 1.1rem;
  line-height: 1.8;
  margin-top: 20px;
}

.skill-item {
  font-family: "Poppins", sans-serif;
  font-size: 1rem;
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.skill-item .bi {
  color: #e0c9a6;
  margin-right: 10px;
  font-size: 1.2em;
}

.collection-card-link {
  display: block;
  text-decoration: none;
  transition: transform 0.3s ease;
}
.collection-card-link:hover {
  transform: translateY(-5px);
}

.collection-card {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.collection-img {
  width: 100%;
  height: auto;
  display: block;
}

.collection-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 20px;
  text-align: center;
}

.collection-title {
  font-family: "Playfair Display", serif;
  font-size: 2rem;
  font-weight: 700;
}

.collection-subtitle {
  font-family: "Poppins", sans-serif;
  font-size: 1rem;
}
</style>
