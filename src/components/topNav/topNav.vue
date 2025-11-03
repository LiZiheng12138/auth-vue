<template>
    <div class="topNav">
        <div class="topNav-left">
            <img :src="state.avatar" alt="logo" @click="state.showPopup = true">
            <div class="user-info">
                <span style="font-size: 16px;font-weight: 600;color: #000;">{{state.nickName}}</span>
                <span style="font-size: 10px;font-weight: 200;color: #666;">{{state.firmName}}</span>
            </div>
        </div>
        <div class="topNav-right">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-sousuo"></use>
            </svg>
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-tianjia"></use>
            </svg>
        </div>
        <van-popup v-model:show="state.showPopup" position="left" :style="{ height: '100%' ,width: '50%'}" />
    </div>
</template>
<script setup>
import { onMounted } from "vue";
import { defineProps, reactive } from "vue";

const state = reactive({
    index: 'home',
    nickName: '',
    firmName: '',
    avatar: '',
    showPopup: false,
});

onMounted(() => {
    const userInfo = JSON.parse(localStorage.getItem('user'));
    state.nickName = userInfo.nickName;
    state.firmName = userInfo.firmName;
    state.avatar = userInfo.avatar;
});
</script>

<style lang="scss" scoped>
.topNav {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    padding: 1vw;
    align-items: center;

    .topNav-left {
        display: flex;
        align-items: center;

        img {
            width: 10vw;
            height: 10vw;
            border-radius: 50%;
            margin-right: 1vw;
        }

        .user-info {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            margin-right: 5px;
        }
    }

    .topNav-right {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 15vw;
        height: 10vw;

        .icon{
            width: 6vw;
            height: 6vw;
        }
    }
}
</style>
