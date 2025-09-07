<template>
  <section class="core-values-card">
    <h2 class="core-title">Our Core Values</h2>

    <div class="values-container">
      <div class="value-item" v-for="(value, index) in values" :key="index">
        <i :class="value.icon" class="value-icon"></i>
        <p>{{ value.label }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "CoreValues",
  data() {
    return {
      values: [
        { icon: "fas fa-balance-scale", label: "Integrity" },
        { icon: "fas fa-lightbulb", label: "Innovation" },
        { icon: "fas fa-award", label: "Quality" },
      ],
    };
  },
};
</script>

<style scoped>
.core-values-card {
  background-color: #ffffff; /* خلفية سوداء */
  border: 1px solid #4d4d4d;
  border-radius: 12px;
  padding: 40px;
  margin: 40px; /* مساحة من كل الجهات */
  max-width: 100%;
  box-sizing: border-box;
}

.core-title {
  color: #ffbe2e; /* أصفر ذهبي */
  font-size: 26px;
  font-weight: bold;
  margin-bottom: 50px;
  text-align: left;
}

.values-container {
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.value-item {
  text-align: center;
}

.value-icon {
  font-size: 42px;
  color: transparent; /* تفريغ اللون من الداخل */
  -webkit-text-stroke: 2px #000000; /* تحديد الحدود باللون الأصفر * /* أصفر */
  margin-bottom: 15px;
}

.value-item p {
  color: #b89132; /* ذهبي داكن */
  font-size: 20px;
  margin: 0;
}
</style>
