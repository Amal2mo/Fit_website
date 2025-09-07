<template>
  <footer class="app-footer">
    <div class="footer-base">
      <b-container>
        <b-row>
          <b-col lg="4" md="6" class="footer-col">
            <h5 class="footer-title">INFORMATION</h5>
            <p class="footer-text">
              We specialize in custom-made fashion for men and women. From
              repairing your favorite bag or shoes to tailoring your dream
              outfit — we've got you covered.
            </p>
            <div class="social-icons">
              <a href="#"><i class="bi bi-facebook"></i></a>
              <a href="#"><i class="bi bi-twitter"></i></a>
              <a href="#"><i class="bi bi-instagram"></i></a>
              <a href="#"><i class="bi bi-linkedin"></i></a>
            </div>
          </b-col>

          <b-col lg="2" md="6" class="footer-col">
            <h5 class="footer-title">NAVIGATION</h5>
            <ul class="footer-links">
              <li><a href="#">Homepage</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Project</a></li>
            </ul>
          </b-col>

          <b-col lg="6" md="12" class="footer-col">
            <h5 class="footer-title">CONTACT US</h5>
            <ul class="contact-info">
              <li><i class="bi bi-geo-alt"></i> Benha - Egypt</li>
              <li><i class="bi bi-envelope"></i> support@fitcouture.com</li>
            </ul>
            <div class="subscribe-form">
              <b-form @submit.prevent>
                <b-input-group>
                  <b-form-input
                    type="email"
                    placeholder="Email Address"
                  ></b-form-input>
                  <b-input-group-append>
                    <b-button type="submit" class="subscribe-button"
                      >SUBSCRIBE</b-button
                    >
                  </b-input-group-append>
                </b-input-group>
              </b-form>
            </div>
          </b-col>
        </b-row>
        <hr class="footer-divider" />
        <b-row class="align-items-center bottom-row">
          <b-col md="4" class="text-center text-md-left">
            <p class="copyright-text">ALLRIGHT RESERVED - FIT</p>
          </b-col>
          <b-col md="8" class="text-center text-md-right">
            <ul class="bottom-links">
              <li><a href="#">DISCLAIMER</a></li>
              <li><a href="#">PRIVACY POLICY</a></li>
              <li><a href="#">TERM OF USE</a></li>
            </ul>
          </b-col>
        </b-row>
      </b-container>
    </div>

    <div class="footer-layer cta-layer">
      <b-container>
        <b-row class="justify-content-center text-center">
          <b-col lg="10">
            <h2 class="cta-title">DRESS YOUR BEST, LEAVE OUT THE REST!</h2>
            <b-button class="cta-button mt-3">CONTACT US</b-button>
          </b-col>
        </b-row>
      </b-container>
    </div>

    <div class="footer-layer icons-layer">
      <b-container>
        <b-row class="justify-content-center align-items-center">
          <b-col
            v-for="(icon, index) in icons"
            :key="index"
            class="text-center"
          >
            <div class="icon-box">
              <i :class="icon.class"></i>
            </div>
          </b-col>
        </b-row>
      </b-container>
    </div>
  </footer>
</template>

<script>
export default {
  name: "AppFooter",
  data() {
    return {
      icons: [
        { class: "bi bi-scissors" },
        { class: "bi bi-cassette" },
        { class: "bi bi-hand-thumbs-up" },
        { class: "bi bi-person-check" },
      ],
    };
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&family=Oswald:wght@700&display=swap");

.app-footer {
  font-family: "Poppins", sans-serif;
  position: relative;
  margin-top: 250px;
  background-color: #f8f9fa;
}

.footer-base {
  background-color: #381d11;
  color: #e0c9a6;
  padding: 150px 0 30px 0;
  position: relative;
  z-index: 1;
  border-radius: 0;
}

.footer-layer {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  margin-bottom: 0px;
}

.cta-layer {
  top: -100px;
  width: 85%;
  background-color: #6a4434;
  padding: 35px;
  z-index: 2;
}
.cta-title {
  font-family: "Oswald", sans-serif;
  font-weight: 700;
  font-size: 4rem;
  text-transform: uppercase;
  color: #ffffff;
}
.cta-button {
  background-color: #fdcc3e;
  color: #3d2c21;
  border: none;
  padding: 15px 40px;
  font-weight: 700;
  border-radius: 5px;
}

.icons-layer {
  top: -170px;
  width: 70%;
  background-color: white;
  padding: 25px;
  z-index: 3;
}
.icon-box {
  font-size: 2.2rem;
  color: #3d2c21;
}

.footer-col {
  padding-top: 20px;
}
.footer-title {
  color: white;
  font-weight: 700;
  margin-bottom: 20px;
}
.footer-text {
  color: #c5a47e;
}
.social-icons a {
  color: #e0c9a6;
  margin-right: 15px;
  font-size: 1.2rem;
}
.footer-links {
  list-style: none;
  padding: 0;
}
.footer-links a {
  color: #c5a47e;
  text-decoration: none;
}
.contact-info {
  list-style: none;
  padding: 0;
}
.contact-info .bi {
  margin-right: 10px;
}
.subscribe-form .form-control {
  background-color: #5a3d2b;
  border-color: #5a3d2b;
  color: white;
}
.subscribe-form .form-control::placeholder {
  color: #c5a47e;
}
.subscribe-button {
  background-color: #e0c9a6;
  color: #3d2c21;
  border: none;
  font-weight: 700;
}
.footer-divider {
  border-top: 1px solid #5a3d2b;
  margin: 30px 0 20px;
}
.bottom-row {
  padding-bottom: 20px;
}
.copyright-text,
.bottom-links a {
  color: #c5a47e;
  font-size: 0.9rem;
  text-decoration: none;
}
.bottom-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 20px;
  justify-content: flex-end;
}

@media (max-width: 767px) {
  .app-footer {
    margin-top: 200px;
  }
  .cta-layer {
    width: 90%;
    top: -80px;
    padding: 25px;
  }
  .icons-layer {
    width: 80%;
    top: -140px;
  }
  .cta-title {
    font-size: 1.5rem;
  }
  .footer-base {
    padding-top: 120px;
  }
}
</style>
