<template>
  <header class="site-nav" :class="{ 'site-nav--light': navLight }">
    <div class="site-nav__inner">
      <div class="site-nav__brand">
        <a :href="baseUrl" class="site-nav__logo" aria-label="松江大学城科创源 首页">
          <img :src="`${baseUrl}logo.png`" alt="松江大学城科创源" />
        </a>
      </div>

      <nav class="site-nav__menu" :class="{ 'is-open': menuOpen }" aria-label="全站导航" @click="onNavClick">
        <div
          class="site-nav__item site-nav__item--dropdown"
          :class="{ 'is-open': openDropdown === 'cgzh' }"
        >
          <button
            type="button"
            class="site-nav__link site-nav__dropdown-trigger"
            aria-haspopup="true"
            :aria-expanded="String(openDropdown === 'cgzh')"
            @click="toggleDropdown('cgzh')"
          >
            科技成果转化
            <svg
              class="site-nav__dropdown-caret"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="site-nav__dropdown-menu" role="menu">
            <div
              class="site-nav__dropdown-item site-nav__dropdown-item--has-sub"
              role="menuitem"
              aria-haspopup="true"
              :class="{ 'is-open': openSub === 'lbfb' }"
              @click="toggleSub('lbfb')"
            >
              <span>双向发榜</span>
              <svg
                class="arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
              <div class="site-nav__submenu" role="menu">
                <a href="/cgzh-gx/university-tech-demand" class="site-nav__submenu-item" role="menuitem">
                  <span class="dot"></span>
                  <span>高校</span>
                </a>
                <a href="/cgzh-qy/tech-demand-platform" class="site-nav__submenu-item" role="menuitem">
                  <span class="dot"></span>
                  <span>企业</span>
                </a>
                <a href="/cgzh/laboratory" class="site-nav__submenu-item" role="menuitem">
                  <span class="dot"></span>
                  <span>共享实验室（设备）</span>
                </a>
                <a href="/cgzh/ecnu-platform" class="site-nav__submenu-item" role="menuitem">
                  <span class="dot"></span>
                  <span>华东师大公共创新服务平台</span>
                </a>
              </div>
            </div>
            <a href="/platform-index" class="site-nav__dropdown-item" role="menuitem">
              <span>高能级平台介绍</span>
            </a>
            <a href="/digital-twin" class="site-nav__dropdown-item" role="menuitem">
              <span>科创源数字孪生</span>
            </a>
            <a href="/tech-manager-intro" class="site-nav__dropdown-item" role="menuitem">
              <span>技术经理团队</span>
            </a>
            <a href="/service-center" class="site-nav__dropdown-item" role="menuitem">
              <span>科创服务中心</span>
            </a>
            <a href="/zlgxc" class="site-nav__dropdown-item" role="menuitem">
              <span>专利共享池</span>
            </a>
          </div>
        </div>

        <div
          class="site-nav__item site-nav__item--dropdown"
          :class="{ 'is-open': openDropdown === 'cxcy' }"
        >
          <button
            type="button"
            class="site-nav__link site-nav__dropdown-trigger"
            aria-haspopup="true"
            :aria-expanded="String(openDropdown === 'cxcy')"
            @click="toggleDropdown('cxcy')"
          >
            创新创业
            <svg
              class="site-nav__dropdown-caret"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="site-nav__dropdown-menu" role="menu">
            <a href="/sjqrcfw" class="site-nav__dropdown-item" role="menuitem">
              <span>人才服务</span>
            </a>
            <a href="/songjiang-employment-service" class="site-nav__dropdown-item" role="menuitem">
              <span>就业服务</span>
            </a>
            <a href="/sjkczcjs" class="site-nav__dropdown-item" role="menuitem">
              <span>政策</span>
            </a>
          </div>
        </div>

        <a href="/cxybm" class="site-nav__link" :class="{ 'is-active': activePath === '/cxybm' }">产学研</a>
        <a href="/finance-support" class="site-nav__link" :class="{ 'is-active': activePath === '/finance-support' }">金融服务</a>
        <a href="/resource" class="site-nav__link" :class="{ 'is-active': activePath.startsWith('/resource') }">载体资源</a>
        <a href="/public-service" class="site-nav__link" :class="{ 'is-active': activePath === '/public-service' }">数字公共服务驿站</a>
        <a href="/company-index" class="site-nav__link" :class="{ 'is-active': activePath === '/company-index' }">企业介绍</a>
      </nav>

      <button
        class="site-nav__theme"
        type="button"
        :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
        :aria-pressed="String(isDark)"
        @click="toggleTheme"
      >
        <svg v-if="isDark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20.4 14.4A8.4 8.4 0 0 1 9.6 3.6a8.4 8.4 0 1 0 10.8 10.8z" />
        </svg>
      </button>

      <button
        class="site-nav__toggle"
        type="button"
        :aria-expanded="String(menuOpen)"
        aria-label="菜单"
        @click="toggleMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const baseUrl = import.meta.env.BASE_URL
const { isDark, toggleTheme } = useTheme()

const route = useRoute()
const router = useRouter()
const activePath = ref(route.path)

/* 导航内使用站点内绝对路径，点击交由路由处理，避免部署在子目录时跳到站点根路径 */
function onNavClick (event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
  const link = event.target.closest('a')
  if (!link) return
  const href = link.getAttribute('href')
  if (!href || !href.startsWith('/')) return
  event.preventDefault()
  closeAll()
  router.push(href)
}

/* 支持深色主题的页面；其余页面强制浅色，导航也同步保持浅色，避免深色导航压在浅色页面上 */
const DARK_PAGE_PATHS = [
  '/',
  '/company-index',
  '/finance-support',
  '/public-service',
  '/resource',
  '/service-center',
  '/cgzh/laboratory',
  '/cgzh/ecnu-platform',
  '/cgzh-gx/tech-demand-platform',
  '/cgzh-qy/tech-demand-platform',
  '/cgzh-gx/university-tech-demand'
]

const navLight = computed(() => {
  if (!isDark.value) return true
  return !DARK_PAGE_PATHS.some((p) =>
    p === '/' ? route.path === '/' : route.path === p || route.path.startsWith(`${p}/`)
  )
})
const menuOpen = ref(false)
const openDropdown = ref('')
const openSub = ref('')

const isMobile = () => window.matchMedia('(max-width: 768px)').matches

function closeAll () {
  menuOpen.value = false
  openDropdown.value = ''
  openSub.value = ''
}

function toggleMenu () {
  menuOpen.value = !menuOpen.value
  if (!menuOpen.value) {
    openDropdown.value = ''
    openSub.value = ''
  }
}

function toggleDropdown (key) {
  openDropdown.value = openDropdown.value === key ? '' : key
  openSub.value = ''
}

function toggleSub (key) {
  // 桌面端由 hover 展开，点击仅用于移动端手风琴
  if (!isMobile()) return
  openSub.value = openSub.value === key ? '' : key
}

function onClickOutside (event) {
  const el = event.target
  if (!(el instanceof Element) || !el.closest('.site-nav')) {
    openDropdown.value = ''
    openSub.value = ''
  }
}

function onKeydown (event) {
  if (event.key === 'Escape') {
    openDropdown.value = ''
    openSub.value = ''
  }
}

watch(
  () => route.path,
  (path) => {
    activePath.value = path
    closeAll()
  }
)

onMounted(() => {
  document.addEventListener('click', onClickOutside)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClickOutside)
  document.removeEventListener('keydown', onKeydown)
})
</script>
