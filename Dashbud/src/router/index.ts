import { createRouter, createWebHistory } from "vue-router";
import DashboardOrdersPageCreator from "@/templates/dashboard/orders/creators/DashboardOrdersPageCreator.vue";

const routes = [
  {
    path: "/",
    redirect: "/dashboard/orders/creator",
  },
  {
    path: "/dashboard/orders/creator",
    name: "DashboardOrdersPageCreator",
    component: DashboardOrdersPageCreator,
  },
  // other routes...
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;