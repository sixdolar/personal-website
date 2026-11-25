// Mock API 模块 - 纯前端模式
// 模拟后端API响应，保持接口形式不变

import { profile, skills, projects, hobbies } from '@/data'

// 模拟延迟
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

// 模拟 API 响应格式
const mockResponse = (data) => ({
  data: {
    success: true,
    message: 'success',
    data: data
  }
})

// 简易 mock 接口对象
const api = {
  defaults: {
    headers: {
      common: {}
    }
  },

  // GET 请求
  get: async (url) => {
    await delay()
    
    if (url === '/profile' || url.startsWith('/profile/')) {
      return mockResponse(profile)
    }
    if (url === '/skills' || url.startsWith('/skills/')) {
      return mockResponse(skills)
    }
    if (url === '/projects' || url.startsWith('/projects/')) {
      return mockResponse(projects)
    }
    if (url === '/hobbies' || url.startsWith('/hobbies/')) {
      return mockResponse(hobbies)
    }
    if (url === '/resume/download') {
      // 简历下载在 AboutSection 中单独处理
      return mockResponse(null)
    }
    
    return mockResponse(null)
  },

  // POST 请求
  post: async (url, data) => {
    await delay()
    
    if (url === '/auth/login') {
      return mockResponse({
        token: 'mock-jwt-token-' + Date.now(),
        username: data?.username || 'admin'
      })
    }
    if (url === '/auth/send-code') {
      return mockResponse(null)
    }
    
    return mockResponse(data)
  },

  // PUT 请求
  put: async (url, data) => {
    await delay()
    return mockResponse(data)
  },

  // DELETE 请求
  delete: async (url) => {
    await delay()
    return mockResponse(null)
  },

  // 请求拦截器占位（兼容旧代码）
  interceptors: {
    request: { use: () => {} },
    response: { use: () => {} }
  }
}

export default api
