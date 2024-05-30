import { createRouter, createWebHistory } from 'vue-router'
import CreatePoint from '../views/CreatePoint.vue'
import EditPoint from '../views/EditPoint.vue'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import PasswordRecovery from '../views/PasswordRecovery.vue'
import Register from '../views/Register.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: Login
    },
    {
      path: '/create-point',
      name: 'create-point',
      component: CreatePoint
    },
    {
      path: '/edit-point/:index',
      name: 'edit-point',
      component: EditPoint,
      props: true
    },
    {
      path: '/home',
      name: 'home',
      component: Home
    },
    {
      path: '/login',
      name: 'login',
      component: Login
    },
    {
      path: '/register',
      name: 'register',
      component: Register
    },
    {
      path: '/password-recovery',
      name: 'password-recovery',
      component: PasswordRecovery
    },

  ]
})

export default router
