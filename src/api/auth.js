import request from './index'

// 登录
export const login = (data) => request.post('/api/auth/login', data)

// 获取当前用户
export const getCurrentUser = () => request.get('/api/auth/current')

// 退出登录
export const logout = () => request.post('/api/auth/logout')