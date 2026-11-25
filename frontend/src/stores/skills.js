import { defineStore } from 'pinia'
import { ref } from 'vue'
import { skills as skillsData } from '@/data'

export const useSkillsStore = defineStore('skills', () => {
  const skills = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchSkills = async () => {
    loading.value = true
    error.value = null
    
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 400))
    
    try {
      skills.value = [...skillsData]
    } catch (err) {
      error.value = '获取技能列表失败'
    } finally {
      loading.value = false
    }
  }

  return {
    skills,
    loading,
    error,
    fetchSkills
  }
})
