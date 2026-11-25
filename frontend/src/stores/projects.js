import { defineStore } from 'pinia'
import { ref } from 'vue'
import { projects as projectsData } from '@/data'

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchProjects = async () => {
    loading.value = true
    error.value = null
    
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 500))
    
    try {
      projects.value = [...projectsData]
    } catch (err) {
      error.value = '获取项目列表失败'
    } finally {
      loading.value = false
    }
  }

  return {
    projects,
    loading,
    error,
    fetchProjects
  }
})
