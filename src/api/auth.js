import axios from 'axios';
import { getToken } from '../utils/token';

export function apiClient() {
  const instance = axios.create({
    baseURL: '/api',
    headers: {
      'Authorization': `Bearer ${getToken()}`
    }
  });
  return instance;
}