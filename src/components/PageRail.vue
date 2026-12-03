<template>
  <aside class="page-rail" aria-label="页面分区导航">
    <a
      v-for="(item, index) in sections"
      :key="item.id"
      :href="`#${item.id}`"
      class="page-rail__item"
      :class="{ active: activeId === item.id }"
      :aria-current="activeId === item.id ? 'true' : undefined"
      @click.prevent="scrollTo(item.id)"
    >
      <span class="page-rail__idx">{{ String(index + 1).padStart(2, '0') }}</span>
      <span class="page-rail__label">{{ item.label }}</span>
      <span class="page-rail__dot" aria-hidden="true"></span>
    </a>
  </aside>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useTheme } from '@/composables/useTheme'

const props = defineProps({
  // [{ id: 'xxx', label: '板块名' }]
  sections: { type: Array, required: true },
  // 滚动时主动更新（外部可指定）；默认第一个
  defaultActive: { type: String, default: '' },
  // 锚点滚动时额外偏移（对应导航高度）
  offset: { type: Number, default: 76 },
})

const { isDark } = useTheme()
const activeId = ref(props.defaultActive || (props.sections[0]?.id || ''))

let ticking = false

function scrollTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - props.offset
  window.scrollTo({ top, behavior: 'smooth' })
}

// 按滚动位置计算当前所在分区（比 IntersectionObserver 更稳定，
// 长板块、短板块、锚点被吸顶栏遮挡时都能正确高亮）
function updateActive() {
  const probe = window.scrollY + props.offset + 140
  let current = props.sections[0]?.id || ''
  for (const { id } of props.sections) {
    const el = document.getElementById(id)
    if (!el) continue
    const top = el.getBoundingClientRect().top + window.scrollY
    if (top <= probe) current = id
  }
  activeId.value = current
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    updateActive()
    ticking = false
  })
}

onMounted(() => {
  requestAnimationFrame(updateActive)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})

// sections 变化时重新计算
watch(() => props.sections.map((s) => s.id).join(','), () => {
  requestAnimationFrame(updateActive)
})

// 暴露给父组件
defineExpose({ activeId })
</script>

<style scoped>
.page-rail {
  position: fixed;
  right: 28px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 10px;
  border-radius: 14px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  background: rgba(10, 18, 32, 0.38);
  border: 1px solid rgba(103, 232, 249, 0.12);
  box-shadow: 0 12px 40px -24px rgba(56, 189, 248, 0.45);
  pointer-events: auto;
}

.page-rail__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px 6px 8px;
  border-radius: 999px;
  color: rgba(226, 232, 240, 0.55);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.02em;
  transition: color 220ms ease, background 220ms ease, padding 220ms ease;
  cursor: pointer;
}

.page-rail__item:hover {
  color: #e2e8f0;
}

.page-rail__idx {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: rgba(148, 163, 184, 0.6);
  font-variant-numeric: tabular-nums;
}

.page-rail__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.45);
  transition: background 220ms ease, box-shadow 220ms ease, transform 220ms ease;
  flex-shrink: 0;
}

.page-rail__item.active {
  color: #e2f0fb;
  background: rgba(14, 165, 233, 0.12);
  padding-right: 18px;
  padding-left: 12px;
}

.page-rail__item.active .page-rail__idx {
  color: rgba(103, 232, 249, 0.9);
}

.page-rail__item.active .page-rail__dot {
  background: #67e8f9;
  box-shadow: 0 0 10px rgba(103, 232, 249, 0.8);
  transform: scale(1.35);
}

/* 浅色主题 */
:global(.theme-light) .page-rail {
  background: rgba(255, 255, 255, 0.78);
  border-color: rgba(14, 165, 233, 0.16);
  box-shadow: 0 12px 40px -24px rgba(2, 132, 199, 0.35);
}

:global(.theme-light) .page-rail__item {
  color: rgba(71, 85, 105, 0.65);
}

:global(.theme-light) .page-rail__item:hover {
  color: #0f172a;
}

:global(.theme-light) .page-rail__idx {
  color: rgba(100, 116, 139, 0.55);
}

:global(.theme-light) .page-rail__dot {
  background: rgba(100, 116, 139, 0.4);
}

:global(.theme-light) .page-rail__item.active {
  color: #0c4a6e;
  background: rgba(14, 165, 233, 0.1);
}

:global(.theme-light) .page-rail__item.active .page-rail__idx {
  color: rgba(2, 132, 199, 0.9);
}

:global(.theme-light) .page-rail__item.active .page-rail__dot {
  background: #0ea5e9;
  box-shadow: 0 0 10px rgba(14, 165, 233, 0.45);
}

/* 窄屏隐藏（或收起） */
@media (max-width: 1200px) {
  .page-rail {
    right: 18px;
    gap: 8px;
    padding: 10px 8px;
  }
  .page-rail__item {
    padding: 5px 10px 5px 6px;
    font-size: 12px;
  }
}

@media (max-width: 960px) {
  .page-rail {
    display: none;
  }
}
</style>
