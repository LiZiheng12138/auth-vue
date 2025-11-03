import { createStore } from "vuex";
import user from "./modules/user";
const store = createStore({
  state: {
    showRecord: false,  // 控制工作台-假勤弹窗
    recordRule: {},   // 假勤规则
  },
  getters: {},
  actions: {},
  mutations: {},
  modules: {
    user
  },
  
});

export default store;
