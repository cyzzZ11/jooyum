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
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SiteNav from '@/components/SiteNav.vue'
import RobotPet from '@/components/RobotPet.vue'

const route = useRoute()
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
