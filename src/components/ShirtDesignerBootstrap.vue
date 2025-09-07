<template>
  <div class="min-vh-100 p-4" style="background-color: #f8f9fa">
    <div class="container">
      <h1 class="text-center mb-5 display-4 fw-bold text-dark">
        Design Your Own Shirt
      </h1>

      <div class="row g-4">
        <div class="col-lg-8">
          <div class="card shadow-lg">
            <div class="card-body p-4">
              <div
                class="position-relative d-flex justify-content-center align-items-center overflow-hidden"
              >
                <div
                  class="position-absolute top-0 end-0 d-flex flex-column gap-2 m-3"
                  style="z-index: 10"
                >
                  <button
                    @click="zoomIn"
                    class="btn btn-light border rounded-circle d-flex justify-content-center align-items-center"
                    style="width: 48px; height: 48px"
                  >
                    <i class="fas fa-search-plus"></i>
                  </button>
                  <button
                    @click="zoomOut"
                    class="btn btn-light border rounded-circle d-flex justify-content-center align-items-center"
                    style="width: 48px; height: 48px"
                  >
                    <i class="fas fa-search-minus"></i>
                  </button>
                </div>

                <div
                  class="position-relative transition-transform"
                  :style="{ transform: `scale(${zoomLevel})` }"
                >
                  <img
                    :src="currentShirtImage"
                    alt="Shirt"
                    class="position-relative"
                    style="z-index: 10; width: 384px; height: auto"
                  />

                  <img
                    :src="currentThreadImage"
                    alt="Thread"
                    class="position-absolute top-0 start-0"
                    style="z-index: 20; width: 384px; height: auto"
                  />

                  <img
                    :src="currentButtonImage"
                    alt="Buttons"
                    class="position-absolute top-0 start-0"
                    style="z-index: 30; width: 384px; height: auto"
                  />

                  <div
                    v-if="embroideryText"
                    class="position-absolute"
                    style="
                      z-index: 40;
                      top: 30%;
                      left: 53%;
                      transform: translate(-50%, -50%);
                    "
                    :style="{
                      fontFamily: 'Dancing Script, cursive',
                      fontSize: '18px',
                      fontWeight: 'bold',
                      color: embroideryTextColor,
                      textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                    }"
                  >
                    {{ embroideryText }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card shadow-lg">
            <div class="card-body p-4">
              <h2 class="card-title h4 mb-4 text-dark">Design Options</h2>

              <div class="mb-4">
                <button
                  @click="toggleShirtColors"
                  class="btn btn-link text-decoration-none d-flex justify-content-between align-items-center w-100 p-0 text-start"
                  style="color: #495057"
                >
                  <div class="d-flex align-items-center">
                    <div
                      class="rounded-circle me-2"
                      style="
                        width: 24px;
                        height: 24px;
                        background-color: #0d6efd;
                      "
                    ></div>
                    <span class="fs-5 fw-medium">Shirt Color</span>
                  </div>
                  <i
                    :class="
                      showShirtColors
                        ? 'fas fa-chevron-up'
                        : 'fas fa-chevron-down'
                    "
                  ></i>
                </button>
                <div v-show="showShirtColors" class="row g-2 mt-2">
                  <div
                    v-for="color in shirtColors"
                    :key="color.name"
                    class="col-3"
                  >
                    <button
                      @click="selectShirtColor(color.name)"
                      :class="[
                        'btn p-0 rounded-circle border-2',
                        selectedShirtColor === color.name
                          ? 'border-dark'
                          : 'border-secondary',
                      ]"
                      :style="{
                        backgroundColor: color.hex,
                        width: '48px',
                        height: '48px',
                        transform:
                          selectedShirtColor === color.name
                            ? 'scale(1.1)'
                            : 'scale(1)',
                      }"
                      :title="color.name"
                    ></button>
                  </div>
                </div>
              </div>

              <div class="mb-4">
                <button
                  @click="toggleButtonColors"
                  class="btn btn-link text-decoration-none d-flex justify-content-between align-items-center w-100 p-0 text-start"
                  style="color: #495057"
                >
                  <div class="d-flex align-items-center">
                    <img
                      src="/iconsImgs/clothing-button.jpg"
                      alt="Button"
                      class="rounded-circle me-2"
                      style="width: 24px; height: 24px"
                    />
                    <span class="fs-5 fw-medium">Buttons Color</span>
                  </div>
                  <i
                    :class="
                      showButtonColors
                        ? 'fas fa-chevron-up'
                        : 'fas fa-chevron-down'
                    "
                  ></i>
                </button>
                <div v-show="showButtonColors" class="row g-2 mt-2">
                  <div
                    v-for="color in buttonColors"
                    :key="color.name"
                    class="col-3"
                  >
                    <button
                      @click="selectButtonColor(color.name)"
                      :class="[
                        'btn p-0 rounded-circle border-2',
                        selectedButtonColor === color.name
                          ? 'border-dark'
                          : 'border-secondary',
                      ]"
                      :style="{
                        backgroundColor: color.hex,
                        width: '48px',
                        height: '48px',
                        transform:
                          selectedButtonColor === color.name
                            ? 'scale(1.1)'
                            : 'scale(1)',
                      }"
                      :title="color.name"
                    ></button>
                  </div>
                </div>
              </div>

              <div class="mb-4">
                <button
                  @click="toggleThreadColors"
                  class="btn btn-link text-decoration-none d-flex justify-content-between align-items-center w-100 p-0 text-start"
                  style="color: #495057"
                >
                  <div class="d-flex align-items-center">
                    <img
                      src="/iconsImgs/threadIconPic.png"
                      alt="Thread"
                      class="rounded-circle me-2"
                      style="width: 24px; height: 24px"
                    />
                    <span class="fs-5 fw-medium">Thread Color</span>
                  </div>
                  <i
                    :class="
                      showThreadColors
                        ? 'fas fa-chevron-up'
                        : 'fas fa-chevron-down'
                    "
                  ></i>
                </button>
                <div v-show="showThreadColors" class="row g-2 mt-2">
                  <div
                    v-for="color in threadColors"
                    :key="color.name"
                    class="col-3"
                  >
                    <button
                      @click="selectThreadColor(color.name)"
                      :class="[
                        'btn p-0 rounded-circle border-2',
                        selectedThreadColor === color.name
                          ? 'border-dark'
                          : 'border-secondary',
                      ]"
                      :style="{
                        backgroundColor: color.hex,
                        width: '48px',
                        height: '48px',
                        transform:
                          selectedThreadColor === color.name
                            ? 'scale(1.1)'
                            : 'scale(1)',
                      }"
                      :title="color.name"
                    ></button>
                  </div>
                </div>
              </div>

              <div class="mb-4">
                <h3 class="h5 mb-3 text-dark">Embroidery Text</h3>
                <input
                  v-model="embroideryText"
                  type="text"
                  placeholder="Enter text here"
                  class="form-control"
                  maxlength="20"
                />
              </div>

              <div class="mb-4">
                <h3 class="h5 mb-3 text-dark">Embroidery Text Color</h3>
                <div class="d-flex gap-3">
                  <button
                    @click="setEmbroideryTextColor('black')"
                    :class="[
                      'btn p-0 rounded-circle border-2',
                      embroideryTextColor === '#333'
                        ? 'border-dark'
                        : 'border-secondary',
                    ]"
                    style="background-color: #000000; width: 48px; height: 48px"
                    :style="{
                      transform:
                        embroideryTextColor === '#333'
                          ? 'scale(1.1)'
                          : 'scale(1)',
                    }"
                    title="Black"
                  ></button>
                  <button
                    @click="setEmbroideryTextColor('white')"
                    :class="[
                      'btn p-0 rounded-circle border-2',
                      embroideryTextColor === '#fff'
                        ? 'border-dark'
                        : 'border-secondary',
                    ]"
                    style="background-color: #ffffff; width: 48px; height: 48px"
                    :style="{
                      transform:
                        embroideryTextColor === '#fff'
                          ? 'scale(1.1)'
                          : 'scale(1)',
                    }"
                    title="White"
                  ></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ShirtDesignerBootstrap",
  data() {
    return {
      zoomLevel: 1,
      selectedShirtColor: "default",
      selectedButtonColor: "default",
      selectedThreadColor: "default",
      embroideryText: "",
      embroideryTextColor: "#333", // Default color for embroidery text
      showShirtColors: false,
      showButtonColors: false,
      showThreadColors: false,

      shirtColors: [
        { name: "default", hex: "#ffffff" },
        { name: "black", hex: "#000000" },
        { name: "blue", hex: "#272d53" },
        { name: "green", hex: "#4d4f3b" },
        { name: "lightGreen", hex: "#919360" },
        { name: "beij", hex: "#ebeba9" },
        { name: "maron", hex: "#520d17" },
      ],

      buttonColors: [
        { name: "default", hex: "#ffffff" },
        { name: "black", hex: "#000000" },
        { name: "blue", hex: "#272d53" },
        { name: "green", hex: "#4d4f3b" },
        { name: "lightGreen", hex: "#919360" },
        { name: "beij", hex: "#ebeba9" },
        { name: "Maron", hex: "#520d17" },
      ],

      threadColors: [
        { name: "default", hex: "#ffffff" },
        { name: "black", hex: "#000000" },
        { name: "blue", hex: "#272d53" },
        { name: "green", hex: "#4d4f3b" },
        { name: "lightGreen", hex: "#919360" },
        { name: "beij", hex: "#ebeba9" },
        { name: "maron", hex: "#520d17" },
      ],
    };
  },

  computed: {
    currentShirtImage() {
      return `/shirtColors/${this.selectedShirtColor}Shirt.png`;
    },

    currentButtonImage() {
      return `/button/${this.selectedButtonColor}Button.png`;
    },

    currentThreadImage() {
      const threadName =
        this.selectedThreadColor === "default"
          ? "defaul"
          : this.selectedThreadColor;
      return `/thread/${threadName}Thread.png`;
    },
  },

  methods: {
    zoomIn() {
      if (this.zoomLevel < 1.7) {
        this.zoomLevel += 0.1;
      }
    },

    zoomOut() {
      if (this.zoomLevel > 0.7) {
        this.zoomLevel -= 0.1;
      }
    },

    selectShirtColor(color) {
      this.selectedShirtColor = color;
    },

    selectButtonColor(color) {
      this.selectedButtonColor = color;
    },

    selectThreadColor(color) {
      this.selectedThreadColor = color;
    },

    setEmbroideryTextColor(colorName) {
      this.embroideryTextColor = colorName === "black" ? "#333" : "#fff";
    },

    toggleShirtColors() {
      this.showShirtColors = !this.showShirtColors;
    },

    toggleButtonColors() {
      this.showButtonColors = !this.showButtonColors;
    },

    toggleThreadColors() {
      this.showThreadColors = !this.showThreadColors;
    },
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap");
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css");

.transition-transform {
  transition: transform 0.3s ease;
}
</style>
