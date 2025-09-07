<template>
  <div class="contain">
    <H1 class="title"> Track your Order </H1>
    <div class="order-timeline">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="timeline-step"
        :class="{ active: index <= currentStep }"
      >
        <!-- Step Icon -->
        <div class="icon">
          <i :class="step.icon"></i>
        </div>

        <!-- Label -->
        <div class="label">
          <p>{{ step.label }}</p>
          <small>{{ step.date }}<br />{{ step.time }}</small>
        </div>

        <!-- Circle + Check -->
        <div class="circle">
          <span v-if="index <= currentStep">✔</span>
        </div>

        <!-- Line with Arrow -->
        <div
          v-if="index < steps.length - 1"
          class="line"
          :class="{ active: index < currentStep }"
        >
          <span class="arrow">→</span>
        </div>
      </div>
    </div>
    <div v-if="activeTab === 'orders'">
      <h3 class="content-title">My Orders</h3>
      <p class="text-muted">View your order history.</p>
      <hr />

      <div
        v-if="!authStore.orders || authStore.orders.length === 0"
        class="text-center empty-section"
      >
        <i class="bi bi-receipt-cutoff empty-icon"></i>
        <p class="mt-2">You have no past orders.</p>
      </div>

      <div v-else class="orders-list">
        <div
          v-for="order in authStore.orders"
          :key="order.id"
          class="order-card"
        >
          <div class="order-header">
            <div><strong>Order ID:</strong> {{ order.id }}</div>
            <div><strong>Date:</strong> {{ order.date }}</div>
            <div><strong>Total:</strong> EGP {{ order.total }}</div>
            <div class="order-status" :class="order.status.toLowerCase()">
              {{ order.status }}
            </div>
          </div>
          <div class="order-body">
            <div v-for="item in order.items" :key="item.id" class="order-item">
              <img :src="item.loadedImages[0]" class="order-item-image" />
              <span>{{ item.name }} (x{{ item.quantity }})</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'address'">
      <h3 class="content-title">Address Book</h3>
      <p class="text-muted">Manage your shipping addresses.</p>
      <hr />
      <div class="text-center empty-section">
        <i class="bi bi-house-door empty-icon"></i>
        <p class="mt-2">You have no saved addresses.</p>
        <b-button variant="outline-dark" size="sm">Add New Address</b-button>
      </div>
    </div>
    <div class="title">
      <b-button to="/" variant="dark" class="mt-4 text-center"
        >Continue Shopping</b-button
      >
    </div>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
export default {
  name: "OrderTimeline",
  props: {
    currentStep: {
      type: Number,
      default: 2, // Current step index (0 = Order Placed)
    },
  },
  data() {
    return {
      useAuthStore,
      steps: [
        {
          label: "Order Placed",
          date: "20 August 2025",
          time: "11:00 AM",
          icon: "fas fa-file-alt",
        },
        {
          label: "Accepted",
          date: "20 August 2025",
          time: "11:00 AM",
          icon: "fas fa-check-circle",
        },
        {
          label: "In Progress",
          date: "20 August 2025",
          time: "2:00 PM",
          icon: "fas fa-cogs",
        },
        {
          label: "On The Way",
          date: "",
          time: "",
          icon: "",
        },
        {
          label: "Delivered",
          date: "",
          time: "",
          icon: "fas fa-box",
        },
      ],
    };
  },
};
</script>

<style scoped>
.contain {
  display: grid;
}
.title {
  color: #000;
  padding: 20px;
  margin-left: 30px;
}
.order-timeline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: Arial, sans-serif;
  background: #ffffff;
  margin-right: 50px;
  margin-left: 50px;
  padding: 20px;
  border: solid, 2px, gray;
  border-radius: 20px;
}

.timeline-step {
  display: flex;
  align-items: center;
  position: relative;
  flex: 1;
  color: #aaa;
}

.timeline-step.active {
  color: #000;
}

.icon {
  margin-right: 8px;
  font-size: 20px;
}

.label {
  margin-right: 10px;
  text-align: center;
}

.label p {
  margin: 0;
  font-weight: 600;
}

.label small {
  font-size: 12px;
  color: #777;
}

.circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #fff;
}

.timeline-step.active .circle {
  background: #f5c542; /* Yellow when active */
  color: #000;
}

.line {
  flex: 1;
  height: 2px;
  background: #ccc;
  margin: 0 10px;
  position: relative;
}

.line.active {
  background: #f5c542;
}

.arrow {
  position: absolute;
  right: -10px;
  top: -10px;
  font-size: 14px;
  color: inherit;
}
</style>
