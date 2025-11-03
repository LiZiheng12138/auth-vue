import request from "@/api/request";
import qs from "qs";
export function httpPost(url, data) {
  return request({
    url: url,
    method: "post",
    headers: {
      'Content-Type': "application/x-www-form-urlencoded; charset=UTF-8"
    },
    data: qs.stringify(data)
  });
}

// 设置请求头
export function httpUpload(url, data) {
  return request({
    url: url,
    method: "post",
    data: data,
  });
}

export function httpPostV1(url, data) {
  return request({
    url: url,
    method: "post",
    data: JSON.stringify(data),
    headers: {
      'Content-Type': 'application/json; charset=UTF-8'
    },
  });
}


export function httpGet(url, data) {
  return request({
    url: url,
    method: "get",
    params: data,
    //设置请求头表单类型
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
  });
}

export function httpGetImg(url) {
  return request({
    url: url,
    method: "get",
    responseType: "blob",
  });
}

