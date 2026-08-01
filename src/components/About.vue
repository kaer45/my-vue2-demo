<template>
  <div class="about">
    <div class="about-card">
      <h2>📄 关于 About</h2>
      <p class="desc">Vue2 + vue-router3 前端练习项目</p>

      <div class="intro">
        <p>👨‍🎓 作者：李政</p>
        <p>🏫 成都信息工程大学｜计算机专业 大三</p>
        <p>🏆 竞赛经历：蓝桥杯国一、四川省赛铜牌、重庆市赛银牌</p>
        <p>💻 技术栈：Java后端、Vue2、嵌入式Linux、算法开发</p>
        <p class="tip">本项目用于学习路由跳转、组件开发与页面布局美化</p>
      </div>

      <div class="btn-group">
        <button class="btn" @click="$router.go(-1)">返回上一页</button>
        <button class="btn primary" @click="$router.push('/home')">回到首页</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.about {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.about-card {
  background: #fff;
  padding: 50px 60px;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 520px;
}

.about-card h2 {
  font-size: 28px;
  color: #303133;
  margin: 0 0 16px;
}

.desc {
  font-size: 16px;
  color: #606266;
  margin: 0 0 24px;
}

.intro {
  text-align: left;
  padding: 20px;
  background-color: #f7f8fc;
  border-radius: 12px;
  margin-bottom: 32px;
}
.intro p {
  margin: 10px 0;
  font-size: 15px;
  color: #444;
}
.intro .tip {
  margin-top:16px;
  color:#888;
  font-size:14px;
}

.btn-group {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.btn {
  padding: 12px 26px;
  border: 1px solid #667eea;
  border-radius: 8px;
  background: #ffffff;
  color: #667eea;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

.btn:active {
  transform: translateY(0);
}

.btn.primary {
  border: none;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
}

.btn.primary:hover {
  opacity: 0.9;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}
</style>