import { createRouter, createWebHistory } from 'vue-router';
import CreatePoint from '../views/CreatePoint.vue';
import EditPoint from '../views/EditPoint.vue';
import Home from '../views/Home.vue';
import Login from '../views/Login.vue';
import PasswordRecovery from '../views/PasswordRecovery.vue';
import PasswordReset from '../views/PasswordReset.vue'; 
import Register from '../views/Register.vue';
import AccessDenied from '../views/AccessDenied.vue'; // Importa la vista de acceso denegado

const routes = [
  {
    path: '/',
    name: 'main',
    component: Login
  },
  {
    path: '/create-point',
    name: 'create-point',
    component: CreatePoint,
    meta: { requiresAuth: true, requiresRole: 'voluntario' }
  },
  {
    path: '/edit-point/:index',
    name: 'edit-point',
    component: EditPoint,
    props: true,
    meta: { requiresAuth: true, requiresRole: 'voluntario' }
  },
  {
    path: '/home',
    name: 'home',
    component: Home,
    meta: { requiresAuth: true, requiresRole: 'voluntario' }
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
  {
    path: '/reset/:token', // Ruta para restablecer la contraseña con parámetro dinámico ":token"
    name: 'reset',
    component: PasswordReset,
    props: true
  },
  {
    path: '/access-denied',
    name: 'access-denied',
    component: AccessDenied
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const user = JSON.parse(localStorage.getItem('user'));

  if (requiresAuth && !user) {
    next('/login');
  } else if (requiresAuth && user && to.meta.requiresRole && user.role !== to.meta.requiresRole) {
    next('/access-denied');
  } else {
    next();
  }
});

export default router;
