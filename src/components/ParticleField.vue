<template>
  <canvas ref="canvasRef" class="particle-field" aria-hidden="true"></canvas>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 轻量粒子网络：点与点之间自动连线，鼠标靠近产生排斥/牵引。
 * 无第三方依赖，支持浅色/深色两种取色，低端或减少动效偏好时降级为静态一帧。
 */
const props = defineProps({
  // 点与连线颜色
  color: { type: String, default: '103, 232, 249' },
  // 连线最大距离（px）
  linkDistance: { type: Number, default: 120 },
  // 鼠标影响半径（px）
  mouseRadius: { type: Number, default: 150 },
  // 粒子密度：每多少平方像素一个粒子
  density: { type: Number, default: 14000 },
  maxParticles: { type: Number, default: 110 },
  // 整体透明度
  opacity: { type: Number, default: 0.85 },
})

const canvasRef = ref(null)

let ctx = null
let rafId = 0
let particles = []
let width = 0
let height = 0
let dpr = 1
let resizeObserver = null
let reduceMotion = false
const mouse = { x: -9999, y: -9999, active: false }

function createParticles() {
  const count = Math.min(
    props.maxParticles,
    Math.max(28, Math.round((width * height) / props.density))
  )
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    r: Math.random() * 1.4 + 0.6,
  }))
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  width = Math.max(rect.width, 1)
  height = Math.max(rect.height, 1)
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  ctx = canvas.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  createParticles()
  draw()
}

function step() {
  for (const p of particles) {
    p.x += p.vx
    p.y += p.vy

    if (p.x < -20) p.x = width + 20
    if (p.x > width + 20) p.x = -20
    if (p.y < -20) p.y = height + 20
    if (p.y > height + 20) p.y = -20

    if (mouse.active) {
      const dx = p.x - mouse.x
      const dy = p.y - mouse.y
      const dist = Math.hypot(dx, dy)
      if (dist < props.mouseRadius && dist > 0.1) {
        const force = (1 - dist / props.mouseRadius) * 0.55
        p.vx += (dx / dist) * force * 0.08
        p.vy += (dy / dist) * force * 0.08
      }
    }

    // 速度阻尼，避免粒子越跑越快
    p.vx *= 0.995
    p.vy *= 0.995
    const speed = Math.hypot(p.vx, p.vy)
    if (speed < 0.05) {
      p.vx += (Math.random() - 0.5) * 0.02
      p.vy += (Math.random() - 0.5) * 0.02
    } else if (speed > 0.9) {
      p.vx = (p.vx / speed) * 0.9
      p.vy = (p.vy / speed) * 0.9
    }
  }
}

function draw() {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)

  // 连线
  for (let i = 0; i < particles.length; i += 1) {
    const a = particles[i]
    for (let j = i + 1; j < particles.length; j += 1) {
      const b = particles[j]
      const dist = Math.hypot(a.x - b.x, a.y - b.y)
      if (dist < props.linkDistance) {
        const alpha = (1 - dist / props.linkDistance) * 0.35 * props.opacity
        ctx.strokeStyle = `rgba(${props.color}, ${alpha.toFixed(3)})`
        ctx.lineWidth = 0.7
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
  }

  // 粒子
  for (const p of particles) {
    ctx.fillStyle = `rgba(${props.color}, ${(0.7 * props.opacity).toFixed(3)})`
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
    ctx.fill()
  }

  // 鼠标光圈
  if (mouse.active) {
    const gradient = ctx.createRadialGradient(
      mouse.x, mouse.y, 0,
      mouse.x, mouse.y, props.mouseRadius
    )
    gradient.addColorStop(0, `rgba(${props.color}, 0.10)`)
    gradient.addColorStop(1, `rgba(${props.color}, 0)`)
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(mouse.x, mouse.y, props.mouseRadius, 0, Math.PI * 2)
    ctx.fill()
  }
}

function loop() {
  step()
  draw()
  rafId = requestAnimationFrame(loop)
}

function onMouseMove(event) {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  mouse.x = event.clientX - rect.left
  mouse.y = event.clientY - rect.top
  mouse.active = true
}

function onMouseLeave() {
  mouse.active = false
  mouse.x = -9999
  mouse.y = -9999
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return

  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  resize()

  if (!reduceMotion) {
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseout', onMouseLeave)
    rafId = requestAnimationFrame(loop)
  }
})

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
  resizeObserver?.disconnect()
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseout', onMouseLeave)
})
</script>

<style scoped>
.particle-field {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}
</style>
