import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import ConsoleLayout from '@/layouts/ConsoleLayout.vue'
import DashboardView from '@/views/DashboardView.vue'
import PlaceholderView from '@/views/PlaceholderView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/',
      component: ConsoleLayout,
      children: [
        { path: 'dashboard', name: 'dashboard', component: DashboardView },
        { path: 'broker-hub', name: 'broker-hub', component: PlaceholderView, meta: { title: 'Broker Hub' } },
        { path: 'telemetry', name: 'telemetry', component: PlaceholderView, meta: { title: 'Telemetry' } },
        { path: 'alarms', name: 'alarms', component: PlaceholderView, meta: { title: 'Alarms' } },
        { path: 'api-keys', name: 'api-keys', component: PlaceholderView, meta: { title: 'API Keys' } },
        { path: 'billing', name: 'billing', component: PlaceholderView, meta: { title: 'Billing' } },
      ],
    },
  ],
})

export default router