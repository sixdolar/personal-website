<template>
  <footer class="footer">
    <div class="footer-bg">
      <div class="gradient-orb"></div>
    </div>
    
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <a href="#" class="footer-logo">
            <span class="logo-text">Portfolio</span>
            <span class="logo-dot"></span>
          </a>
          <p class="footer-desc">
            一个充满激情的开发者，致力于创造优秀的数字体验。
          </p>
        </div>
        
        <div class="footer-links">
          <div class="footer-column">
            <h4>导航</h4>
            <a href="#about">关于</a>
            <a href="#skills">技能</a>
            <a href="#projects">项目</a>
<!--            <a href="#contact">联系</a>-->
          </div>
          
          <div class="footer-column">
            <h4>社交</h4>
            <a v-if="profile?.githubUrl" :href="profile.githubUrl" target="_blank">GitHub</a>
            <a v-if="profile?.linkedinUrl" :href="profile.linkedinUrl" target="_blank">LinkedIn</a>
            <a v-if="profile?.websiteUrl" :href="profile.websiteUrl" target="_blank">网站</a>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} {{ profile?.fullName || 'Your Name' }}. All rights reserved.</p>
        <router-link to="/admin/login" class="admin-link">管理员登录</router-link>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useProfileStore } from '@/stores/profile'

const profileStore = useProfileStore()
const profile = computed(() => profileStore.profile)
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.footer {
  position: relative;
  padding: 4rem 0 2rem;
  background: var(--darker);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  overflow: hidden;
}

.footer-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.gradient-orb {
  position: absolute;
  bottom: -200px;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 600px;
  background: var(--primary);
  border-radius: 50%;
  filter: blur(150px);
  opacity: 0.1;
}

.footer-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 4rem;
  margin-bottom: 3rem;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--light);
  margin-bottom: 1rem;
}

.logo-dot {
  width: 8px;
  height: 8px;
  background: var(--primary);
  border-radius: 50%;
}

.footer-desc {
  color: var(--gray);
  max-width: 300px;
  line-height: 1.6;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.footer-column h4 {
  font-size: 1rem;
  font-weight: 600;
  color: var(--light);
  margin-bottom: 1rem;
}

.footer-column a {
  display: block;
  color: var(--gray);
  text-decoration: none;
  padding: 0.4rem 0;
  transition: color 0.3s ease;
}

.footer-column a:hover {
  color: var(--primary);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 0.9rem;
  color: var(--gray);
}

.admin-link {
  color: var(--gray);
  text-decoration: none;
  transition: color 0.3s ease;
}

.admin-link:hover {
  color: var(--primary);
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>
