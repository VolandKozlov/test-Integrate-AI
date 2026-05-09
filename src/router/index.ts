import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/broken-input',
      name: 'broken-input',
      component: () => import('../views/BrokenInput.vue'),
    },
    {
      path: '/broken-search',
      name: 'broken-search',
      component: () => import('../views/BrokenSearch.vue'),
    },
    {
      path: '/broken-dropdown',
      name: 'broken-dropdown',
      component: () => import('../views/BrokenDropdown.vue'),
    },
    {
      path: '/broken-list',
      name: 'broken-list',
      component: () => import('../views/BrokenList.vue'),
    },
  ],
})

export default router
