<!-- eslint-disable prettier/prettier -->
<template>
  <div class="checkout-container">
    <div class="form-section">
      <h2 class="title">Repaire Request</h2>
      <form @submit.prevent="submitForm">
        <div class="row">
          <input
            type="text"
            placeholder="Enter your first Name"
            v-model="form.firstName"
          />
          <input
            type="text"
            placeholder="Enter your Last Name"
            v-model="form.lastName"
          />
        </div>

        <input
          type="text"
          placeholder="Enter your Phone Number"
          v-model="form.phone1"
        />
        <input
          type="text"
          placeholder="Enter your Phone Number"
          v-model="form.phone2"
        />

        <div class="row">
          <input
            type="text"
            placeholder="Enter Street Address"
            v-model="form.street"
          />
          <select v-model="form.city">
            <option disabled value="">Select City</option>
            <option>Alexandria</option>
            <option>Cairo</option>
            <option>Giza</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="Enter your Full Address"
          v-model="form.fullAddress"
        />
        <textarea
          placeholder="Enter your Message"
          v-model="form.message"
        ></textarea>

        <!-- رفع الصورة -->
        <div class="upload-section">
          <label class="upload-label">Add Image</label>
          <input
            type="file"
            id="fileUpload"
            @change="handleFileUpload"
            hidden
          />
          <button type="button" class="upload-btn" @click="triggerFileInput">
            Select Image
          </button>
          <div v-if="previewImage" class="preview">
            <img :src="previewImage" alt="Preview" />
          </div>
        </div>
      </form>
    </div>
  </div>
  <div class="payment-section">
    <h2 class="title">Payment Methods</h2>

    <!-- Payment Methods -->
    <label
      v-for="(method, index) in paymentMethods"
      :key="index"
      class="payment-option"
    >
      <input type="radio" :value="method.label" v-model="selectedMethod" />
      <i :class="method.icon" class="payment-icon"></i>
      {{ method.label }}
    </label>

    <!-- New Card Form -->
    <div class="new-card-form">
      <p class="form-title">Add New Card</p>

      <input v-model="newCard.name" type="text" placeholder="EX. Mona Ali" />
      <input
        v-model="newCard.number"
        type="text"
        placeholder="4242 2458 7846 4578"
      />

      <div class="card-details">
        <input v-model="newCard.expiry" type="text" placeholder="02/30" />
        <input v-model="newCard.cvv" type="text" placeholder="000" />
      </div>

      <button class="add-card">Add Card</button>
    </div>
  </div>
  <div class="submit-wrapper">
    <button class="submit-btn">Submit</button>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";

const form = reactive({
  firstName: "",
  lastName: "",
  phone1: "",
  phone2: "",
  street: "",
  city: "",
  fullAddress: "",
  message: "",
});

const previewImage = ref(null);

function triggerFileInput() {
  document.getElementById("fileUpload").click();
}

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (file) {
    previewImage.value = URL.createObjectURL(file);
  }
}

// function submitForm() {
//   console.log("Form submitted:", form);
//   alert("Order submitted successfully!");
// }

// ✅ تحميل الصور تلقائي من مجلد assets
// ✅ تحميل الصور تلقائي من مجلد assets بأسلوب require.context
const requireImage = require.context("../assets", false, /\.(jpg|jpeg|png)$/);

const images = {};
requireImage.keys().forEach((fileName) => {
  const cleanName = fileName.replace("./", "");
  images[cleanName] = requireImage(fileName);
});

const paymentMethods = [
  { label: "Paypal", icon: "fab fa-paypal" },
  { label: "**** **** **** 8087", icon: "fab fa-cc-mastercard" },
  { label: "Cash On Delivery", icon: "fas fa-money-bill-wave" },
];

const selectedMethod = ref(paymentMethods[0].label);

const newCard = ref({
  name: "",
  number: "",
  expiry: "",
  cvv: "",
});
</script>

<style scoped>
.checkout-container {
  display: flex;
  background: #fdf5f5;
  color: rgb(14, 12, 12);
  padding: 20px;
  gap: 20px;
  margin: 20px;
}

.form-section {
  flex: 2;
  background-color: #ffffff;
  padding: 40px;
}

.title {
  background: #d3b377;
  color: #070707;
  font-weight: bold;
  padding: 20px;
  margin-bottom: 20px;
  font-size: 24px;
  text-align: center;
  border-radius: 10px;
}

form input,
form select,
form textarea {
  display: block;
  width: 100%;
  margin: 12px 0;
  padding: 10px;
  background: transparent;
  color: rgb(0, 0, 0);
  border: 1px solid rgb(0, 0, 0);
  border-radius: 4px;
}

.row {
  display: flex;
  gap: 10px;
}

.row input,
.row select {
  flex: 1;
}

/* قسم رفع الصورة */
.upload-section {
  margin-top: 20px;
}

.upload-label {
  display: block;
  font-weight: bold;
  margin-bottom: 8px;
}

.upload-btn {
  padding: 10px;
  background: #f2c94c;
  border: none;
  color: black;
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
}

.preview {
  margin-top: 10px;
}

.preview img {
  max-width: 200px;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.payment-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #ffffff;
  padding: 37px;
  margin: 20px;
}

.title {
  background-color: #d3b377;
  color: #1a1918;
  padding: 15px;
  text-align: center;
  font-size: 22px;
  font-weight: bold;
  border-radius: 10px;
}

.payment-option {
  border: 1px solid #999;
  padding: 10px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}

.payment-icon {
  font-size: 24px;
  color: #d3b377; /* لون ذهبي مثل العنوان */
}

.new-card-form {
  border: 1px solid #999;
  padding: 20px;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-title {
  margin-bottom: 10px;
  font-size: 14px;
}

.card-details {
  display: flex;
  gap: 10px;
}

input[type="text"] {
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #888;
  background: #fffbfb;
  color: #333;
  width: 100%;
}

.add-card {
  background-color: #d3b377;
  color: #040404;
  padding: 10px;
  border: none;
  border-radius: 4px;
  margin-top: 10px;
  width: 200px;
  cursor: pointer;
}

.submit-wrapper {
  display: flex;
  justify-content: center;
  margin: 40px 0;
}

.submit-btn {
  background-color: #fbc02d;
  /* نفس لون الصورة */
  color: black;
  font-weight: bold;
  border: none;
  padding: 14px 40px;
  border-radius: 50px;
  font-size: 1.2rem;
  cursor: pointer;
}
</style>
