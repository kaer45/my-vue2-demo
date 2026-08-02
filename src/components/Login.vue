<template>
  <div class="login-container">
    <div class="login-box">
      <h2 class="title">系统登录</h2>

      <div class="item">
        <label>账号</label>
        <input
          v-model="username"
          placeholder="请输入账号"
        />
      </div>

      <div class="item">
        <label>密码</label>
        <input
          v-model="password"
          type="password"
          placeholder="请输入密码"
        />
      </div>

      <!-- 错误提示 -->
      <p class="error" v-if="errorMsg">{{ errorMsg }}</p>

      <button class="login-btn" @click="login">登录</button>
    </div>
  </div>
</template>

<script>
import { loginApi } from '../api/login.js'
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: '',
      errorMsg: ''
    }
  },
  methods: {
    async login() {
      // 1.表单校验
      if (!this.username) {
        this.errorMsg = '账号不能为空'
        return
      }
      if (!this.password) {
        this.errorMsg = '密码不能为空'
        return
      }
      // 清空错误信息
      this.errorMsg = ''

      try {
        // 调用后端登录接口
        const res = await loginApi({
          username: this.username,
          password: this.password
        })
        // 根据你后端返回的数据格式修改判断条件
        if (res.code === 1) {
          alert('登录成功')
          // 后端返回token，保存到本地
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('V2-username',res.data.username)
          this.$router.push('/home')
        } else {
          this.errorMsg = res.msg
        }
      } catch (err) {
        this.errorMsg = '网络异常，请稍后重试'
      }
    }
  }
}
</script>

<style scoped>
/* 页面背景铺满 */
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-box {
  width: 380px;
  background: #ffffff;
  padding: 40px 35px;
  border-radius: 14px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
}

.title {
  text-align: center;
  color: #333;
  margin: 0 0 30px;
  font-size: 24px;
  font-weight: 600;
}

.item {
  margin: 20px 0;
}

.item label {
  display: block;
  font-size: 14px;
  color: #555;
  margin-bottom: 6px;
}

.item input {
  box-sizing: border-box;
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #dcdfe6;
  border-radius: 8px;
  font-size: 15px;
  transition: border-color 0.25s;
  outline: none;
}

.item input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.18);
}

.error {
  color: #f56c6c;
  font-size: 13px;
  margin: 4px 0 12px;
  padding-left: 4px;
}

.login-btn {
  width: 100%;
  padding: 13px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 0.25s;
}

.login-btn:hover {
  opacity: 0.9;
}

.login-btn:active {
  opacity: 0.8;
}
</style>