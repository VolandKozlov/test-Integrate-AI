import { createRouter, createWebHistory } from 'vue-router';
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/broken-input',
            name: 'broken-input',
            component: () => import('../views/BrokenInput.vue'),
        },
    ],
});
export default router;
