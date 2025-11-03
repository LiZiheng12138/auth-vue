<template>
  <div id="app" class="app" style="height: 100%;width: 100%;">
    <div class="prop" v-show="state.showProp">
      <div class="top">
        <img src="@/assets/img/login_back.png" alt="">
        <span>云书</span>
      </div>
      <p>先进团队 先用云书</p>
    </div>
    <router-view />
  </div>
</template>
<script setup>
import { Dialog } from "vant";
import { onMounted, reactive } from "vue";


const state = reactive({
  width: screen.width,
  height: screen.height,
  showProp: false,
  isPhone: true,
});
onMounted(() => {
  // if (state.width > 850) state.isPhone = false;
  // if (state.isPhone) {
  //   // 保存本次访问时间
  //   window.addEventListener("resize", () => {
  //     state.width = window.inserWidth;
  //     state.height = window.innerHeight;
  //   });
  //   // 2s后关闭广告
  //   setTimeout(() => {
  //     state.showProp = false;
  //   }, 2000);
  // } else {
  //   // Dialog.alert({
  //   //   title: '提示',
  //   //   message: '目前仅支持手机端用户使用,点击前往下载。',
  //   // }).then(() => {
  //   //   // on close
  //   //   window.location.href = 'http://www.baidu.com';
  //   // });
  // }
});
</script>
<style lang="scss">
#app {
  overflow: hidden;
  box-sizing: border-box;
  height: 100%;
  width: 100%;
  background-color: #fff;
}

.prop {
  width: 100%;
  height: 100%;
  background-color: #fff;
  padding-top: 140%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 999;

  .top {
    width: 100%;
    height: 10vw;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #666;
    font-size: 5vw;
    font-weight: bold;
    background-color: #fff;
    z-index: 1;

    img {
      width: 10vw;
      height: 10vw;
      object-fit: cover;
      margin-right: 2vw;
    }

    span {
      color: #666;
      font-size: 6vw;
      font-weight: bold;
    }
  }

  p {
    color: #666;
    text-align: center;
    font-size: 2vw;
    background-color: #fff;
    margin: 0;
    padding: 2vw;
  }

}
</style>
