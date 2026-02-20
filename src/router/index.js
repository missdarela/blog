import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "homePage",
      component: () => import("../components/HomePage.vue"),
    },
    {
      path: "/signup",
      name: "signupPage",
      component: () => import("../components/RegForm.vue"),
    },
    {
      path: "/login",
      name: "loginPage",
      component: () => import("../components/LoginForm.vue"),
    },
    {
      path: "/dashboard",
      name: "dashboard",
      component: () => import("../components/Dashboard.vue"),
    },
    {
      path: "/createPost",
      name: "createPost",
      component: () => import("../components/CreateArticle.vue"),
    },
  ],
});

export default router;
