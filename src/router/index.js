import Vue from 'vue'
import VueRouter from 'vue-router'
import Login from '../components/Login.vue'
import Home from '../components/Home.vue'
import About from '../components/About.vue'

Vue.use(VueRouter)

// 配置路由规则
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
        component: Home
    },
    {
        path: '/about',
        name: 'About',
        component: About
    }
]

const router = new VueRouter({
    mode: 'hash',
    routes
})

// ========== 全局前置路由守卫 ==========
router.beforeEach((to, from, next) => {
  // 获取登录凭证，登录成功后存入localStorage
  const token = localStorage.getItem('token')

  // 情况1：想去登录页
  if (to.path === '/login') {
    // 如果已经登录，禁止进入登录页，直接跳首页
    if (token) {
      next('/home')
    } else {
      // 未登录，正常进入登录页
      next()
    }
  } else {
    // 情况2：想去home/about等需要权限的页面
    if (token) {
      // 存在token，已登录，放行
      next()
    } else {
      // 没有登录，强制跳登录页
      next('/login')
    }
  }
})

export default router