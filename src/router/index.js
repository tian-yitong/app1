import vue from 'vue'
import Router from "vue-router"
vue.use(Router)
const router = new Router({
  mode: 'history',
  base: window.__POWERED_BY_QIANKUN__ ? '/test-web/' : '/',
  routes: [
    {
      path: '/app1',
      name: 'home',
      component: () => import('@/views/home.vue'),
      children: [
        {
          path: '/about',
          name: 'about',
          component: () => import('@/views/about.vue')
        },
        {
          path: '/link',
          name: 'link',
          component: () => import('@/views/link.vue')
        }
      ]
    },
    {
      path:"/ab1",
      component: () => import('@/views/about.vue')
    },
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/home.vue'),
      children: [
        {
          path: '/about',
          name: 'about',
          component: () => import('@/views/about.vue')
        },
        {
          path: '/link',
          name: 'link',
          component: () => import('@/views/link.vue')
        }
      ]
    },
  ]
})
export default router