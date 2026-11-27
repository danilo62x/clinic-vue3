import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    // Public site (navbar + footer)
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/public/HomeView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/especialidades',
      name: 'specialties',
      component: () => import('@/views/public/SpecialtiesView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/medicos',
      name: 'doctors',
      component: () => import('@/views/public/DoctorsView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('@/views/public/AboutView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/contato',
      name: 'contact',
      component: () => import('@/views/public/ContactView.vue'),
      meta: { layout: 'public' },
    },

    // Auth (blank layout)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/public/LoginView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/public/RegisterView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/esqueci-senha',
      name: 'forgot-password',
      component: () => import('@/views/public/ForgotPasswordView.vue'),
      meta: { layout: 'blank' },
    },

    // App (guarded, sidebar layout)
    {
      path: '/app',
      name: 'dashboard',
      component: () => import('@/views/app/DashboardView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/agenda',
      name: 'agenda',
      component: () => import('@/views/app/AgendaView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/pacientes',
      name: 'patients',
      component: () => import('@/views/app/PatientsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/prontuario/:id',
      name: 'medical-record',
      component: () => import('@/views/app/MedicalRecordView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/prescricoes',
      name: 'prescriptions',
      component: () => import('@/views/app/PrescriptionsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/exames',
      name: 'exams',
      component: () => import('@/views/app/ExamsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/configuracoes',
      name: 'settings',
      component: () => import('@/views/app/SettingsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/app/NotFoundView.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
