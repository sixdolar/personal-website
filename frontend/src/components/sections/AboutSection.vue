<template>
  <section id="about" class="section about grid-bg">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">关于我</span>
        <h2 class="section-title text-gradient">个人介绍</h2>
        <p class="section-subtitle">了解更多关于我的故事</p>
      </div>
      
      <div class="about-content">
        <div class="about-image">
          <div class="image-frame">
            <div class="frame-decoration"></div>
            <img 
              :src="profile?.avatarUrl || 'https://api.dicebear.com/9.x/avataaars-neutral/svg?seed=Riley'"
              alt="About"
              class="about-img"
            />
          </div>
          <div class="experience-badge">
            <span class="exp-number">3+</span>
            <span class="exp-text">年经验</span>
          </div>
        </div>
        
        <div class="about-text">
          <h3 class="about-title">
            我是一名充满热情的
            <span class="highlight">{{ profile?.title || '全栈开发者' }}</span>
          </h3>
          
          <p class="about-description">
            {{ profile?.bio || '我是一名热爱技术的开发者，专注于创建高质量的网络应用。我喜欢探索新技术，解决复杂问题，并将创意转化为现实。' }}
          </p>
          
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">姓名</span>
              <span class="info-value">{{ profile?.fullName || 'Your Name' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">邮箱</span>
              <span class="info-value">{{ profile?.email || 'your@email.com' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">电话</span>
              <span class="info-value">{{ profile?.phone || '+86 138 0000 0000' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">位置</span>
              <span class="info-value">{{ profile?.location || '中国' }}</span>
            </div>
          </div>
          
          <div class="social-links">
            <a v-if="profile?.githubUrl" :href="profile.githubUrl" target="_blank" class="social-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a v-if="profile?.linkedinUrl" :href="profile.linkedinUrl" target="_blank" class="social-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a v-if="profile?.websiteUrl" :href="profile.websiteUrl" target="_blank" class="social-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </a>
          </div>
          
          <button @click="downloadResume" class="btn btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>下载简历</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useProfileStore } from '@/stores/profile'
import { skills, projects } from '@/data'

const profileStore = useProfileStore()
const profile = computed(() => profileStore.profile)

// 纯前端方式生成简历 - 打开新窗口显示可打印的简历页面
const downloadResume = () => {
  const p = profile.value
  if (!p) {
    alert('个人资料加载中，请稍后再试')
    return
  }

  const skillsByCategory = {}
  skills.forEach(s => {
    const cat = s.category || '其他'
    if (!skillsByCategory[cat]) skillsByCategory[cat] = []
    skillsByCategory[cat].push(s)
  })

  const resumeHtml = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>${p.fullName} - 个人简历</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
      color: #333;
      line-height: 1.6;
      padding: 40px;
      max-width: 900px;
      margin: 0 auto;
      background: #fff;
    }
    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #6366f1; padding-bottom: 20px; }
    .header h1 { font-size: 28px; color: #1a1a2e; margin-bottom: 8px; }
    .header .title { font-size: 18px; color: #6366f1; font-weight: 500; margin-bottom: 12px; }
    .header .contact { font-size: 14px; color: #666; }
    .header .contact span { margin: 0 8px; }
    section { margin-bottom: 24px; }
    section h2 {
      font-size: 18px;
      color: #1a1a2e;
      margin-bottom: 12px;
      padding-bottom: 6px;
      border-bottom: 1px solid #e5e7eb;
    }
    .bio { font-size: 14px; color: #444; text-align: justify; }
    .skills-grid { display: flex; flex-wrap: wrap; gap: 8px; }
    .skill-category { margin-bottom: 12px; }
    .skill-category h3 { font-size: 15px; color: #6366f1; margin-bottom: 6px; }
    .skill-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .skill-tag {
      background: #eef2ff;
      color: #4f46e5;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 13px;
    }
    .project { margin-bottom: 16px; }
    .project-title { font-size: 15px; font-weight: 600; color: #1a1a2e; margin-bottom: 4px; }
    .project-date { font-size: 13px; color: #9ca3af; margin-bottom: 6px; }
    .project-desc { font-size: 14px; color: #444; margin-bottom: 6px; }
    .project-tech { display: flex; flex-wrap: wrap; gap: 4px; }
    .tech-tag {
      font-size: 12px;
      background: #f3f4f6;
      color: #6b7280;
      padding: 2px 8px;
      border-radius: 4px;
    }
    .print-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 10px 20px;
      background: #6366f1;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
    }
    .print-btn:hover { background: #4f46e5; }
    @media print {
      body { padding: 20px; }
      .print-btn { display: none; }
    }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">打印 / 保存为 PDF</button>
  
  <div class="header">
    <h1>${p.fullName}</h1>
    <div class="title">${p.title || ''}</div>
    <div class="contact">
      ${p.email ? `<span>📧 ${p.email}</span>` : ''}
      ${p.phone ? `<span>📱 ${p.phone}</span>` : ''}
      ${p.location ? `<span>📍 ${p.location}</span>` : ''}
    </div>
  </div>

  <section>
    <h2>个人简介</h2>
    <p class="bio">${p.bio || ''}</p>
  </section>

  <section>
    <h2>专业技能</h2>
    ${Object.entries(skillsByCategory).map(([cat, list]) => `
      <div class="skill-category">
        <h3>${cat}</h3>
        <div class="skill-tags">
          ${list.map(s => `<span class="skill-tag">${s.name}</span>`).join('')}
        </div>
      </div>
    `).join('')}
  </section>

  <section>
    <h2>项目经历</h2>
    ${projects.map(p => `
      <div class="project">
        <div class="project-title">${p.title}</div>
        <div class="project-date">
          ${p.startDate ? new Date(p.startDate).toLocaleDateString('zh-CN', {year:'numeric',month:'short'}) : ''}
          - ${p.isOngoing ? '至今' : (p.endDate ? new Date(p.endDate).toLocaleDateString('zh-CN', {year:'numeric',month:'short'}) : '')}
        </div>
        <p class="project-desc">${p.description || ''}</p>
        <div class="project-tech">
          ${(p.technologies || '').split(',').map(t => t.trim()).filter(Boolean).map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
    `).join('')}
  </section>
</body>
</html>
  `

  const newWindow = window.open('', '_blank')
  if (newWindow) {
    newWindow.document.write(resumeHtml)
    newWindow.document.close()
  } else {
    alert('请允许弹出窗口以查看简历')
  }
}
</script>

<style scoped>
.about {
  background: var(--dark);
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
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

.about-content {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;
  align-items: center;
}

.about-image {
  position: relative;
}

.image-frame {
  position: relative;
  border-radius: 2rem;
  overflow: hidden;
}

.frame-decoration {
  position: absolute;
  inset: -10px;
  background: var(--gradient-1);
  border-radius: 2.5rem;
  opacity: 0.3;
  filter: blur(20px);
}

.about-img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 2rem;
  position: relative;
  z-index: 1;
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.experience-badge {
  position: absolute;
  bottom: -20px;
  right: -20px;
  background: var(--gradient-1);
  padding: 1.5rem;
  border-radius: 1.5rem;
  text-align: center;
  z-index: 2;
  box-shadow: 0 10px 40px rgba(99, 102, 241, 0.4);
}

.exp-number {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: white;
}

.exp-text {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.9);
}

.about-text {
  padding: 1rem 0;
}

.about-title {
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  line-height: 1.4;
}

.highlight {
  background: var(--gradient-1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.about-description {
  font-size: 1.1rem;
  color: var(--gray);
  line-height: 1.8;
  margin-bottom: 2rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-label {
  font-size: 0.85rem;
  color: var(--gray);
}

.info-value {
  font-weight: 500;
  color: var(--light);
}

.social-links {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.social-link {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.75rem;
  color: var(--light);
  transition: all 0.3s ease;
}

.social-link:hover {
  background: var(--primary);
  border-color: var(--primary);
  transform: translateY(-3px);
}

@media (max-width: 1024px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .about-image {
    max-width: 400px;
    margin: 0 auto;
  }
  
  .about-text {
    text-align: center;
  }
  
  .info-grid {
    max-width: 500px;
    margin: 0 auto 2rem;
  }
  
  .social-links {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .about-title {
    font-size: 1.5rem;
  }
  
  .info-grid {
    grid-template-columns: 1fr;
  }
  
  .experience-badge {
    padding: 1rem;
    bottom: -10px;
    right: -10px;
  }
  
  .exp-number {
    font-size: 1.5rem;
  }
}
</style>
