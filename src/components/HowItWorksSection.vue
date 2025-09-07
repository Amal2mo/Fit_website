<template>
  <section class="how-it-works-section">
    <b-container>
      <b-row class="justify-content-center">
        <b-col lg="4" md="6" class="mb-4 d-flex">
          <div class="icon-box">
            <div class="icon-wrapper">
              <i class="bi bi-scissors icon"></i>
              <span class="item-number">01</span>
            </div>
            <h4 class="item-title">MAKE YOUR OWN STYLE</h4>
            <p class="item-description">
              Pick your fabric, collar, buttons, and extras — make it yours.
              Style it how you want. We'll handle the rest.
            </p>
          </div>
        </b-col>

        <b-col lg="4" md="6" class="mb-4 d-flex">
          <div class="icon-box">
            <div class="icon-wrapper">
              <i class="bi bi-rulers icon"></i>
              <span class="item-number">02</span>
            </div>
            <h4 class="item-title">Create your size</h4>
            <p class="item-description">
              Enter your height, weight, and answer a few quick questions.
              That's it — our QuickSize tech does the rest.
            </p>
          </div>
        </b-col>

        <b-col lg="4" md="6" class="mb-4 d-flex">
          <div class="icon-box">
            <div class="icon-wrapper">
              <i class="bi bi-truck icon"></i>
              <span class="item-number">03</span>
            </div>
            <h4 class="item-title">Get It Delivered</h4>
            <p class="item-description">
              Your custom-fit shirt shows up at your door in a couple of weeks.
              No surprises. Just great fit.
            </p>
          </div>
        </b-col>

        <b-col lg="4" md="6" class="mb-4 d-flex">
          <div class="icon-box">
            <div class="icon-wrapper">
              <i class="bi bi-gem icon"></i>
              <span class="item-number">04</span>
            </div>
            <h4 class="item-title">FIX YOUR VALUABLE THINGS</h4>
            <p class="item-description">
              Restore quality, extend life. From cherished footwear to essential
              accessories, our expert repair services bring your beloved items
              back to perfection.
            </p>
          </div>
        </b-col>

        <b-col lg="4" md="6" class="mb-4 d-flex">
          <div class="icon-box">
            <div class="icon-wrapper">
              <i class="bi bi-person-workspace icon"></i>
              <span class="item-number">05</span>
            </div>
            <h4 class="item-title">BE SPECIAL TAILOR</h4>
            <p class="item-description">
              Unlock your potential in the art of fashion. Our comprehensive
              tailoring courses, led by industry experts, provide you with the
              skills to create, innovate, and master the craft.
            </p>
          </div>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
export default {
  name: "HowItWorksSection",
};
</script>

<style scoped>
.how-it-works-section {
  background-color: #f8f9fa;
  padding: 80px 0;
  font-family: "Montserrat", sans-serif;
}

.icon-box {
  background-color: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease-in-out;
  width: 100%;
  padding: 40px 30px;
  text-align: center;
  border-top: 4px solid #c5a47e;
}

.icon-box:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 25px rgba(0, 0, 0, 0.12);
}

.icon-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 25px;
}

.icon-wrapper .icon {
  font-size: 3.5rem;
  color: #5a5a2a;
}

.icon-wrapper .item-number {
  position: absolute;
  top: -10px;
  right: -15px;
  background-color: #c5a47e;
  color: white;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  font-weight: bold;
  border: 2px solid white;
}

.item-title {
  color: #333;
  font-weight: 700;
  margin-bottom: 15px;
  font-size: 1.2rem;
  text-transform: uppercase;
}

.item-description {
  color: #555;
  font-size: 1rem;
  line-height: 1.7;
}
</style>
