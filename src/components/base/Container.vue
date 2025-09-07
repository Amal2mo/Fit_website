<template>
  <section class="py-5">
    <div :class="['container', parentClass]">
      <slot></slot>
    </div>
  </section>
</template>

<script>
export default {
  name: "BaseContainer",
  props: {
    parentClass: {
      type: String,
      default: "",
    },
  },
};
</script>

<style scoped>
/* ما في حاجة لكود إضافي هنا، Bootstrap يتكفل بالـcontainer */
</style>
