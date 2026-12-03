
import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';
import MatieresPage from '@/views/matieres/MatieresPage.vue';

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/services/firebase';
import path from 'path/win32';

const verifierAuthentification = new Promise<void>((resolve) => {
  onAuthStateChanged(auth, () => {
    resolve();
  });
});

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
        redirect: '/tabs/tab1',
      },
      {
        path: 'tab1',
        component: () => import('@/views/Tab1Page.vue'),
      },
      {
        path: 'tab2',
        component: () => import('@/views/Tab2Page.vue'),
      },
      {
        path: 'tab3',
        component: () => import('@/views/Tab3Page.vue'),
      },
    ],
  },
  {
    path: '/matieres',
    component: MatieresPage,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to) => {
  await verifierAuthentification;

  const estConnecte = auth.currentUser !== null;
  const pagesPubliques = ['/login', '/register'];

  if (!estConnecte && !pagesPubliques.includes(to.path)) {
    return '/login';
  }

  if (estConnecte && pagesPubliques.includes(to.path)) {
    return '/tabs/tab1';
  }
});

export default router;
