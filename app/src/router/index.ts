import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/services/firebase';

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
                redirect: '/tabs/dashboard',
            },
            {
                path: 'dashboard',
                component: () => import('@/views/Tab1Page.vue'),
            },
            {
                path: 'matieres',
                component: () => import('@/views/matieres/MatieresPage.vue'),
            },
            {
                path: 'tasks',
                component: () => import('@/views/Tab2Page.vue'),
            },
        ],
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
        return '/tabs/dashboard';
    }
});

export default router;