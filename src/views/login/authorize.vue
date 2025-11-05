<template>
  <!-- 动态渐变背景层 -->
  <div class="auth-gradient-bg">
    <transition name="fade-slide">
      <el-card class="authorize-card glassmorphism animated-card">
        <!-- 标题，带柔和渐变、高级动效 -->
        <transition name="slide-fade">
          <h2 class="animated-title">
            <span class="animated-gradient-text">✨ {{ state.appName }}应用需要获取您的授权 ✨</span>
          </h2>
        </transition>
        <!-- 信息提示卡片 -->
        <transition name="zoom-in">
          <div class="info highlight-box glass-info">
            <p>
              <span class="icon-lock-round"></span>
              此操作将允许应用访问您的用户信息。
            </p>
          </div>
        </transition>
        <!-- 授权按钮 绿色按钮 -->
        <transition name="button-pop">
          <button
            class="authorize-btn enhanced green-btn"
            :class="{ loading: state.authorizing }"
            @click="handleAuthorize"
            :disabled="state.authorizing"
            style="display: flex;align-items: center;justify-content: center;width: 300px;margin: auto;"
          >
            <!-- <span class="authorize-btn-icon left">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" fill="#e6f7ff" opacity="0.7"/>
                <path d="M12 7v5l3 3" stroke="#007AFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 3a9 9 0 1 0 9 9" stroke="#0693e3" opacity="0.3"/>
              </svg>
            </span> -->
            <span class="authorize-btn-text">确认授权</span>
            <!-- <span class="authorize-btn-icon right">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14" stroke="#007AFF" stroke-width="2" stroke-linecap="round"/>
                <polyline points="15 8 19 12 15 16" stroke="#007AFF" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span> -->
          </button>
        </transition>
        <!-- 加载指示动画 -->
        <transition name="loading-spin">
          <div v-if="state.authorizing" class="loading-spinner elevated">
            <el-icon>
              <Loading />
            </el-icon>
          </div>
        </transition>
      </el-card>
    </transition>
  </div>
</template>

<script setup>
import { onMounted, reactive } from "vue";
import axios from "axios";
import { useRouter, useRoute } from "vue-router";
import { decryptToObjectWithKey,encryptObjectWithKey } from '@/plugins/base64Decrypt';
import { ElMessage } from "element-plus";

const router = useRouter();
const route = useRoute();
const state = reactive({
  authorizing: false,
  appName: '',
  redirectUrl: '',
  clientId: '',
  clientSecret: '',
  scope: '',
  oauthState: ''
});
onMounted(() => {
   getUrlParams();
   checkLogin();
  });

// 解析 URL 参数，获取应用名称、重定向url、client_id、scope、state
function getUrlParams() {
  // 例子：url?params=xxxxx
  let encStr = route.query.params;
  // let encStr1 = 'CxoQIhlmETdYc0BT5qGT5a2i5Lun6Z6g5Li1WF1oElgFVRdeHi02LARuUWtTHjxAXHhJWxFbFFcfIxxAT38HaUNeIEEFCxMSBGUDSBVSTVAcNQE8DyoFaxRLLVwKPxdDL1pSAlY2AkcHalY+Fhk1RVR/RwwXOBRYQANARAsyHzUMbkdrTh4vRA51XE9BWQNLJTUaX1d9EuahhuWsquS7oOmet+S5olR/Rw8ZLQtFCl8Vbg01TGNJJxw+S1NkHAklAFAMVgJOA2tSAE1+HzUJAhxEHiZKHgk9DB8EXQ1ZHT4IN0lgSS9XBSNCERsBFlkfF1AEI0dRGitYIA1TaBAANRcJGWhdEhBKCkcUPUx1STocLU8BaQlEPBFDEAdfFxsjDFMaLEInDUt8AkZgSlhdaAFfDlETQS4yCCwDO0lzGg4jQxR6EFwFSBhPVixGFRMoXDkLBhJaECYNDVNwRVcKSRAbDjIILAM7STQ='
  // console.log('encStr',encStr) ;
  // console.log('encStr1',encStr1) ;
  // console.log('equals', encStr == encStr1);
  
    
  // console.log('解密结果', decryptToObjectWithKey(encStr1));

  if (!encStr) {
    console.log('sdahfona11111111');
      encStr = sessionStorage.getItem('auth_params_enc') || '';
  } else {
      encStr = decodeURIComponent(encStr); // ✅ URL 解码
  }
  console.log('encStr',encStr);

  
  let decryptedParams = {};
  if (encStr) {
    // 需要保存参数 
    sessionStorage.setItem('auth_params_enc', encStr);
    try {
      console.log('加密参数::',encStr);
      // Base64解码
      // decryptedParams = JSON.parse(encStr);
      let decryptedParams = decryptToObjectWithKey(encStr)
      console.log('解密结果111111111::',decryptedParams);
      state.appName = decryptedParams.appName || '';
      state.redirectUrl = decryptedParams.redirectUrl || '';
      state.clientSecret = decryptedParams.clientSecret || '';
      state.clientId = decryptedParams.clientId || '';
      state.scope = decryptedParams.scope || '';
      state.oauthState = encodeURIComponent(JSON.stringify(decryptedParams.state)) || '';
      console.log(state);
      
    } catch (e) {
      console.error('参数解析失败:', e);
      //提示参数错误 用el-message
      ElMessage.error('参数错误');
    }
  } else {
    ElMessage.error('参数错误');
  }
}

