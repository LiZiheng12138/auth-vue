// 这里假设我们用Base64作为加密/编码方式，如果实际加密方式不同请更改解密逻辑
// 通用加密/解密方法，这里采用Base64演示
// 加密: 输入对象，输出base64字符串
function encryptObject(obj) {
  try {
    const jsonStr = JSON.stringify(obj);
    // btoa只支持ascii，如果需要支持中文，请使用escape/unescape
    return btoa(unescape(encodeURIComponent(jsonStr)));
  } catch (e) {
    console.error('加密失败:', e);
    return '';
  }
}

// 解密: 输入base64字符串，输出对象
function decryptToObject(str) {
  try {
    // atob只支持ascii，如果数据是中文请用decodeURIComponent/escape还原
    const decoded = decodeURIComponent(escape(atob(str)));
    return JSON.parse(decoded);
  } catch (e) {
    console.error('解密失败:', e);
    return null;
  }
}

const key = 'p8tQj7uG0QzqD2vSezqJg0b9b6xZnYkLkI8iK3fWf4c=';

// 新增: 导出要求密钥的加密解密函数
function encryptObjectWithKey(obj) {
  try {
    // 1. 将对象转换为JSON字符串
    const jsonStr = JSON.stringify(obj);
    // 2. 用密钥简单异或加密
    let encrypted = '';
    for (let i = 0; i < jsonStr.length; i++) {
      encrypted += String.fromCharCode(jsonStr.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    // 3. 转成base64
    return btoa(unescape(encodeURIComponent(encrypted)));
  } catch (e) {
    console.error('加密失败:', e);
    return '';
  }
}

function decryptToObjectWithKey(str) {
  try {
    // 1. base64解码
    const encrypted = decodeURIComponent(escape(atob(str)));
    // 2. 用密钥异或解密
    let decrypted = '';
    for (let i = 0; i < encrypted.length; i++) {
      decrypted += String.fromCharCode(encrypted.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    // 3. 解析JSON
    return JSON.parse(decrypted);
  } catch (e) {
    console.error('解密失败:', e);
    return null;
  }
}

export { encryptObjectWithKey, decryptToObjectWithKey };