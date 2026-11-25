<template>
  <section id="skills" class="section skills">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">技能栈</span>
        <h2 class="section-title text-gradient">技术能力</h2>
        <p class="section-subtitle">我掌握的技术和工具</p>
      </div>
      
      <div class="skills-categories">
        <button 
          v-for="category in categories" 
          :key="category"
          class="category-btn"
          :class="{ active: activeCategory === category }"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>
      
      <div class="skills-grid">
        <div 
          v-for="skill in filteredSkills" 
          :key="skill.id"
          class="skill-card"
          :class="`category-${getCategoryClass(skill.category)}`"
        >
          <div class="skill-icon">
            <span v-if="skill.icon">{{ skill.icon }}</span>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          </div>
          <h3 class="skill-name">{{ skill.name }}</h3>
          <div class="skill-level">
            <div class="level-bar">
              <div class="level-fill" :style="{ width: skill.proficiency + '%' }"></div>
            </div>
            <span class="level-text">{{ skill.proficiency }}%</span>
          </div>
        </div>
      </div>
      
      <div class="skills-stats">
        <div class="stat-card">
          <div class="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ skills.length }}</span>
            <span class="stat-label">技术技能</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ categories.length - 1 }}</span>
            <span class="stat-label">技术领域</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ projects.length }}</span>
            <span class="stat-label">完成项目</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useSkillsStore } from '@/stores/skills'
import { useProjectsStore } from '@/stores/projects'

const skillsStore = useSkillsStore()
const projectsStore = useProjectsStore()

const skills = computed(() => skillsStore.skills)
const projects = computed(() => projectsStore.projects)

const categories = computed(() => {
  const cats = ['全部', ...new Set(skills.value.map(s => s.category).filter(Boolean))]
  return cats
})

const activeCategory = ref('全部')

const filteredSkills = computed(() => {
  if (activeCategory.value === '全部') {
    return skills.value
  }
  return skills.value.filter(s => s.category === activeCategory.value)
})

const getCategoryClass = (category) => {
  if (!category) return 'default'
  return category.toLowerCase().replace(/\s+/g, '-')
}
</script>

<style scoped>
.skills {
  background: var(--darker);
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-tag {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 2rem;
  font-size: 0.85rem;
  color: var(--primary);
  margin-bottom: 1rem;
}

.skills-categories {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.category-btn {
  padding: 0.6rem 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 2rem;
  color: var(--gray);
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.category-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--light);
}

.category-btn.active {
  background: var(--gradient-1);
  border-color: transparent;
  color: white;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 4rem;
}

.skill-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  padding: 1.5rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.skill-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--gradient-1);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.15);
}

.skill-card:hover::before {
  transform: scaleX(1);
}

.skill-icon {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(99, 102, 241, 0.1);
  border-radius: 0.75rem;
  color: var(--primary);
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.skill-name {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: var(--light);
}

.skill-level {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.level-bar {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.level-fill {
  height: 100%;
  background: var(--gradient-1);
  border-radius: 3px;
  transition: width 1s ease;
}

.level-text {
  font-size: 0.85rem;
  color: var(--gray);
  min-width: 40px;
  text-align: right;
}

.skills-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  transition: all 0.3s ease;
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.05);
  transform: translateY(-3px);
}

.stat-icon {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-1);
  border-radius: 0.75rem;
  color: white;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--light);
}

.stat-label {
  font-size: 0.9rem;
  color: var(--gray);
}

@media (max-width: 768px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
  
  .skills-stats {
    grid-template-columns: 1fr;
  }
}
</style>
