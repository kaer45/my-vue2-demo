<template>
  <div class="home">
    <div class="home-card">
      <h2>🏠 首页 Home</h2>
      <p class="welcome-text">欢迎登录系统！</p>
      <button class="jump-btn" @click="$router.push('/about')">跳转到关于页面</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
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

.jump-btn {
  padding: 12px 26px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #ffffff;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.jump-btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.jump-btn:active {
  transform: translateY(0);
}
</style>