<template>
  <SiteNav />
  <div v-if="barVisible" class="route-progress" aria-hidden="true"></div>
  <router-view v-slot="{ Component }">
    <transition name="page-fade" mode="out-in">
      <component :is="Component" :key="$route.path" />
    </transition>
  </router-view>
  <RobotPet />
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SiteNav from '@/components/SiteNav.vue'
import RobotPet from '@/components/RobotPet.vue'

const route = useRoute()
const router = useRouter()
const barVisible = ref(false)
let barTimer = null

watch(
  () => route.fullPath,
  () => {
    barVisible.value = true
    clearTimeout(barTimer)
    barTimer = setTimeout(() => {
      barVisible.value = false
    }, 520)
  }
)

/* 站内绝对路径链接统一交给路由处理：
   避免部署在 /dxckcy/ 子目录时，页面内容里的 href="/xxx" 跳到站点根目录导致 404 空白 */
const base = import.meta.env.BASE_URL

function normalizePath (path) {
  if (base !== '/' && path.startsWith(base)) {
    return `/${path.slice(base.length)}`
  }
  return path
}

function onDocumentClick (event) {
  if (event.defaultPrevented) return
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target?.closest?.('a')
  if (!link) return
  if (link.target && link.target !== '_self') return
  if (link.hasAttribute('download')) return
  const href = link.getAttribute('href')
  if (!href || !href.startsWith('/') || href.startsWith('//')) return
  const url = new URL(link.href)
  if (url.origin !== window.location.origin) return
  event.preventDefault()
  router.push(normalizePath(url.pathname) + url.search + url.hash)
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick))
</script>

<style>
/* 路由切换：顶部进度光条 + 页面轻微淡入 */
.route-progress {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  height: 2px;
  width: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, #22d3ee, #60a5fa, #a78bfa);
  box-shadow: 0 0 12px rgba(34, 211, 238, 0.7);
  animation: route-progress-run 0.52s ease-out forwards;
  pointer-events: none;
}

@keyframes route-progress-run {
  0% { transform: scaleX(0); opacity: 1; }
  70% { transform: scaleX(0.82); opacity: 1; }
  100% { transform: scaleX(1); opacity: 0; }
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .route-progress { display: none; }
  .page-fade-enter-active,
  .page-fade-leave-active { transition: none; }
}
</style>
