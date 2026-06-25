import axios from 'axios'

const request = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 5000,
  withCredentials: true   // ← 添加这一行，让 axios 自动发送和接收 Cookie
})

export default request