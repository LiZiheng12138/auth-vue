// 默认密钥
const DEFAULT_KEY = 'p8tQj7uG0QzqD2vSezqJg0b9b6xZnYkLkI8iK3fWf4c=';

/**
 * 使用凯撒密码加密JSON对象
 * @param {Object} obj - 要加密的JSON对象
 * @param {string} key - 加密密钥（可选）
 * @returns {string} 加密后的字符串
 */
function encryptObjectWithKey(obj) {
    try {
      let key = DEFAULT_KEY;

        // 1. 将对象转换为JSON字符串
        const jsonStr = JSON.stringify(obj);
        
        // 2. 使用凯撒密码加密（移位3）
        let encrypted = '';
        for (let i = 0; i < jsonStr.length; i++) {
            let charCode = jsonStr.charCodeAt(i);
            
            // 对字母字符进行凯撒加密
            if ((charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122)) {
                let base = charCode >= 97 ? 97 : 65;
                encrypted += String.fromCharCode((charCode - base + 3) % 26 + base);
            } else {
                // 非字母字符保持不变
                encrypted += jsonStr[i];
            }
        }
        
        // 3. 使用密钥进行异或加密
        let finalEncrypted = '';
        for (let i = 0; i < encrypted.length; i++) {
            finalEncrypted += String.fromCharCode(
                encrypted.charCodeAt(i) ^ key.charCodeAt(i % key.length)
            );
        }
        
        // 4. 转换为Base64
        return btoa(unescape(encodeURIComponent(finalEncrypted)));
    } catch (error) {
        console.error('加密失败:', error);
        return null;
    }
}

/**
 * 解密使用凯撒密码加密的JSON字符串
 * @param {string} encryptedStr - 加密后的字符串
 * @param {string} key - 解密密钥（可选）
 * @returns {Object} 解密后的JSON对象
 */
function decryptToObjectWithKey(encryptedStr) {
  let key = DEFAULT_KEY;
    try {
        // 1. Base64解码
        const base64Decoded = decodeURIComponent(escape(atob(encryptedStr)));
        
        // 2. 使用密钥进行异或解密
        let xorDecrypted = '';
        for (let i = 0; i < base64Decoded.length; i++) {
            xorDecrypted += String.fromCharCode(
                base64Decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length)
            );
        }
        
        // 3. 使用凯撒密码解密（反向移位3）
        let decrypted = '';
        for (let i = 0; i < xorDecrypted.length; i++) {
            let charCode = xorDecrypted.charCodeAt(i);
            
            // 对字母字符进行凯撒解密
            if ((charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122)) {
                let base = charCode >= 97 ? 97 : 65;
                // 解密是反向移位（26-3=23）
                decrypted += String.fromCharCode((charCode - base + 23) % 26 + base);
            } else {
                // 非字母字符保持不变
                decrypted += xorDecrypted[i];
            }
        }
        
        // 4. 解析为JSON对象
        return JSON.parse(decrypted);
    } catch (error) {
        console.error('解密失败:', error);
        return null;
    }
}
export { encryptObjectWithKey, decryptToObjectWithKey };