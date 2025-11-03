export function setToken(token) {
    localStorage.setItem('access_token', token);
  }
  
  export function getToken() {
    return localStorage.getItem('access_token');
  }