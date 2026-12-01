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
      <!-- 欢迎小标签 -->
      <div class="hero-badge animate-float">
        <span class="badge-dot"></span>
        <span>✨ Welcome & have fun ✨</span>
      </div>
      
      <!-- MyWeb 标题 - 鼠标悬停字母动画 -->
      <h1 class="hero-title">
        <span 
          v-for="(char, index) in titleChars" 
          :key="index"
          class="title-char"
          :class="{ hover: hoveredIndex === index }"
          @mouseenter="onCharHover(index)"
          @mouseleave="hoveredIndex = -1"
        >
          {{ char }}
        </span>
      </h1>
      
      <!-- 互动玩具 - 弹弹球 -->
      <div 
        class="toy-container"
        ref="toyRef"
        @mousemove="onToyMouseMove"
        @mouseleave="onToyMouseLeave"
        @click="onToyClick"
      >
        <canvas ref="canvasRef" class="toy-canvas"></canvas>
        <div class="toy-tip" :class="{ fade: ballCount > 0 }">
          🎱 点击添加小球 · 移动鼠标试试
        </div>
        <div class="toy-score" :class="{ show: ballCount > 0 }">
          {{ ballCount }} balls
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
import { ref, onMounted, onUnmounted } from 'vue'

const titleChars = 'MyWeb'.split('')
const hoveredIndex = ref(-1)
const canvasRef = ref(null)
const toyRef = ref(null)
const ballCount = ref(0)

let ctx = null
let balls = []
let animationId = null
let mouse = { x: 0, y: 0, active: false }
let width = 0
let height = 0

const colors = [
  '#6366f1', // 紫
  '#ec4899', // 粉
  '#8b5cf6', // 亮紫
  '#06b6d4', // 青
  '#f59e0b', // 琥珀
  '#10b981', // 绿
  '#f43f5e', // 玫红
]

class Ball {
  constructor(x, y) {
    this.x = x
    this.y = y
    this.radius = Math.random() * 15 + 12
    this.color = colors[Math.floor(Math.random() * colors.length)]
    this.vx = (Math.random() - 0.5) * 8
    this.vy = (Math.random() - 0.5) * 8
    this.gravity = 0.25
    this.friction = 0.99
    this.bounce = 0.75
    this.glow = Math.random() * 10 + 5
  }

  update() {
    // 重力
    this.vy += this.gravity
    
    // 摩擦力
    this.vx *= this.friction
    this.vy *= this.friction
    
    // 鼠标吸引/排斥
    if (mouse.active) {
      const dx = mouse.x - this.x
      const dy = mouse.y - this.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 150 && dist > 0) {
        const force = (150 - dist) / 150 * 0.8
        this.vx += (dx / dist) * force
        this.vy += (dy / dist) * force
      }
    }
    
    // 更新位置
    this.x += this.vx
    this.y += this.vy
    
    // 边界碰撞
    if (this.x - this.radius < 0) {
      this.x = this.radius
      this.vx *= -this.bounce
    }
    if (this.x + this.radius > width) {
      this.x = width - this.radius
      this.vx *= -this.bounce
    }
    if (this.y - this.radius < 0) {
      this.y = this.radius
      this.vy *= -this.bounce
    }
    if (this.y + this.radius > height) {
      this.y = height - this.radius
      this.vy *= -this.bounce
      // 地面摩擦
      this.vx *= 0.95
    }
  }

  draw(ctx) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
    
    // 渐变填充
    const gradient = ctx.createRadialGradient(
      this.x - this.radius * 0.3,
      this.y - this.radius * 0.3,
      0,
      this.x,
      this.y,
      this.radius
    )
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.4)')
    gradient.addColorStop(0.3, this.color)
    gradient.addColorStop(1, this.color)
    
    ctx.fillStyle = gradient
    ctx.shadowBlur = this.glow
    ctx.shadowColor = this.color
    ctx.fill()
    ctx.restore()
  }
}

// 球与球之间的碰撞检测
const checkCollisions = () => {
  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      const b1 = balls[i]
      const b2 = balls[j]
      const dx = b2.x - b1.x
      const dy = b2.y - b1.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      const minDist = b1.radius + b2.radius
      
      if (dist < minDist && dist > 0) {
        // 碰撞响应
        const angle = Math.atan2(dy, dx)
        const sin = Math.sin(angle)
        const cos = Math.cos(angle)
        
        // 旋转速度
        const vx1 = b1.vx * cos + b1.vy * sin
        const vy1 = b1.vy * cos - b1.vx * sin
        const vx2 = b2.vx * cos + b2.vy * sin
        const vy2 = b2.vy * cos - b2.vx * sin
        
        // 交换x方向速度
        b1.vx = vx2 * cos - vy1 * sin
        b1.vy = vy1 * cos + vx2 * sin
        b2.vx = vx1 * cos - vy2 * sin
        b2.vy = vy2 * cos + vx1 * sin
        
        // 分离重叠的球
        const overlap = minDist - dist
        const sepX = (overlap / 2) * cos
        const sepY = (overlap / 2) * sin
        b1.x -= sepX
        b1.y -= sepY
        b2.x += sepX
        b2.y += sepY
      }
    }
  }
}

