<template>
  <div class="home">
    <div class="home-card">
      <h2>🏠 首页 Home</h2>
      <p class="welcome-text">欢迎你，{{ username }}！</p>
      <div class="btn-group">
        <button class="btn primary" @click="$router.push('/about')">跳转到关于页面</button>
        <button class="btn danger" @click="logout">退出登录</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data(){
    return{
      username:''
    }
  },
  // 页面一加载就读取本地存储的用户名
  created() {
    this.username = localStorage.getItem('V2-username') || '访客'
  },
  methods: {
    logout() {
      //1.删除token
      localStorage.removeItem('token')
      //2/删除V2-username
      localStorage.removeItem('V2-username')
      //3.跳转到登录页面
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.home {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.home-card {
  background: #fff;
  padding: 50px 60px;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.home-card h2 {
  font-size: 28px;
  color: #303133;
  margin: 0 0 16px;
}

.welcome-text {
  font-size: 16px;
  color: #606266;
  margin: 0 0 30px;
}

.btn-group {
  display: flex;
  gap: 18px;
  justify-content: center;
}

.btn {
  padding: 12px 26px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn:active {
  transform: translateY(0);
}

.btn.primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #ffffff;
}

.btn.primary:hover {
  opacity: 0.9;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn.danger {
  background: linear-gradient(135deg, #f56c6c, #e04444);
  color: #fff;
}

.btn.danger:hover {
  opacity: 0.9;
  box-shadow: 0 4px 12px rgba(245, 108, 108, 0.3);
}
</style>