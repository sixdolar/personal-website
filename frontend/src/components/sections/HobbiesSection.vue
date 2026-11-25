<template>
  <section id="hobbies" class="section hobbies">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">生活</span>
        <h2 class="section-title text-gradient">兴趣爱好</h2>
        <p class="section-subtitle">工作之外，我热爱的事情</p>
      </div>
      
      <div class="hobbies-grid">
        <div 
          v-for="(hobby, index) in hobbies" 
          :key="hobby.id"
          class="hobby-card"
          :class="{ 'featured': index === 0 }"
          :style="{ animationDelay: index * 0.15 + 's' }"
        >
          <div class="hobby-image" v-if="hobby.imageUrl">
            <img :src="hobby.imageUrl" :alt="hobby.name" />
          </div>
          <div class="hobby-icon" v-else>
            <span v-if="hobby.icon">{{ hobby.icon }}</span>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
          </div>
          <div class="hobby-content">
            <h3 class="hobby-name">{{ hobby.name }}</h3>
            <p class="hobby-description">{{ hobby.description }}</p>
          </div>
          <div class="hobby-glow"></div>
        </div>
      </div>
      
      <div v-if="hobbies.length === 0" class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
        <p>暂无爱好数据</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useHobbiesStore } from '@/stores/hobbies'

const hobbiesStore = useHobbiesStore()
const hobbies = computed(() => hobbiesStore.hobbies)
</script>

<style scoped>
.hobbies {
  background: var(--darker);
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-tag {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: rgba(236, 72, 153, 0.1);
  border: 1px solid rgba(236, 72, 153, 0.2);
  border-radius: 2rem;
  font-size: 0.85rem;
  color: var(--secondary);
  margin-bottom: 1rem;
}

.hobbies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.hobby-card {
  position: relative;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1.5rem;
  padding: 2rem;
  overflow: hidden;
  transition: all 0.4s ease;
  animation: fadeInUp 0.6s ease forwards;
  opacity: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hobby-card:hover {
  transform: translateY(-5px);
  border-color: rgba(236, 72, 153, 0.3);
}

.hobby-card.featured {
  grid-column: span 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
}

.hobby-glow {
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.hobby-card:hover .hobby-glow {
  opacity: 1;
}

.hobby-image {
  width: 100%;
  aspect-ratio: 16/10;
  border-radius: 1rem;
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.hobby-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.hobby-card:hover .hobby-image img {
  transform: scale(1.05);
}

.hobby-icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(99, 102, 241, 0.2));
  border-radius: 1.5rem;
  margin-bottom: 1.5rem;
  font-size: 2.5rem;
  color: var(--secondary);
}

.hobby-card.featured .hobby-icon {
  width: 120px;
  height: 120px;
  font-size: 3.5rem;
  margin-bottom: 0;
}

.hobby-name {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: var(--light);
}

.hobby-description {
  font-size: 0.95rem;
  color: var(--gray);
  line-height: 1.6;
}

.empty-state {
  text-align: center;
  padding: 4rem;
  color: var(--gray);
}

.empty-state svg {
  margin-bottom: 1rem;
  opacity: 0.5;
}

@media (max-width: 768px) {
  .hobbies-grid {
    grid-template-columns: 1fr;
  }
  
  .hobby-card.featured {
    grid-column: span 1;
    grid-template-columns: 1fr;
  }
  
  .hobby-card.featured .hobby-icon {
    width: 80px;
    height: 80px;
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
  }
}
</style>