const initCanvas = () => {
  const canvas = canvasRef.value
  const container = toyRef.value
  if (!canvas || !container) return
  
  const rect = container.getBoundingClientRect()
  width = rect.width
  height = rect.height
  canvas.width = width
  canvas.height = height
  ctx = canvas.getContext('2d')
  
  // 初始放几个球
  for (let i = 0; i < 5; i++) {
    balls.push(new Ball(
      Math.random() * (width - 100) + 50,
      Math.random() * (height - 100) + 50
    ))
  }
  ballCount.value = balls.length
}

const animate = () => {
  if (!ctx || !canvasRef.value) return
  
  ctx.clearRect(0, 0, width, height)
  
  // 更新和绘制球
  balls.forEach(b => {
    b.update()
    b.draw(ctx)
  })
  
  // 碰撞检测
  checkCollisions()
  
  ballCount.value = balls.length
  
  animationId = requestAnimationFrame(animate)
}

const onCharHover = (index) => {
  hoveredIndex.value = index
}

const onToyMouseMove = (e) => {
  const rect = toyRef.value.getBoundingClientRect()
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
  mouse.active = true
}

const onToyMouseLeave = () => {
  mouse.active = false
}

const onToyClick = (e) => {
  const rect = toyRef.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  // 点击添加 3 个球
  for (let i = 0; i < 3; i++) {
    if (balls.length < 60) {
      balls.push(new Ball(x, y))
    }
  }
}

const handleResize = () => {
  const canvas = canvasRef.value
  const container = toyRef.value
  if (!canvas || !container) return
  
  const rect = container.getBoundingClientRect()
  width = rect.width
  height = rect.height
  canvas.width = width
  canvas.height = height
}

onMounted(() => {
  initCanvas()
  animate()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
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
  opacity: 0.4;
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
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.25rem;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 2rem;
  font-size: 0.9rem;
  color: var(--primary);
  margin-bottom: 2rem;
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: var(--primary);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

/* ===== MyWeb 标题动效 ===== */
.hero-title {
  font-size: 7rem;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 2.5rem;
  display: flex;
  gap: 0.08em;
  justify-content: center;
  cursor: default;
  user-select: none;
}

.title-char {
  display: inline-block;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.25s ease;
  transform-origin: center bottom;
  /* 持续的呼吸浮动动画 */
  animation: titleBreathe 3.5s ease-in-out infinite;
}

.title-char:nth-child(1) { animation-delay: 0s; }
.title-char:nth-child(2) { animation-delay: 0.15s; }
.title-char:nth-child(3) { animation-delay: 0.3s; }
.title-char:nth-child(4) { animation-delay: 0.45s; }
.title-char:nth-child(5) { animation-delay: 0.6s; }

@keyframes titleBreathe {
  0%, 100% {
    transform: translateY(0) scale(1);
    filter: drop-shadow(0 4px 12px rgba(99, 102, 241, 0.2));
  }
  50% {
    transform: translateY(-10px) scale(1.03);
    filter: drop-shadow(0 12px 24px rgba(99, 102, 241, 0.35));
  }
}

.title-char.hover {
  transform: translateY(-28px) scale(1.25) rotate(-10deg) !important;
  filter: drop-shadow(0 20px 40px rgba(236, 72, 153, 0.5)) !important;
  animation: none !important;
}

.title-char:nth-child(even).hover {
  transform: translateY(-28px) scale(1.25) rotate(10deg) !important;
}

/* ===== 弹弹球玩具 ===== */
.toy-container {
  position: relative;
  width: 100%;
  max-width: 600px;
  height: 320px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1.5rem;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.toy-container:hover {
  border-color: rgba(99, 102, 241, 0.35);
  box-shadow: 0 0 50px rgba(99, 102, 241, 0.12);
}

.toy-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.toy-tip {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--gray);
  font-size: 0.95rem;
  pointer-events: none;
  transition: opacity 0.6s ease;
  opacity: 0.5;
  white-space: nowrap;
}

.toy-tip.fade {
  opacity: 0;
}

.toy-score {
  position: absolute;
  bottom: 12px;
  right: 16px;
  font-size: 0.8rem;
  color: var(--primary);
  opacity: 0;
  transition: opacity 0.3s ease;
  font-family: 'Courier New', monospace;
}

.toy-score.show {
  opacity: 0.7;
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

@media (max-width: 768px) {
  .hero-title {
    font-size: 4.5rem;
  }
  
  .toy-container {
    height: 240px;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 3.2rem;
  }
  
  .toy-container {
    height: 200px;
  }
}
</style>
