import { createRouter, createWebHashHistory } from "vue-router";
import Login from "@/views/login/login.vue";
import Home from "@/views/home/index.vue";


const routerHistory = createWebHashHistory();

const routes = [
  {
    path: "/",
    redirect: '/authorize',
  },
  {
    path: "/home",
    name: "home",
    component: () => import('@/views/home/index.vue')
  },
  {
    path: "/authorize",
    name: "authorize",
    // 支持 /authorize?params=xxx 这种带参数的形式
    props: route => ({
      params: route.query.params
    }),
    component: () => import('@/views/login/authorize.vue')
  },
  
  // {
  //   path: "/home",
  //   name: "home",
  //   component: Home,
  //   // redirect: '/message',//页面默认加载的路由
  //   beforeEnter: (to, from, next) => {
  //     // 如果没有token缓存，就跳转到登录页
  //     if (!localStorage.getItem("access_token") || !localStorage.getItem("refresh_token")) {
  //       next("/login");
  //     }
  //     next();
  //   },
  // },
  {
    path: "/login",
    name: "login",
    component: Login,
  }, 
  
  {
    path: "/test",
    name: "test",
    component: () => import('@/views/test.vue')
  },
];

const router = createRouter({
  base: '/',
  // history: createWebHistory(process.env.BASE_URL),
  history: routerHistory,
  routes
})

// 路由守卫
router.beforeEach((to, from) => {
  localStorage.setItem("page", to.name);
})

export default router;
