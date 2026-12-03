import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    component: () => import('@/views/auth/LoginPage.vue'),
  },
  {
    path: '/register',
    component: () => import('@/views/auth/RegisterPage.vue'),
  },
  {
    path: '/tabs/',
    component: () => import('@/views/TabsPage.vue'),
    children: [
      {
        path: '',
        redirect: '/tabs/dashboard',
      },
      {
        path: 'dashboard',
        component: () => import('@/views/Tab1Page.vue'),
      },
      {
        path: 'tasks',
        component: () => import('@/views/Tab2Page.vue'),
      },
      {
        path: 'stats',
        component: () => import('@/views/Tab3Page.vue'),
      },
      {
        path: 'profile',
        component: () => import('@/views/Tab4Page.vue'),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;