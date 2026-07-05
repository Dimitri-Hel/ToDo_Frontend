import { createRouter, createWebHistory } from 'vue-router'
import Login from '../components/Login.vue'
import Register from '../components/Register.vue'
import ResetPassword from '../components/ResetPassword.vue'
import SetNewPassword from '../components/SetNewPassword.vue'
import WorkStation from '../components/WorkStation.vue'
import FitnessAndHealth from '../components/FitnessAndHealth.vue'
import Notifications from '../components/Notifications.vue'
import AppointmentBook from '../components/AppointmentBook.vue'
import PersonalAnalytics from '../components/PersonalAnalytics.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Login',
      component: Login,
    },

    {
        path: '/Register',
        name: 'Register',
        component: Register,
    },

    {
        path: '/ResetPassword',
        name: 'ResetPassword',
        component: ResetPassword,
    },

    {
      path: '/SetNewPassword',
      name: 'SetNewPassword',
      component: SetNewPassword,
    },

    {
      path: '/WorkStation',
      name: 'WorkStation',
      component: WorkStation,
      meta: { requiresAuth: true }
    },

    {
      path: '/FitnessAndHealth',
      name: 'FitnessAndHealth',
      component: FitnessAndHealth,
      meta: { requiresAuth: true }
    },

    {
      path: '/Notifications',
      name: 'Notifications',
      component: Notifications,
      meta: { requiresAuth: true }
    },

    {
      path: '/AppointmentBook',
      name: 'AppointmentBook',
      component: AppointmentBook,
      meta: { requiresAuth: true }
    },

    {
      path: '/PersonalAnalytics',
      name: 'PersonalAnalytics',
      component: PersonalAnalytics,
      meta: { requiresAuth: true }
    }
  ],
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next ({ path: '/' })
  } else if ((to.path === '/' || to.path === '/Register') && token)
  {
    next ({ path: '/WorkStation'})
  } else {
    next ()
  }
})

export default router