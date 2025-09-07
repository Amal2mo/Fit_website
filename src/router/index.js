import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../views/Home.vue";
import TailorDetailsPage from "../components/TailorDetails.vue";
import TailorProductsPage from "../components/TailorProductsPage.vue";
import ProductDetailsPage from "../components/ProductDetailsPage.vue";
import CartPage from "../views/CartPage.vue";
import CheckoutPage from "../views/CheckoutPage.vue";
import OrderConfirmationPage from "../views/OrderConfirmationPage.vue";
import { useAuthStore } from "@/stores/auth";
import LoginPage from "../views/LoginPage.vue";
import ProfilePage from "../views/ProfilePage.vue";
import AllProductsPage from "../views/AllProductsPage.vue";
import MainCourse from "../components/MainCourse.vue";
import FixingRequest from "../components/FixingRequest.vue";
import OrderTracking from "../views/OrderTracking.vue";
import Products from "../views/Products.vue";
import FAQ from "../components/FAQ.vue";
import SignUpPage from "../components/SignUpPage.vue";
import finalViewCollectionPage from "../components/finalViewCollectionPage.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomePage,
  },
  {
    path: "/tailors/search",
    name: "TailorSearch",
    component: () => import("../views/TailorSearchResults.vue"),
  },
  {
    path: "/shirt-designer",
    name: "ShirtDesignerBootstrap",
    component: () => import("@/components/ShirtDesignerBootstrap.vue"),
  },
  {
    path: "/tailor/:tailorName",
    name: "TailorDetails",
    component: TailorDetailsPage,
    props: true,
  },
  {
    path: "/tailor/:tailorName/:category",
    name: "TailorProducts",
    component: TailorProductsPage,
    props: true,
  },
  {
    path: "/product/:productId",
    name: "ProductDetails",
    component: ProductDetailsPage,
    props: true,
  },
  {
    path: "/cart",
    name: "Cart",
    component: CartPage,
  },
  {
    path: "/checkout",
    name: "Checkout",
    component: CheckoutPage,
  },
  {
    path: "/order-confirmation",
    name: "OrderConfirmation",
    component: OrderConfirmationPage,
  },
  {
    path: "/order-tracking",
    name: "OrderTracking",
    component: OrderTracking,
  },
  {
    path: "/login",
    name: "Login",
    component: LoginPage,
  },
  {
    path: "/profile",
    name: "Profile",
    component: ProfilePage,
    meta: { requiresAuth: true },
  },
  {
    path: "/men",
    name: "MenProducts",
    component: AllProductsPage,
    props: { category: "men" },
  },
  {
    path: "/women",
    name: "WomenProducts",
    component: AllProductsPage,
    props: { category: "women" },
  },
  {
    path: "/MainCourse",
    name: "MainCourse",
    component: MainCourse,
  },
  {
    path: "/FixingRequest",
    name: "FixingRequest",
    component: FixingRequest,
  },
  {
    path: "/about",
    name: "about",
    component: () => import("@/views/about.vue"),
  },
  {
    path: "/course-info",
    name: "course-info",
    component: () => import("@/views/CourseInfo.vue"),
  },
  {
    path: "/registration",
    name: "registration",
    component: () => import("@/views/Registration.vue"),
  },
  {
    path: "/fixing",
    name: "fixing",
    component: () => import("@/views/RepairServices.vue"),
  },
  {
    path: "/products",
    name: "Products",
    component: Products,
  },
  {
    path: "/faq",
    name: "FAQ",
    component: FAQ,
  },
  {
    path: "/signup",
    name: "Signup",
    component: SignUpPage,
  },
  {
    path: "/viewcollectionpage",
    name: "finalViewCollectionPage",
    component: finalViewCollectionPage,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: "Login" });
  } else {
    next();
  }
});

export default router;
