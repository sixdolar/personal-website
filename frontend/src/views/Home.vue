<template>
  <div class="home">
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- About Section -->
    <AboutSection />
    
    <!-- Skills Section -->
    <SkillsSection />
    
    <!-- Projects Section -->
    <ProjectsSection />
    
    <!-- Hobbies Section -->
    <HobbiesSection />

    <!-- Footer -->
    <AppFooter />
    
    <!-- Navigation -->
    <AppNav />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useProfileStore } from '@/stores/profile'
import { useSkillsStore } from '@/stores/skills'
import { useProjectsStore } from '@/stores/projects'
import { useHobbiesStore } from '@/stores/hobbies'

import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import HobbiesSection from '@/components/sections/HobbiesSection.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppNav from '@/components/layout/AppNav.vue'

const profileStore = useProfileStore()
const skillsStore = useSkillsStore()
const projectsStore = useProjectsStore()
const hobbiesStore = useHobbiesStore()

onMounted(() => {
  profileStore.fetchProfile()
  skillsStore.fetchSkills()
  projectsStore.fetchProjects()
  hobbiesStore.fetchHobbies()
})
</script>
