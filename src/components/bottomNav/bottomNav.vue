<template>
    <div class="bottomNav">
        <div class="item" v-show="state.index != 'message'" @click="change('message')">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-xiaoxi-copy"></use>
            </svg>
            <span>消息</span>
        </div>
        <!-- 选中样式 -->
        <div class="item" v-show="state.index == 'message'">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-xiaoxi"></use>
            </svg>
            <span color="#1296db">消息</span>
        </div>


        <div class="item" v-show="state.index != 'rili'" @click="change('rili')">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-rili"></use>
            </svg>
            <span>日历</span>
        </div>
        <!-- 选中样式 -->
        <div class="item" v-show="state.index == 'rili'">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-rili-copy"></use>
            </svg>
            <span color="#1296db">日历</span>
        </div>

        
            <div class="item" v-show="state.index != 'worktable'" @click="change('worktable')">
                <router-link to="/worktable"></router-link>
                <svg class="icon" aria-hidden="true">
                    <use xlink:href="#icon-gongzuotai2-copy"></use>
                </svg>
                <span>工作台</span>
            </div>
       
        <div class="item" v-show="state.index == 'worktable'">
            <router-link to="/worktable"></router-link>
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-gongzuotai2"></use>
            </svg>
            <span color="#1296db">工作台</span>
        </div>


        <div class="item" v-show="state.index != 'document'" @click="change('document')">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-wendang"></use>
            </svg>
            <span>云文档</span>
        </div>
        <div class="item" v-show="state.index == 'document'">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-wendang-copy"></use>
            </svg>
            <span color="#1296db">云文档</span>
        </div>


        <div class="item" v-show="state.index != 'book'" @click="change('book')">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-tongxunlu-copy"></use>
            </svg>
            <span>通讯录</span>
        </div>
        <div class="item" v-show="state.index == 'book'">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-tongxunlu"></use>
            </svg>
            <span color="#1296db">通讯录</span>
        </div>


        <div class="item" v-show="state.index == 'more'">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-gengduo-copy"></use>
            </svg>
            <span color="#1296db">更多</span>
        </div>
        <div class="item" v-show="state.index != 'more'" @click="change('more')">
            <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-gengduo"></use>
            </svg>
            <span>更多</span>
        </div>


        <!--加号图片地址： data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDov…2LjI1di02LjI1aC44MzR6Ii8+CiAgICA8L2c+Cjwvc3ZnPgo= -->
    </div>
</template>
<script setup>
import { reactive } from 'vue';
import { RouterLink, useRouter } from 'vue-router';

const router = useRouter();
const state = reactive({
    index: localStorage.getItem('page') || 'message',
    nickName: '',
    firmName: '',
    avatar: '',
    showPopup: false,
});


function change(index) {
    state.index = index;
    if (index == 'more') {
        state.showPopup = true;
    } else {
        state.showPopup = false;
    }
    router.push('/' + state.index);
}
</script>

<style lang="scss" scoped>
.bottomNav {
    width: 100%;
    height: 100%;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-around;


    .item {
        width: 15%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        color: #666;

        .icon {
            width: 5vw;
            height: 5vw;
        }

        span {
            font-size: 2.4vw;
            font-family: math;
            font-weight: lighter;
        }
    }
}
</style>