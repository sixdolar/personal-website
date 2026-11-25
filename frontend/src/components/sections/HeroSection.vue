<template>
  <section id="hero" class="hero">
    <!-- Animated Background -->
    <div class="hero-bg">
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
      <div class="gradient-orb orb-3"></div>
      <div class="grid-overlay"></div>
    </div>
    
    <div class="hero-content">
      <div class="hero-badge animate-float">
        <span class="badge-dot"></span>
        <span>Welcome to my portfolio</span>
      </div>
      
      <h1 class="hero-title">
        <span class="title-line">Hi, I'm</span>
        <span class="title-name text-gradient">{{ profile?.fullName || 'Your Name' }}</span>
      </h1>
      
      <p class="hero-subtitle">
        {{ profile?.title || 'Full Stack Developer' }}
      </p>
      
      <p class="hero-description">
        {{ profile?.bio?.substring(0, 150) || 'Passionate about creating amazing web experiences' }}...
      </p>
      
      <div class="hero-actions">
        <a href="#projects" class="btn btn-primary">
          <span>查看作品</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
<!--        <a href="#contact" class="btn btn-secondary">联系我</a>-->
      </div>
      
      <div class="hero-stats">
        <div class="stat-item">
          <span class="stat-value">{{ skills.length }}+</span>
          <span class="stat-label">技术技能</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-value">{{ projects.length }}+</span>
          <span class="stat-label">项目经验</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-value">{{ hobbies.length }}+</span>
          <span class="stat-label">兴趣爱好</span>
        </div>
      </div>
    </div>
    
    <div class="hero-image">
      <div class="image-container">
        <div class="image-glow"></div>
        <img 
          :src="profile?.avatarUrl || 'https://api.dicebear.com/9.x/avataaars-neutral/svg?seed=Riley'"
          alt="Profile"
          class="profile-image"
        />
        <div class="floating-card card-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          <span>Code</span>
        </div>
        <div class="floating-card card-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
          <span>Design</span>
        </div>
        <div class="floating-card card-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span>Web</span>
        </div>
      </div>
    </div>
    
    <div class="scroll-indicator">
      <div class="mouse">
        <div class="wheel"></div>
      </div>
      <span>向下滚动</span>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useProfileStore } from '@/stores/profile'
import { useSkillsStore } from '@/stores/skills'
import { useProjectsStore } from '@/stores/projects'
import { useHobbiesStore } from '@/stores/hobbies'

const profileStore = useProfileStore()
const skillsStore = useSkillsStore()
const projectsStore = useProjectsStore()
const hobbiesStore = useHobbiesStore()

const profile = computed(() => profileStore.profile)
const skills = computed(() => skillsStore.skills)
const projects = computed(() => projectsStore.projects)
const hobbies = computed(() => hobbiesStore.hobbies)
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 5%;
  position: relative;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
}

.orb-1 {
  width: 600px;
  height: 600px;
  background: var(--primary);
  top: -200px;
  right: -100px;
  animation: float 8s ease-in-out infinite;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: var(--secondary);
  bottom: -100px;
  left: -100px;
  animation: float 10s ease-in-out infinite reverse;
}

.orb-3 {
  width: 300px;
  height: 300px;
  background: var(--accent);
  top: 50%;
  left: 30%;
  animation: float 12s ease-in-out infinite;
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 600px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 2rem;
  font-size: 0.9rem;
  color: var(--primary);
  margin-bottom: 1.5rem;
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: var(--primary);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1rem;
}

.title-line {
  display: block;
  color: var(--gray);
  font-size: 1.5rem;
  font-weight: 400;
}

.title-name {
  display: block;
  font-size: 4.5rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: var(--accent);
  margin-bottom: 1rem;
  font-weight: 500;
}

.hero-description {
  font-size: 1.1rem;
  color: var(--gray);
  margin-bottom: 2rem;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: var(--light);
}

.stat-label {
  font-size: 0.9rem;
  color: var(--gray);
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
}

.hero-image {
  position: relative;
  z-index: 1;
}

.image-container {
  position: relative;
  width: 400px;
  height: 400px;
}

.image-glow {
  position: absolute;
  inset: -20px;
  background: var(--gradient-1);
  border-radius: 50%;
  opacity: 0.3;
  filter: blur(40px);
  animation: pulse 4s ease-in-out infinite;
}

.profile-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 4px solid rgba(255, 255, 255, 0.1);
  position: relative;
  z-index: 1;
}

.floating-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 1rem;
  font-size: 0.9rem;
  z-index: 2;
}

.card-1 {
  top: 20px;
  right: -30px;
  animation: float 5s ease-in-out infinite;
}

.card-2 {
  bottom: 100px;
  left: -40px;
  animation: float 6s ease-in-out infinite 1s;
}

.card-3 {
  bottom: 20px;
  right: 20px;
  animation: float 4s ease-in-out infinite 0.5s;
}

.scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--gray);
  font-size: 0.85rem;
  animation: bounce-subtle 2s infinite;
}

.mouse {
  width: 26px;
  height: 40px;
  border: 2px solid var(--gray);
  border-radius: 13px;
  position: relative;
}

.wheel {
  width: 4px;
  height: 8px;
  background: var(--gray);
  border-radius: 2px;
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  animation: scroll 1.5s infinite;
}

@keyframes scroll {
  0% { opacity: 1; transform: translateX(-50%) translateY(0); }
  100% { opacity: 0; transform: translateX(-50%) translateY(10px); }
}

@media (max-width: 1024px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding-top: 100px;
    gap: 3rem;
  }
  
  .hero-content {
    max-width: 100%;
  }
  
  .hero-actions {
    justify-content: center;
  }
  
  .hero-stats {
    justify-content: center;
  }
  
  .image-container {
    width: 300px;
    height: 300px;
  }
  
  .floating-card {
    display: none;
  }
}

@media (max-width: 640px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .title-name {
    font-size: 3rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .hero-actions {
    flex-direction: column;
  }
  
  .hero-stats {
    flex-direction: column;
    gap: 1rem;
  }
  
  .stat-divider {
    width: 60px;
    height: 1px;
  }
}
</style>
