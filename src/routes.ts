import { createRouter, createWebHistory } from 'vue-router'
import Category from './views/Category.vue'
import Book from './views/Book.vue'
import Login from './views/Login.vue'
import { getCookie } from './services/Cookie';
import { decrypt, getCryptoKey } from './services/Encrypt';
import { checkAuth } from './api/AuthApi';

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes : [
    {
      path: '/',
      name: 'root',
      component: Login
    },
    {
      path: '/category',
      name: 'category',
      component: Category,
      meta: {
        requiresAuth:true
      }
    },
    {
      path: '/book',
      name: 'book',
      component: Book,
      meta: { requiresAuth: true }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('./views/AboutView.vue')
    },
  ],
})

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {

    const cookieValue = getCookie('token');

    if(!cookieValue){
      console.log("dikembalikan karena cookie gak ada");
      return '/';
    }

    const {tag, ciphertext, nonce} = JSON.parse(atob(cookieValue));
    const cryptoKey = await getCryptoKey();
    const data = await decrypt({tag, ciphertext, nonce}, cryptoKey);
    try{

      const isTokenValid = await checkAuth(data);
  
      if(!isTokenValid){
        console.log("dikembalikan karena cookie gak valid");
        return '/';
      }
    }catch(error){
      console.log(error);
      return false;
    }

    return true
  }
});

export default router
