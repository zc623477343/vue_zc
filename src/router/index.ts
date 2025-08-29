import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router';
import menuRoutes from './menuRoutes';
import config from '@/config/common';


// 第一层路由，放在App的RouterView
function Router() {
  // 404路由
  const routes: RouteRecordRaw[] = [
    { path: '/:pathMatch(.*)*', redirect: '/error/404' },
    { path: '/error/:code', name: 'error', component: () => import('../views/ErrorPage.vue') },
  ];

  routes.push({
      path: '/',
      name: 'layout',
      redirect: '/default',
      component: () => import('@/views/LayoutPage.vue'),
      meta: {
        title: config.name,
      },
      children: menuRoutes || [],
    });

  const router = createRouter({
      history: createWebHistory('/'),
      scrollBehavior: () => ({ left: 0, top: 0 }),
      routes,
    });

  router.beforeEach((to, from, next) => {
    // 路由的权限判断在这里进行
    if (to.matched.length === 0) {
      // 如果未匹配到路由
      next();
    } else {
      next();
    }
  });

  return router;
}

export default Router;
