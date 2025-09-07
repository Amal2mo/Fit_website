<template>
  <div class="confirmation-page">
    <b-container class="text-center">
      <div class="confirmation-box">
        <i class="bi bi-check-circle-fill confirmation-icon"></i>
        <h1 class="mt-3">Thank You, {{ $route.query.customerName }}!</h1>
        <p class="lead">Your order has been placed successfully.</p>
        <p>
          Your Order ID is: <strong>#{{ $route.query.orderId }}</strong>
        </p>
        <p>
          Total Amount: <strong>EGP {{ $route.query.total }}</strong>
        </p>
        <b-button to="/" variant="dark" class="mt-4"
          >Continue Shopping</b-button
        >
      </div>
    </b-container>
  </div>
</template>

<script>
export default {
  name: "OrderConfirmationPage",
};
</script>

<style scoped>
.confirmation-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  background-color: #f8f9fa;
}
.confirmation-box {
  background-color: white;
  padding: 3rem;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
.confirmation-icon {
  font-size: 5rem;
  color: #28a745;
}
</style>
