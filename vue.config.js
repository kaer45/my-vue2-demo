module.exports = {
  devServer: {
    // 你想修改的前端启动端口在这里设置
    port: 8081,
    open: true, // 自动打开浏览器
    proxy: {
      // 匹配所有以 /api 开头的请求
      '/api': {
        target: 'http://localhost:8080', // 后端SpringBoot地址
        changeOrigin: true, // 允许跨域
        pathRewrite: {
          '^/api': '' // 把请求地址中的 /api 删掉
        }
      }
    }
  }
}