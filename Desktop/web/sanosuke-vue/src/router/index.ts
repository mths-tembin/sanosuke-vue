import { createRouter, createWebHistory } from 'vue-router'
import WorksView from '../views/WorksView.vue'
import HomeView from '../views/HomeView.vue'
import NewsView from '../views/NewsView.vue'
import RoomView from '../views/RoomView.vue'
import ContactView from '../views/ContactView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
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
      meta: {
        requiresFullscreen: true
      }
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView
    }
  ]
})

// ルーターガード
router.beforeEach((to, from, next) => {
  // Roomページへの遷移時
  if (to.name === 'room') {
    // 少し遅延を入れてアニメーション効果を演出
    setTimeout(() => {
      next()
    }, 100)
  } else {
    next()
  }
})

export default router
