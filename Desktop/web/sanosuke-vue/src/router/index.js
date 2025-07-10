import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import WorksView from '../views/WorksView.vue'
import NewsView from '../views/NewsView.vue'
import RoomView from '../views/RoomView.vue'
import ContactView from '../views/ContactView.vue'
import PrivacyPolicyView from '../views/PrivacyPolicyView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  },
  {
    path: '/works',
    name: 'works',
    component: WorksView
  },
  {
    path: '/news',
    name: 'news',
    component: NewsView
  },
  {
    path: '/room',
    name: 'room',
    component: RoomView,
    beforeEnter: (to, from, next) => {
      // Roomページへの遷移時に少し遅延を入れる
      if (from.name !== 'room') {
        setTimeout(() => {
          next()
        }, 100) // 100msの遅延でアニメーションが開始される
      } else {
        next()
      }
    }
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView
  },
  {
    path: '/privacy-policy',
    name: 'privacy-policy',
    component: PrivacyPolicyView
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router 