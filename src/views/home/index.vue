<template>
  <div class="home-container">
    <el-card class="home-card">
      <h2>欢迎进入首页</h2>
      <p>您已成功登录并完成授权，可以开始使用应用。</p>
      <button
              class="login-btn enhanced glass-btn"
              :class="{ loading: state.loading }"
              @click="login"
              :disabled="state.loading"
            >去授权</button>
      <div class="token-info" >
        <div>
          <strong>Access Token:</strong>
          <span>{{ state.access_token }}</span>
        </div>
        <div>
          <strong>Refresh Token:</strong>
          <span>{{ state.refresh_token }}</span>
        </div>
  
      </div>
    </el-card>
  </div>
  </template>
  <script setup>
  import { onMounted,reactive } from "vue";
  import { decryptToObjectWithKey,encryptObjectWithKey } from '@/plugins/base64Decrypt';
  
  import axios from "axios";
  import router from "../../router";
  
  const state = reactive({
      access_token: '',
      refresh_token: ''
  });
  
  function login(){
    let testParams = {
      appName: '栗子云音乐',
      redirectUrl: 'http://localhost:8789/appUser/auth/callback',
      clientId: 'demo-client',
      scope: 'openid',
      state: {
      appName: '栗子云音乐',
      redirectUrl: 'http://localhost:8789/appUser/auth/callback',
      clientId: 'demo-client',
      scope: 'openid',
      state: 'http://localhost:8003/',
      clientSecret : 'demo-secret'
    },
      clientSecret : 'demo-secret'
    }
    let params = encryptObjectWithKey(testParams);
    console.log(params);
    
  
    console.log('解密密参数::',decryptToObjectWithKey(params));
  
    // 携带加密参数跳转到授权页
    window.location.href = `http://localhost:8003/#/authorize?params=${encodeURIComponent(params)}`;
  }
  
  
  // 你需要实现的setToken方法，请替换成自己的实际实现
  // 这里演示：保存token到localStorage
  function setToken(tokenData) {
    localStorage.setItem('access_token', tokenData.access_token);
    localStorage.setItem('refresh_token', tokenData.refresh_token);
    state.access_token = tokenData.access_token;
    state.refresh_token = tokenData.refresh_token;
  }
  
  function getCodeFromUrl() {
    // const urlParams = new URLSearchParams(window.location.search);
    // return urlParams.get('code');
  }
  
  async function exchangeCodeForToken(code) {
    // 请根据你的接口文档调整请求方式和参数
    try {
      // const response = await axios.post("http://localhost:8788/oauth2/token", {
      //   grant_type: "refresh_token",
      //   code: code,
      //   redirect_uri: "http://127.0.0.1:8080/home",
      //   client_id: "demo-client"
      // });
      const params = new URLSearchParams();
    params.append("grant_type", "authorization_code");
    params.append("code", code);
    params.append("redirect_uri", "http://localhost:8789/appUser/auth/callback");
    params.append("client_id", "demo-client");
    params.append("client_secret", "demo-secret");
    params.append('state',  btoa('http://localhost:8003/'))
  
    const res = await axios.post("http://localhost:8788/oauth2/token", params, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      withCredentials: true
    });
    setToken(res.data);
    return res.data;
      console.log(res.data);
      // 假设返回数据是标准OAuth2 token响应
      setToken(res.data);
    } catch (err) {
      console.error("获取token失败", err);
    }
  }
  
  onMounted(() => {
    // const code = getCodeFromUrl();
    // if (code) {
    //   exchangeCodeForToken(code);
    // }
    // sessionStorage.getItem()
    // axios.get()
  });
  </script>
  
  <style >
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
  