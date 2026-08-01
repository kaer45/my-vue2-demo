import Vue from 'vue'
import VueRouter from 'vue-router'
import Login from '../components/Login.vue'
import Home from '../components/Home.vue'
import About from '../components/About.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true } // 需要登录
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { requiresAuth: true } // 需要登录
  }
]

const router = new VueRouter({
  mode: 'hash',
  routes
})

// 全局前置守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  // 方案核心：判断目标路由是否标记【需要登录】
  if (to.meta.requiresAuth) {
    // 需要登录
    if (token) {
      next()
    } else {
      // 无token，强制跳转登录页
      next('/login')
    }
  } else {
    // 不需要登录的页面（登录页）
    if (token && to.path === '/login') {
      // 已登录，禁止再次进入登录页
      next('/home')
    } else {
      next()
    }
  }
})

export default router