//判断是否需要登录
async function checkLogin() {
  // let isLogin = sessionStorage.getItem('isLogin');
  // // if (isLogin) return;
  // // 发起授权请求，根据请求结果判断是否要登录
  // axios.get(`http://localhost:8788/oauth2/authorize?response_type=code&client_id=${state.clientId}&redirect_uri=${state.redirectUrl}&scope=${state.scope}&state=${state.oauthState}`, {
  //   withCredentials: true
  // }).then(res => {
  //   // 假定返回的code为401未登录，需要跳转到登录页
  //   if (res.data && res.data.code === 401) {
  //     sessionStorage.removeItem('isLogin');
  //     router.push('/login');
  //   } 
  //   // 其他情况正常进入授权流程（此处可根据实际需要扩展）
  // }).catch(err => {
  //   // 如果请求出错，也可以认为未登录，跳转到登录页
  //   sessionStorage.removeItem('isLogin');
  //   router.push('/login');
  // });
}


function handleAuthorize() {
  state.authorizing = true;
  // 假设授权请求需要带上用户已登录信息
  // 发起授权码申请（或其它授权流程，按你的后端API实现）
  try {
      console.log("参数：", state.clientId, state.clientSecret, state.redirectUrl);
      
     // 使用解密后的参数构建授权URL
     window.location.href = `http://localhost:8788/oauth2/authorize?response_type=code&client_id=${state.clientId}&redirect_uri=${state.redirectUrl}&scope=${state.scope}&state=${state.oauthState}`;
    // 否则授权失败逻辑可自定义
  } catch (err) {
    console.error("授权失败", err);
    router.push('/login')
  } finally {
    state.authorizing = false;
  }
}
</script>

<style>
body, #app, html {
  height: 100%;
  margin: 0;
  padding: 0;
}

#app {
  min-height: 100vh;
  /* 使用更宽的渐变背景 */
  background: linear-gradient(270deg, #fafafa, #eff0f5, #f2f2fb, #f2f3fa);
  background-size: 400% 400%;
  animation: gradientFlow 15s ease-in-out infinite;
}

@keyframes gradientFlow {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.authorize-card {
  width: 400px;
  margin: 100px auto;
  padding: 20px;
  text-align: center;
  /* background: rgba(255, 255, 255, 0.82); */
  box-shadow: 0 4px 24px 0 rgba(125, 132, 255, 0.13),
              0 1.5px 5px 0 rgba(99, 102, 241, 0.07);
  border-radius: 16px;
  backdrop-filter: blur(4px);
}

.authorize-card .info {
  margin: 20px 0;
  color: #445;
  font-size: 16px;
}

button {
  padding: 8px 24px;
  font-size: 16px;
  cursor: pointer;
  background: #00b7ee;
  color: white;
  border: none;
  border-radius: 4px;
  transition: background 0.25s;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.07);
}

button:hover:not(:disabled) {
  background: #d8dbfd;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
