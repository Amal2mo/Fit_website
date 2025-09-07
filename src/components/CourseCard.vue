<template>
  <div class="card">
    <div class="image-container">
      <img :src="image" alt="Course Image" />
    </div>
    <div class="content">
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
      <button @click="$router.push('/course-info')">DETAILS</button>
    </div>
  </div>
</template>

<script>
export default {
  props: ["image", "title", "description"],
};
</script>

<style scoped>
.card {
  width: 100%;
  height: 400px;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 6px;
  position: relative;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}
.card:hover {
  transform: translateY(-5px);
}

.image-container {
  height: 50%;
  width: 100%;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.content {
  background-color: white;
  width: 90%;
  height: 35%;
  position: absolute;
  margin-top: 180px;
  margin-left: 10px;
  padding: 20px;
  text-align: center;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.content h3 {
  font-size: 16px;
  font-weight: bold;
  color: #5d3500;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.content p {
  font-size: 14px;
  color: #1b1717;
  margin-bottom: 10px;
  flex-grow: 1;
}

.content button {
  background-color: #5d3500;
  color: white;
  border: none;
  padding: 12px 35px;
  font-size: 13px;
  font-weight: bold;
  cursor: pointer;
  align-self: center;
  transition: background 0.3s ease;
}

.content button:hover {
  background-color: #3a200c;
}
@media (max-width: 768px) {
  .card {
    height: 350px;
  }

  .card-content h3 {
    font-size: 14px;
  }

  .card-content p {
    font-size: 13px;
  }

  .card-content button {
    padding: 10px 20px;
    font-size: 12px;
  }
}
</style>
