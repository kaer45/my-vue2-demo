import axios from 'axios'

// 创建axios实例
const service = axios.create({
  baseURL: '/api', // 后端接口基础地址，根据你的后端修改
  timeout: 10000 // 请求超时时间
})

// 请求拦截器：每次请求自动带上token
service.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    // 请求头携带token，后端从header获取凭证
    config.headers.Authorization = token
  }
  return config
}, error => {
  return Promise.reject(error)
})

// 响应拦截器：统一处理返回结果、异常
service.interceptors.response.use(response => {
  return response.data
}, error => {
  // 举例：后端返回code=0,token失效，自动退出登录跳转到登录页
  if (error.response && error.response.code === 0) {
    localStorage.removeItem('token')
    location.href = '/#/login'
  }
  return Promise.reject(error)
})

export default service