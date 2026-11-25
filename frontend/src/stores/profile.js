import { defineStore } from 'pinia'
import { ref } from 'vue'
import { profile as profileData } from '@/data'

export const useProfileStore = defineStore('profile', () => {
  const profile = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchProfile = async () => {
    loading.value = true
    error.value = null
    
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 300))
    
    try {
      profile.value = { ...profileData }
    } catch (err) {
      error.value = '获取个人资料失败'
    } finally {
      loading.value = false
    }
  }

  return {
    profile,
    loading,
    error,
    fetchProfile
  }
})
