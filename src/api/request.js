import axios from "axios";
import { Toast } from "vant";
import router from "@/router/index.js";
import qs from "qs";
axios.defaults.headers["Content-Type"] = "application/json; charset=UTF-8";


axios.defaults.withCredentials = false


export default function request(options) {
  return new Promise((resolve, reject) => {
    // 创建axios实例
    const service = axios.create({
      // axios中请求配置有baseURL选项，表示请求URL公共部分
      baseURL: 'http://pan.lizipig.cn:10010', //baseURL 将会被加在 url 前面。
      // baseURL: 'http://192.168.3.192:10010', //baseURL 将会被加在 url 前面。
      // 超时
      timeout: 100000,
      withCredentials: false // 是否允许带cookie这些
    });
    // request拦截器
    service.interceptors.request.use(
      async (config) => {
        if (config.url.includes('/upload/files/zip')) {
          config.headers['Content-Type'] = 'multipart/form-data';
        } else {
          const accessToken = localStorage.getItem('access_token');
          if (accessToken) {
            config.headers.Authorization = `${accessToken}`;
          }
          switch (config.method) {
            case "get":
              config.params = config.params;
              break;
            case "post":
              // config.headers["Content-Type"] =
              //   "application/x-www-form-urlencoded; charset=UTF-8";
              // config.data = qs.stringify(config.data);
              break;
            default:
          }
        }

        return config;
      },
      (error) => {
        Toast.clear();
        console.log("请求出错");
        console.log(error);
        Promise.reject(error);
      } //请求拦截器的报错处理
    );

    // 响应拦截器
    service.interceptors.response.use(
      (res) => {
        try {
          let config = res
          // let access_token = res.headers['access_token'];
          // let refresh_token = res.headers['refresh_token'];
          // if (access_token && refresh_token) {
          //   localStorage.setItem('access_token', access_token);
          //   localStorage.setItem('refresh_token', refresh_token);
          // }
          const handleErrCode = res.data.code;
          // if (handleErrCode == 401) {
          //   console.log(router.currentRoute.value.path);
          //   // 需要登录
          //   if (router.currentRoute.value.path != "/login") {
          //     router.push("/login");
          //   }

          //   // 需要刷新token
          // }
          //如果是图片直接返回
          if (config.config.responseType === 'blob') {
            resolve(res.data);
          }
          if (config.config.url.includes('/logout')) {
            resolve(res.data);
          }
          if (handleErrCode == 401) {
            // 使用refresh token请求新的access token
            const refreshToken = localStorage.getItem('refresh_token');
            console.log("刷新token", refreshToken);
            axios.post('http://www.lizipig.cn:10010/system/user/reflush/token', refreshToken).then(res => {
              if (res.data.code === 200) {
                // 保存新的access token和refresh token
                localStorage.setItem('access_token', res.data.data.access_token);
                localStorage.setItem('refresh_token', res.data.data.refresh_token);
                // 重新发送失败的请求
                config.headers['Authorization'] = res.data.data.access_token;
                //设置请求头tok en
                config.config.headers = {
                  ...config.config.headers,
                  Authorization: res.data.data.access_token
                };
                console.log("重新发送失败的请求", config.config);
                axios.request(config.config).then(res => {
                  resolve(res.data);
                })
              } else {
                // refresh token也过期，需要重新登录
                router.push("/login");
              }
            });
          } else {
            resolve(res.data);
          }
        } catch (error) {
          Toast.clear();
          console.log("err" + error);
          let { message } = error;
          if (message == "Network Error") {
            message = "网络异常，请检查网络";
          } else if (message.includes("timeout")) {
            message = "系统接口请求超时，请检查网络";
          } else if (message.includes("Request failed with status code")) {
            message = "系统接口" + message.substr(message.length - 3) + "异常";
          }
          Toast({
            message: message,
            type: "error",
            duration: 5 * 1000
          });
          resolve(res.data);
        }


      },
      (error) => {
        Toast.clear();
        console.log("err" + error);
        let { message } = error;
        if (message == "Network Error") {
          message = "网络异常，请检查网络";
          error.message = "网络异常，请检查网络";
        } else if (message.includes("timeout")) {
          message = "系统接口请求超时，请检查网络";
          error.message = "系统接口请求超时，请检查网络";
        } else if (message.includes("Request failed with status code")) {
          message = "系统接口" + message.substr(message.length - 3) + "异常";
          error.message = "系统接口" + message.substr(message.length - 3) + "异常";
        }
        Toast({
          message: message,
          type: "error",
          duration: 5 * 1000
        });

        return Promise.resolve(error.message);
      }
    );
    service(options);
  });
}
