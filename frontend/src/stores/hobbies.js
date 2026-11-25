import { defineStore } from 'pinia'
import { ref } from 'vue'
import { hobbies as hobbiesData } from '@/data'

export const useHobbiesStore = defineStore('hobbies', () => {
  const hobbies = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchHobbies = async () => {
    loading.value = true
    error.value = null
    
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 350))
    
    try {
      hobbies.value = [...hobbiesData]
    } catch (err) {
      error.value = '获取爱好列表失败'
    } finally {
      loading.value = false
    }
  }

  return {
    hobbies,
    loading,
    error,
    fetchHobbies
  }
})
