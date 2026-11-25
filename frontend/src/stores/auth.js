import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 纯前端模式下的认证状态管理
// 由于没有后端，这里简化为本地存储的简单开关
export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || '')
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value)

  const initAuth = () => {
    if (token.value) {
      user.value = { username: 'admin' }
    }
  }

  return {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    initAuth
  }
})
