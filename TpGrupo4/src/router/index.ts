import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';

// Definir las rutas
const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About }
];

// Crear una instancia de router
const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;