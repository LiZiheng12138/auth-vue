<template>
  <div class="login-bg-glass">
    <transition name="fade-slide">
      <el-card class="login-card glassmorphism animated-card">
        <transition name="slide-fade">
          <h2 class="login-title animated-gradient-text">欢迎登录</h2>
        </transition>
        <transition name="zoom-in">
          <div class="input-group" >
            <el-input
              v-model="state.username"
              placeholder="用户名"
              prefix-icon="el-icon-user"
              class="glass-input"
              size="large"
              autofocus
            />
            <el-input
              v-model="state.password"
              placeholder="密码"
              prefix-icon="el-icon-lock"
              class="glass-input"
              size="large"
              show-password
              @keyup.enter="login"
              style="margin-top: 18px;"
            />
          </div>
        </transition>
        <transition name="button-pop">
          <button
            class="login-btn enhanced glass-btn"
            :class="{ loading: state.loading }"
            @click="login"
            :disabled="state.loading"
          >
            <span class="login-btn-text">登 录</span>
          </button>
        </transition>
        <transition name="loading-spin">
          <div v-if="state.loading" class="loading-spinner elevated">
            <el-icon>
              <Loading />
            </el-icon>
          </div>
        </transition>
      </el-card>
    </transition>
  </div>
</template>

<style scoped>
.login-bg-glass {
  min-height: 100vh;
  width: 100vw;
  background: linear-gradient(120deg, #ece9fa, #e0eafc 60%, #f4fbff 100%);
  background-size: 400% 400%;
  animation: glassyFlow 18s ease-in-out infinite;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: auto;
}

@keyframes glassyFlow {
  0% { background-position: 0% 75%; }
  50% { background-position: 100% 0%; }
  100% { background-position: 0% 75%; }
}

.glassmorphism {
  box-shadow: 0 8px 36px 0 rgba(125, 132, 255, 0.15),
              0 2.5px 10px 0 rgba(99, 102, 241, 0.10);
  border-radius: 22px;
  padding: 38px 32px 32px 32px;
  background: rgba(255, 255, 255, 0.48);
  backdrop-filter: blur(16px) saturate(175%);
  border: 2px solid rgba(230, 232, 255, 0.12);
  width: 370px;
  transition: box-shadow .18s;
}

.login-title {
  text-align: center;
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 26px;
  letter-spacing: 1px;
}
.animated-gradient-text {
  background: linear-gradient(90deg, #6aafe6, #7797fb 40%, #65d2e7 90%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.input-group {
  margin-bottom: 30px;
}
.glass-input :deep(.el-input__wrapper) {
  background: rgba(255,255,255,0.58) !important;
  border: 1.5px solid rgba(190, 190, 255, 0.22);
  box-shadow: 0 4px 20px rgba(155,175,255,.03);
  border-radius: 8px;
  padding: 2px 2px 2px 7px;
  font-size: 1.1em;
  transition: box-shadow .15s, border .15s;
}
.glass-input :deep(.el-input__inner) {
  background: transparent;
}

.login-btn {
  margin-top: 5px;
  width: 100%;
  padding: 13px;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(90deg, #7fbcfb, #79dac7 90%);
  border-radius: 9px;
  border: none;
  box-shadow: 0 2px 12px rgba(119,150,241,0.18);
  letter-spacing: 2px;
  cursor: pointer;
  outline: none;
  transition: background .2s, box-shadow .2s;
}
.login-btn:hover:not(:disabled) {
  background: linear-gradient(90deg, #6ca8f7, #52c0be 100%);
}

.login-btn:disabled,
.login-btn.loading {
  opacity: 0.68;
  cursor: not-allowed;
  filter: grayscale(50%);
}

.loading-spinner {
  margin: 18px auto 0;
  text-align: center;
}
</style>
  
  <script setup>
  import { Dialog } from "vant";
  import { onMounted, reactive } from "vue";
  import axios from 'axios';
  import { setToken } from '../../api/token';
  import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
  const router = useRouter();
  
  const state = reactive({
    username: '',
    password: '',
    showProp: false,
    isPhone: true,
  });
  onMounted(() => {
    if(!sessionStorage.getItem('isLogin')) {
      router.push('/authorize')
    }
  });

  const login = () => {
    // 表单提交
    const formData = new FormData();
    formData.append('username', state.username);
    formData.append('password', state.password);
    axios.post('http://localhost:8788/auth/login', formData, {  withCredentials: true // ✅ 允许跨域时携带 cookie/session
    }).then(res => {
      console.log(res);
      if(res.data.code == 200) {
        // 登录成功跳转授权页面
        router.push('/authorize');
        sessionStorage.setItem('isLogin', true);
        ElMessage.success('登录成功')
      } else {
        ElMessage.error(res.data.message)
      }
    }).catch(err => {
      console.log(err);
      ElMessage.error('登录失败')

    });
  }
  </script>

  <script>
  

  
  </script>
  
  <style>
  .login-card {
    width: 400px;
    margin: 100px auto;
    padding: 20px;
  }
  </style>