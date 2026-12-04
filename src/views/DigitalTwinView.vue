<template>
  <div class="page page--digital-twin">
    <!-- 背景 -->
    <div class="dt-bg" aria-hidden="true">
      <span class="dt-bg__grid"></span>
      <span class="dt-bg__glow dt-bg__glow--a"></span>
      <span class="dt-bg__glow dt-bg__glow--b"></span>
    </div>

    <main>
      <!-- 首屏 -->
      <section class="dt-hero">
        <span class="dt-hero__eyebrow">
          <span class="dot"></span>
          DIGITAL TWIN · 科创源数字孪生
        </span>
        <h1 class="dt-hero__title">松江大学城科创源<span>数字孪生</span></h1>
        <p class="dt-hero__desc">
          以 2.5D 等距沙盘还原大学城创新空间，把高校院所、创新载体与公共服务平台映射到同一张图上，
          实时联动空间、企业与成果数据，让科创源的资源分布一眼可见。
        </p>
        <ul class="dt-hero__stats">
          <li v-for="stat in heroStats" :key="stat.label">
            <strong>{{ stat.value }}<em>{{ stat.unit }}</em></strong>
            <span>{{ stat.label }}</span>
          </li>
        </ul>
      </section>

      <!-- 沙盘 -->
      <section class="dt-main" id="twin">
        <div class="dt-board-panel">
          <header class="dt-panel-head">
            <div>
              <h2>创新空间一张图</h2>
              <p>ISOMETRIC SANDBOX · 点击楼宇查看空间与创新数据</p>
            </div>
            <div class="dt-tabs" role="tablist" aria-label="地图筛选">
              <button
                v-for="tab in filters"
                :key="tab.key"
                type="button"
                role="tab"
                class="dt-tab"
                :class="{ active: activeFilter === tab.key }"
                :aria-selected="activeFilter === tab.key"
                @click="setFilter(tab.key)"
              >
                {{ tab.label }}
              </button>
            </div>
          </header>

          <div class="dt-board">
            <svg
              class="dt-svg"
              viewBox="0 0 1000 640"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="松江大学城科创源 2.5D 创新空间沙盘"
            >
              <defs>
                <pattern id="dtGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="rgba(2,132,199,0.08)" stroke-width="1" />
                </pattern>
                <linearGradient id="dtRoad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="rgba(56,189,248,0.25)" />
                  <stop offset="100%" stop-color="rgba(99,102,241,0.18)" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="1000" height="640" fill="url(#dtGrid)" />
              <ellipse cx="500" cy="360" rx="470" ry="250" fill="rgba(224,242,254,0.35)" />

              <!-- 空间连廊 -->
              <g class="dt-roads" aria-hidden="true">
                <path d="M80 420 C 280 330, 420 300, 500 300 S 760 250, 930 190" />
                <path d="M150 560 C 320 500, 480 470, 620 470 S 820 420, 940 360" />
                <path d="M500 560 L 500 300" />
              </g>

              <g
                v-for="b in visibleBuildings"
                :key="b.id"
                class="dt-b"
                :class="[`is-${b.type}`, { 'is-active': selectedId === b.id }]"
                role="button"
                tabindex="0"
                :aria-label="`${b.name}，查看详情`"
                @mouseenter="hoverId = b.id"
                @mouseleave="hoverId = ''"
                @focus="hoverId = b.id"
                @blur="hoverId = ''"
                @click="select(b.id)"
                @keydown.enter.prevent="select(b.id)"
                @keydown.space.prevent="select(b.id)"
              >
                <ellipse class="dt-b__shadow" :cx="b.x + 6" :cy="b.y + 6" :rx="b.w * 0.62" :ry="b.d * 0.5" />
                <polygon class="dt-b__left" :points="leftFace(b)" />
                <polygon class="dt-b__right" :points="rightFace(b)" />
                <polygon class="dt-b__top" :points="topFace(b)" />
                <polygon v-if="b.h >= 110" class="dt-b__roof" :points="roofFace(b)" />
                <circle class="dt-b__ping" :cx="b.x + b.w * 0.43" :cy="b.y - b.h - 8" r="4" />
                <text class="dt-b__label" :x="labelX(b)" :y="labelY(b)">{{ b.short }}</text>
              </g>
            </svg>

            <span class="dt-scan" aria-hidden="true"></span>

            <div class="dt-legend">
              <span><i class="dot dot--university"></i>高校院所</span>
              <span><i class="dot dot--carrier"></i>创新载体</span>
              <span><i class="dot dot--platform"></i>服务平台</span>
            </div>
          </div>
        </div>

        <aside class="dt-side">
          <article class="dt-detail" v-if="selected">
            <span class="dt-detail__type" :class="`is-${selected.type}`">{{ typeLabel(selected.type) }}</span>
            <h3>{{ selected.name }}</h3>
            <p>{{ selected.desc }}</p>
            <div class="dt-detail__metrics">
              <div>
                <strong>{{ selected.area }}</strong>
                <span>建筑面积</span>
              </div>
              <div>
                <strong>{{ selected.companies }}</strong>
                <span>入驻企业</span>
              </div>
              <div>
                <strong>{{ selected.patents }}</strong>
                <span>有效专利</span>
              </div>
              <div>
                <strong>{{ selected.talents }}</strong>
                <span>创新人才</span>
              </div>
            </div>
            <router-link :to="selected.link" class="dt-detail__link">
              {{ selected.linkText }}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </router-link>
          </article>

          <div class="dt-list-head">
            <h4>园区资源</h4>
            <span>{{ visibleBuildings.length }} 个节点</span>
          </div>
          <ul class="dt-list">
            <li
              v-for="b in visibleBuildings"
              :key="b.id"
              :class="{ active: selectedId === b.id }"
              @mouseenter="hoverId = b.id"
              @mouseleave="hoverId = ''"
              @click="select(b.id)"
            >
              <i class="dot" :class="`dot--${b.type}`"></i>
              <span class="dt-list__name">{{ b.name }}</span>
              <span class="dt-list__type">{{ typeLabel(b.type) }}</span>
            </li>
          </ul>
        </aside>
      </section>

      <!-- 能力：吸顶滚动叙事 -->
      <section class="dt-capabilities" id="capability">
        <header class="dt-cap-head">
          <span class="dt-cap-head__index">02</span>
          <div>
            <h2>数字孪生能做什么</h2>
            <p>DIGITAL TWIN CAPABILITIES · 空间、资源、运营三层联动</p>
          </div>
        </header>

        <div class="dt-story">
          <div class="dt-story__media">
            <div class="dt-story__frame">
              <svg class="dt-story__defs" aria-hidden="true">
                <defs>
                  <pattern id="storyGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M32 0H0V32" fill="none" stroke="rgba(2,132,199,0.07)" stroke-width="1" />
                  </pattern>
                  <linearGradient id="storyBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#38bdf8" />
                    <stop offset="100%" stop-color="#0284c7" />
                  </linearGradient>
                </defs>
              </svg>

              <div class="dt-story__visual" :class="{ active: activeCap === 0 }">
                <svg viewBox="0 0 520 360" aria-hidden="true">
                  <rect width="520" height="360" fill="url(#storyGrid)" />
                  <ellipse cx="260" cy="255" rx="180" ry="70" fill="rgba(224,242,254,0.55)" />
                  <!-- 中心高楼 -->
                  <polygon points="136.7,225 180,250 180,170 136.7,145" fill="#7dd3fc" />
                  <polygon points="180,250 249.3,210 249.3,130 180,170" fill="#0ea5e9" />
                  <polygon points="136.7,145 180,170 249.3,130 205.9,105" fill="#ffffff" stroke="rgba(2,132,199,0.3)" />
                  <!-- 右侧中楼 -->
                  <polygon points="246.7,255 290,280 290,220 246.7,195" fill="#38bdf8" />
                  <polygon points="290,280 359.3,240 359.3,180 290,220" fill="#0284c7" />
                  <polygon points="246.7,195 290,220 359.3,180 315.9,155" fill="#dbeefe" stroke="rgba(2,132,199,0.28)" />
                  <!-- 后方小楼 -->
                  <polygon points="332.3,174 360,190 360,146 332.3,130" fill="#a5b4fc" />
                  <polygon points="360,190 403.3,165 403.3,121 360,146" fill="#6366f1" />
                  <polygon points="332.3,130 360,146 403.3,121 375.6,105" fill="#e6e9ff" stroke="rgba(99,102,241,0.3)" />
                  <!-- 标注 -->
                  <g font-size="12" font-weight="600" fill="#0369a1" text-anchor="middle">
                    <text x="193" y="94">科创源</text>
                    <text x="303" y="144">高校院所</text>
                    <text x="368" y="94">服务平台</text>
                  </g>
                  <g font-size="10.5" fill="#64748b">
                    <circle cx="110" cy="312" r="3" fill="#0ea5e9" />
                    <text x="120" y="316">2.5D 等距投影</text>
                    <circle cx="250" cy="312" r="3" fill="#6366f1" />
                    <text x="260" y="316">空间节点实时联动</text>
                  </g>
                </svg>
              </div>

              <div class="dt-story__visual" :class="{ active: activeCap === 1 }">
                <svg viewBox="0 0 520 360" aria-hidden="true">
                  <rect width="520" height="360" fill="url(#storyGrid)" />
                  <g stroke="rgba(2,132,199,0.35)" stroke-width="1.4" stroke-dasharray="5 5">
                    <path d="M260 172 L150 105" />
                    <path d="M260 172 L380 100" />
                    <path d="M260 172 L140 262" />
                    <path d="M260 172 L388 258" />
                    <path d="M150 105 L380 100" />
                    <path d="M140 262 L388 258" />
                  </g>
                  <circle cx="260" cy="172" r="30" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="1.5" />
                  <circle cx="260" cy="172" r="11" fill="#0284c7" />
                  <circle cx="150" cy="105" r="8" fill="#38bdf8" />
                  <circle cx="380" cy="100" r="8" fill="#38bdf8" />
                  <circle cx="140" cy="262" r="8" fill="#6366f1" />
                  <circle cx="388" cy="258" r="8" fill="#6366f1" />
                  <g font-size="12" font-weight="600" fill="#0f172a" text-anchor="middle">
                    <text x="260" y="176" fill="#ffffff" font-size="10.5">科创源</text>
                    <text x="150" y="88">载体资源</text>
                    <text x="380" y="83">企业与专利</text>
                    <text x="140" y="284">共享实验室</text>
                    <text x="388" y="280">金融与人才</text>
                  </g>
                  <g font-size="10.5" fill="#64748b">
                    <circle cx="110" cy="322" r="3" fill="#0ea5e9" />
                    <text x="120" y="326">点击节点直达对应服务</text>
                  </g>
                </svg>
              </div>

              <div class="dt-story__visual" :class="{ active: activeCap === 2 }">
                <svg viewBox="0 0 520 360" aria-hidden="true">
                  <rect width="520" height="360" fill="url(#storyGrid)" />
                  <g stroke="rgba(2,132,199,0.12)">
                    <line x1="90" y1="90" x2="450" y2="90" />
                    <line x1="90" y1="150" x2="450" y2="150" />
                    <line x1="90" y1="210" x2="450" y2="210" />
                    <line x1="90" y1="270" x2="450" y2="270" />
                  </g>
                  <g>
                    <rect x="120" y="210" width="44" height="60" rx="6" fill="url(#storyBar)" />
                    <rect x="200" y="170" width="44" height="100" rx="6" fill="url(#storyBar)" />
                    <rect x="280" y="190" width="44" height="80" rx="6" fill="url(#storyBar)" />
                    <rect x="360" y="130" width="44" height="140" rx="6" fill="url(#storyBar)" />
                  </g>
                  <polyline
                    points="142,200 222,158 302,180 382,118"
                    fill="none"
                    stroke="#0284c7"
                    stroke-width="2.4"
                    stroke-linecap="round"
                  />
                  <g fill="#ffffff" stroke="#0284c7" stroke-width="2">
                    <circle cx="142" cy="200" r="4" />
                    <circle cx="222" cy="158" r="4" />
                    <circle cx="302" cy="180" r="4" />
                    <circle cx="382" cy="118" r="4" />
                  </g>
                  <g font-size="11" fill="#64748b" text-anchor="middle">
                    <text x="142" y="292">企业</text>
                    <text x="222" y="292">人才</text>
                    <text x="302" y="292">专利</text>
                    <text x="382" y="292">成果</text>
                  </g>
                  <g font-size="10.5" fill="#64748b">
                    <circle cx="110" cy="322" r="3" fill="#0ea5e9" />
                    <text x="120" y="326">统一口径 · 动态更新</text>
                  </g>
                </svg>
              </div>

              <span class="dt-story__badge">0{{ activeCap + 1 }} / 03</span>
              <div class="dt-story__meta">
                <strong>{{ capabilities[activeCap].kpi }}</strong>
                <span>{{ capabilities[activeCap].kpiLabel }}</span>
              </div>
            </div>
          </div>

          <div class="dt-story__steps">
            <article
              v-for="(cap, i) in capabilities"
              :key="cap.title"
              class="dt-step"
              :class="{ active: activeCap === i }"
              :data-idx="i"
            >
              <span class="dt-step__idx">0{{ i + 1 }}</span>
              <h3>{{ cap.title }}</h3>
              <p>{{ cap.desc }}</p>
              <span class="dt-step__line" aria-hidden="true"></span>
            </article>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const ISO_X = 0.866
const ISO_Y = 0.5

const heroStats = [
  { value: '7', unit: '所', label: '高校院所' },
  { value: '12', unit: '个', label: '创新载体' },
  { value: '3,200', unit: '+', label: '入驻企业' },
  { value: '1.8', unit: '万', label: '创新人才' },
]

const filters = [
  { key: 'all', label: '全部' },
  { key: 'university', label: '高校' },
  { key: 'carrier', label: '载体' },
  { key: 'platform', label: '平台' },
]

const buildings = [
  {
    id: 'kcy', name: '松江大学城科创源', short: '科创源', type: 'carrier',
    x: 500, y: 500, w: 110, d: 70, h: 150,
    area: '66 万㎡', companies: '428 家', patents: '1,260 件', talents: '6,800 人',
    desc: '科创源核心承载区，集聚成果转化、企业孵化、金融与人才服务，是整个大学城创新网络的枢纽节点。',
    link: '/resource', linkText: '查看载体资源',
  },
  {
    id: 'dh', name: '东华大学', short: '东华大学', type: 'university',
    x: 165, y: 250, w: 88, d: 52, h: 104,
    area: '38 万㎡', companies: '76 家', patents: '860 件', talents: '2,100 人',
    desc: '以先进纤维材料、纺织科学与工程为特色，重点实验室与概念验证中心向企业开放共享。',
    link: '/platforms/donghua', linkText: '查看高能级平台',
  },
  {
    id: 'gcdx', name: '上海工程技术大学', short: '工程技术大学', type: 'university',
    x: 330, y: 168, w: 84, d: 50, h: 92,
    area: '31 万㎡', companies: '68 家', patents: '720 件', talents: '1,860 人',
    desc: '聚焦智能制造与轨道交通，国家大学科技园承接师生创业项目与校企联合攻关。',
    link: '/platforms/guanggu', linkText: '查看高能级平台',
  },
  {
    id: 'hz', name: '华东政法大学', short: '华东政法大学', type: 'university',
    x: 300, y: 362, w: 78, d: 48, h: 84,
    area: '24 万㎡', companies: '42 家', patents: '310 件', talents: '1,240 人',
    desc: '法学与知识产权服务优势突出，为科创企业提供专利布局、合规与涉外法律服务。',
    link: '/zlgxc', linkText: '进入专利共享池',
  },
  {
    id: 'dwjm', name: '上海对外经贸大学', short: '对外经贸大学', type: 'university',
    x: 505, y: 232, w: 82, d: 48, h: 80,
    area: '22 万㎡', companies: '36 家', patents: '260 件', talents: '980 人',
    desc: '面向国际贸易与数字经济，提供产业研究、跨境电商与供应链金融支撑。',
    link: '/platform-index', linkText: '查看高能级平台',
  },
  {
    id: 'lixin', name: '上海立信会计金融学院', short: '立信会计金融', type: 'university',
    x: 700, y: 320, w: 78, d: 46, h: 88,
    area: '20 万㎡', companies: '30 家', patents: '180 件', talents: '760 人',
    desc: '金融与会计人才培养基地，联动区内金融机构共建实习实践与投融资对接通道。',
    link: '/finance-support', linkText: '查看金融服务',
  },
  {
    id: 'sjue', name: '上海视觉艺术学院', short: '视觉艺术学院', type: 'university',
    x: 848, y: 214, w: 68, d: 42, h: 68,
    area: '16 万㎡', companies: '24 家', patents: '120 件', talents: '620 人',
    desc: '数字媒体与设计学科集聚，为科技产品提供用户体验、品牌与内容创意支持。',
    link: '/platform-index', linkText: '查看高能级平台',
  },
  {
    id: 'g60', name: 'G60 科创云廊', short: 'G60 科创云廊', type: 'carrier',
    x: 250, y: 498, w: 100, d: 58, h: 122,
    area: '28 万㎡', companies: '560 家', patents: '980 件', talents: '3,400 人',
    desc: '长三角 G60 科创走廊标志性载体，集聚集成电路、人工智能与生物医药企业。',
    link: '/resource', linkText: '查看载体资源',
  },
  {
    id: 'lingang', name: '临港松江科技城', short: '临港松江科技城', type: 'carrier',
    x: 772, y: 505, w: 94, d: 54, h: 112,
    area: '42 万㎡', companies: '680 家', patents: '1,120 件', talents: '4,100 人',
    desc: '先进制造与工业互联网集群，提供中试熟化、检验检测与产业空间一体化服务。',
    link: '/resource', linkText: '查看载体资源',
  },
  {
    id: 'lab', name: '共享实验室集群', short: '共享实验室', type: 'platform',
    x: 630, y: 468, w: 70, d: 44, h: 66,
    area: '8 万㎡', companies: '12 家', patents: '340 件', talents: '520 人',
    desc: '跨校大型科研仪器共享网络，设备预约、检测服务与技术经理人在线对接。',
    link: '/cgzh/laboratory', linkText: '进入共享实验室',
  },
  {
    id: 'sc', name: '大学城双创集聚区', short: '双创集聚区', type: 'platform',
    x: 408, y: 566, w: 64, d: 40, h: 54,
    area: '5 万㎡', companies: '96 家', patents: '210 件', talents: '880 人',
    desc: '面向大学生与青年创客的孵化空间，提供工位、路演、创业辅导与政策申报服务。',
    link: '/cxybm', linkText: '查看产学研计划',
  },
]

const capabilities = [
  {
    title: '空间可视',
    desc: '把园区、楼宇、高校与平台放到同一张等距沙盘上，楼层、面积与入驻情况一图纵览。',
    kpi: '11 个空间节点',
    kpiLabel: '高校 · 载体 · 平台一图统览',
  },
  {
    title: '资源联动',
    desc: '点击楼宇即可联动查看载体空间、企业与专利数据，并直达载体资源、专利共享池等服务。',
    kpi: '5 类资源入口',
    kpiLabel: '空间数据与业务服务双向跳转',
  },
  {
    title: '运营态势',
    desc: '以统一的数据口径呈现企业、人才、成果的分布与变化，为招商、服务与决策提供依据。',
    kpi: '4 项核心指标',
    kpiLabel: '企业 · 人才 · 专利 · 成果',
  },
]

const activeFilter = ref('all')
const selectedId = ref('kcy')
const hoverId = ref('')
const activeCap = ref(0)

const visibleBuildings = computed(() =>
  activeFilter.value === 'all'
    ? buildings
    : buildings.filter((b) => b.type === activeFilter.value)
)

const selected = computed(
  () => buildings.find((b) => b.id === selectedId.value) || visibleBuildings.value[0]
)

function setFilter (key) {
  activeFilter.value = key
}

watch(activeFilter, () => {
  if (!visibleBuildings.value.some((b) => b.id === selectedId.value)) {
    selectedId.value = visibleBuildings.value[0]?.id || ''
  }
})

function select (id) {
  selectedId.value = id
}

function typeLabel (type) {
  return { university: '高校院所', carrier: '创新载体', platform: '服务平台' }[type] || ''
}

/* ===== 能力叙事：按滚动位置切换视觉，保证最后一步也能触发 ===== */
let scrollTicking = false

function updateActiveCap () {
  const steps = document.querySelectorAll('.dt-step')
  if (!steps.length) return
  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
  if (nearBottom) {
    activeCap.value = steps.length - 1
    return
  }
  const mid = window.innerHeight * 0.5
  let next = 0
  steps.forEach((el, i) => {
    if (el.getBoundingClientRect().top <= mid) next = i
  })
  if (activeCap.value !== next) activeCap.value = next
}

function onStoryScroll () {
  if (scrollTicking) return
  scrollTicking = true
  requestAnimationFrame(() => {
    updateActiveCap()
    scrollTicking = false
  })
}

onMounted(() => {
  updateActiveCap()
  window.addEventListener('scroll', onStoryScroll, { passive: true })
  window.addEventListener('resize', onStoryScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onStoryScroll)
  window.removeEventListener('resize', onStoryScroll)
})

/* ===== 等距投影 ===== */
function ground (b) {
  return {
    a: [b.x, b.y],
    b: [b.x + b.w * ISO_X, b.y - b.w * ISO_Y],
    c: [b.x + (b.w - b.d) * ISO_X, b.y - (b.w + b.d) * ISO_Y],
    d: [b.x - b.d * ISO_X, b.y - b.d * ISO_Y],
  }
}

function shift (p, h) {
  return [p[0], p[1] - h]
}

function pts (list) {
  return list.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
}

function topFace (b) {
  const g = ground(b)
  return pts([shift(g.a, b.h), shift(g.b, b.h), shift(g.c, b.h), shift(g.d, b.h)])
}

function leftFace (b) {
  const g = ground(b)
  return pts([g.d, g.a, shift(g.a, b.h), shift(g.d, b.h)])
}

function rightFace (b) {
  const g = ground(b)
  return pts([g.a, g.b, shift(g.b, b.h), shift(g.a, b.h)])
}

function roofFace (b) {
  const g = ground(b)
  const t = [shift(g.a, b.h), shift(g.b, b.h), shift(g.c, b.h), shift(g.d, b.h)]
  const cx = (t[0][0] + t[2][0]) / 2
  const cy = (t[0][1] + t[2][1]) / 2
  const scale = 0.45
  return pts(t.map((p) => [cx + (p[0] - cx) * scale, cy + (p[1] - cy) * scale]))
}

function labelX (b) {
  const g = ground(b)
  return (shift(g.c, b.h)[0] + shift(g.a, b.h)[0]) / 2
}

function labelY (b) {
  const g = ground(b)
  return shift(g.c, b.h)[1] - 14
}
</script>

<style scoped>
.page--digital-twin {
  position: relative;
  min-height: 100vh;
  background: var(--ui-canvas, #f4f8fc);
  color: var(--ui-text, #0f172a);
  overflow-x: clip;
}
.dt-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}
.dt-bg__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(2, 132, 199, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(2, 132, 199, 0.05) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(circle at 50% 8%, #000 8%, transparent 72%);
  mask-image: radial-gradient(circle at 50% 8%, #000 8%, transparent 72%);
}
.dt-bg__glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.5;
}
.dt-bg__glow--a {
  width: 42vw; height: 42vw;
  top: -14vw; right: -8vw;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.32), transparent 65%);
}
.dt-bg__glow--b {
  width: 36vw; height: 36vw;
  top: 44vh; left: -12vw;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.16), transparent 65%);
}
.page--digital-twin > main {
  position: relative;
  z-index: 1;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 24px 72px;
}

/* ===== 首屏 ===== */
.dt-hero {
  padding: 64px 0 40px;
}
.dt-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  letter-spacing: 0.2em;
  color: var(--ui-primary);
}
.dt-hero__eyebrow .dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: var(--ui-primary);
  box-shadow: 0 0 12px rgba(14, 165, 233, 0.8);
}
.dt-hero__title {
  margin: 18px 0 16px;
  font-size: clamp(34px, 4.6vw, 58px);
  line-height: 1.12;
  letter-spacing: 0.01em;
  background: linear-gradient(120deg, #0f172a, #0284c7 58%, #0ea5e9);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.dt-hero__title span {
  display: inline-block;
}
.dt-hero__desc {
  max-width: 720px;
  margin: 0;
  font-size: 15px;
  line-height: 1.9;
  color: var(--ui-text-2);
}
.dt-hero__stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 32px 0 0;
  padding: 20px 24px;
  list-style: none;
  border: 1px solid rgba(2, 132, 199, 0.16);
  border-radius: 18px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.92), rgba(238, 245, 252, 0.82));
  box-shadow: 0 10px 28px rgba(2, 132, 199, 0.08);
  backdrop-filter: blur(10px);
}
.dt-hero__stats li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-left: 20px;
  border-left: 1px solid rgba(2, 132, 199, 0.14);
}
.dt-hero__stats li:first-child {
  border-left: none;
  padding-left: 0;
}
.dt-hero__stats strong {
  font-size: 26px;
  font-weight: 700;
  color: var(--ui-text);
  font-variant-numeric: tabular-nums;
}
.dt-hero__stats strong em {
  margin-left: 3px;
  font-style: normal;
  font-size: 13px;
  color: var(--ui-primary);
}
.dt-hero__stats span {
  font-size: 12px;
  color: var(--ui-text-3);
}

/* ===== 沙盘 ===== */
.dt-main {
  display: grid;
  grid-template-columns: minmax(0, 1.62fr) minmax(300px, 0.88fr);
  gap: 20px;
  align-items: start;
  margin-top: 12px;
}
.dt-board-panel,
.dt-side {
  border: 1px solid rgba(2, 132, 199, 0.14);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 10px 30px rgba(2, 132, 199, 0.07);
  backdrop-filter: blur(10px);
}
.dt-board-panel {
  padding: 20px;
}
.dt-panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.dt-panel-head h2 {
  margin: 0 0 4px;
  font-size: 20px;
  color: var(--ui-text);
}
.dt-panel-head p {
  margin: 0;
  font-size: 11.5px;
  letter-spacing: 0.12em;
  color: var(--ui-text-4);
}
.dt-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.dt-tab {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(2, 132, 199, 0.16);
  background: rgba(255, 255, 255, 0.8);
  color: var(--ui-text-3);
  font-size: 12.5px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.dt-tab:hover {
  color: var(--ui-primary);
  border-color: rgba(56, 189, 248, 0.45);
}
.dt-tab.active {
  color: #fff;
  border-color: transparent;
  font-weight: 600;
  background: linear-gradient(120deg, var(--ui-primary, #0284c7), var(--ui-primary-light, #38bdf8));
  box-shadow: 0 6px 16px rgba(2, 132, 199, 0.22);
}

.dt-board {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 70%, rgba(224, 242, 254, 0.7), rgba(248, 250, 252, 0.2) 70%),
    linear-gradient(180deg, #f7fbff, #eef5fc);
  border: 1px solid rgba(2, 132, 199, 0.1);
}
.dt-svg {
  display: block;
  width: 100%;
  height: auto;
}
.dt-roads path {
  fill: none;
  stroke: url(#dtRoad);
  stroke-width: 2;
  stroke-dasharray: 8 8;
  animation: dt-dash 18s linear infinite;
}
@keyframes dt-dash {
  to { stroke-dashoffset: -240; }
}

.dt-b {
  cursor: pointer;
  outline: none;
}
.dt-b__shadow {
  fill: rgba(2, 132, 199, 0.08);
}
.dt-b__top,
.dt-b__left,
.dt-b__right {
  transition: fill 0.2s ease, stroke 0.2s ease;
  stroke-width: 1;
}
/* 高校 */
.is-university .dt-b__top { fill: #e8f4ff; stroke: rgba(2, 132, 199, 0.32); }
.is-university .dt-b__left { fill: #9ed8fb; stroke: rgba(2, 132, 199, 0.22); }
.is-university .dt-b__right { fill: #5cc0f5; stroke: rgba(2, 132, 199, 0.22); }
/* 载体 */
.is-carrier .dt-b__top { fill: #d7ecff; stroke: rgba(3, 105, 161, 0.4); }
.is-carrier .dt-b__left { fill: #38bdf8; stroke: rgba(3, 105, 161, 0.28); }
.is-carrier .dt-b__right { fill: #0284c7; stroke: rgba(3, 105, 161, 0.28); }
/* 平台 */
.is-platform .dt-b__top { fill: #e6e9ff; stroke: rgba(99, 102, 241, 0.4); }
.is-platform .dt-b__left { fill: #a5b4fc; stroke: rgba(99, 102, 241, 0.28); }
.is-platform .dt-b__right { fill: #6366f1; stroke: rgba(99, 102, 241, 0.28); }

.dt-b__roof {
  fill: rgba(255, 255, 255, 0.35);
  stroke: rgba(2, 132, 199, 0.18);
}
.dt-b__label {
  font-size: 11px;
  font-weight: 600;
  text-anchor: middle;
  fill: #475569;
  opacity: 0.68;
  transition: opacity 0.2s ease, fill 0.2s ease;
  pointer-events: none;
}
.dt-b__ping {
  fill: #0ea5e9;
  opacity: 0.9;
  transform-box: fill-box;
  transform-origin: center;
  animation: dt-ping 2.6s ease-out infinite;
}
@keyframes dt-ping {
  0% { opacity: 0.8; transform: scale(1); }
  70% { opacity: 0; transform: scale(2.6); }
  100% { opacity: 0; transform: scale(2.6); }
}
.dt-b:hover .dt-b__top,
.dt-b:focus-visible .dt-b__top,
.dt-b.is-active .dt-b__top { fill: #ffffff; }
.dt-b:hover .dt-b__left,
.dt-b.is-active .dt-b__left { fill: #7dd3fc; }
.dt-b:hover .dt-b__right,
.dt-b.is-active .dt-b__right { fill: #0ea5e9; }
.dt-b:hover .dt-b__label,
.dt-b.is-active .dt-b__label {
  fill: var(--ui-primary-dark, #0369a1);
  opacity: 1;
}
.dt-b.is-active .dt-b__top {
  stroke: #0284c7;
  stroke-width: 1.6;
}
.dt-b.is-active {
  filter: drop-shadow(0 6px 14px rgba(2, 132, 199, 0.28));
}
.dt-b:focus-visible .dt-b__top {
  stroke: #0284c7;
  stroke-width: 2;
}

.dt-scan {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 22%;
  background: linear-gradient(180deg, transparent, rgba(56, 189, 248, 0.1) 70%, rgba(56, 189, 248, 0.22));
  border-bottom: 1px solid rgba(56, 189, 248, 0.35);
  animation: dt-scan 7s ease-in-out infinite;
  pointer-events: none;
}
@keyframes dt-scan {
  0%, 100% { transform: translateY(-30%); opacity: 0; }
  15% { opacity: 1; }
  60% { opacity: 0.9; }
  85% { transform: translateY(360%); opacity: 0; }
}
.dt-legend {
  position: absolute;
  left: 14px;
  bottom: 12px;
  display: flex;
  gap: 14px;
  padding: 7px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(2, 132, 199, 0.12);
  backdrop-filter: blur(8px);
  font-size: 11px;
  color: var(--ui-text-3);
}
.dt-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  display: inline-block;
  flex: none;
}
.dot--university { background: #5cc0f5; }
.dot--carrier { background: #0284c7; }
.dot--platform { background: #6366f1; }

/* ===== 右侧面板 ===== */
.dt-side {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.dt-detail {
  padding: 16px;
  border-radius: 14px;
  background: linear-gradient(160deg, rgba(240, 249, 255, 0.9), rgba(255, 255, 255, 0.9));
  border: 1px solid rgba(2, 132, 199, 0.14);
}
.dt-detail__type {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
}
.dt-detail__type.is-university { background: rgba(56, 189, 248, 0.14); color: #0369a1; }
.dt-detail__type.is-carrier { background: rgba(2, 132, 199, 0.14); color: #075985; }
.dt-detail__type.is-platform { background: rgba(99, 102, 241, 0.12); color: #4f46e5; }
.dt-detail h3 {
  margin: 10px 0 8px;
  font-size: 18px;
  color: var(--ui-text);
}
.dt-detail > p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.75;
  color: var(--ui-text-3);
}
.dt-detail__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 14px 0;
}
.dt-detail__metrics div {
  padding: 9px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(2, 132, 199, 0.1);
}
.dt-detail__metrics strong {
  display: block;
  font-size: 15px;
  color: var(--ui-text);
}
.dt-detail__metrics span {
  font-size: 11px;
  color: var(--ui-text-4);
}
.dt-detail__link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-primary);
  text-decoration: none;
}
.dt-detail__link svg {
  width: 14px; height: 14px;
  transition: transform 0.2s ease;
}
.dt-detail__link:hover svg {
  transform: translateX(3px);
}

.dt-list-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 2px;
}
.dt-list-head h4 {
  margin: 0;
  font-size: 14px;
  color: var(--ui-text);
}
.dt-list-head span {
  font-size: 11.5px;
  color: var(--ui-text-4);
}
.dt-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 330px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(2, 132, 199, 0.25) transparent;
}
.dt-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background 0.18s ease, border-color 0.18s ease;
}
.dt-list li:hover {
  background: rgba(240, 249, 255, 0.9);
}
.dt-list li.active {
  background: rgba(224, 242, 254, 0.85);
  border-color: rgba(56, 189, 248, 0.4);
}
.dt-list__name {
  font-size: 13px;
  color: var(--ui-text-2);
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dt-list li.active .dt-list__name {
  color: var(--ui-primary-darker, #075985);
  font-weight: 600;
}
.dt-list__type {
  font-size: 11px;
  color: var(--ui-text-4);
  flex: none;
}

/* ===== 能力：Apple 式吸顶滚动叙事 ===== */
.dt-capabilities {
  margin-top: 64px;
}
.dt-cap-head {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  margin-bottom: 18px;
}
.dt-cap-head__index {
  padding-top: 6px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--ui-primary);
}
.dt-cap-head h2 {
  margin: 0 0 4px;
  font-size: clamp(24px, 2.6vw, 32px);
  color: var(--ui-text);
}
.dt-cap-head p {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.1em;
  color: var(--ui-text-4);
}
.dt-story {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 56px;
  align-items: start;
}
.dt-story__media {
  position: sticky;
  top: calc(var(--site-nav-h, 72px) + 28px);
}
.dt-story__frame {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 24px;
  overflow: hidden;
  background: linear-gradient(160deg, #f8fcff, #eaf3fc);
  border: 1px solid rgba(2, 132, 199, 0.14);
  box-shadow: 0 30px 70px -40px rgba(2, 132, 199, 0.45);
}
.dt-story__defs {
  position: absolute;
  width: 0;
  height: 0;
}
.dt-story__visual {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(0.94) translateY(14px);
  transition: opacity 0.7s cubic-bezier(0.22, 0.61, 0.36, 1),
    transform 0.7s cubic-bezier(0.22, 0.61, 0.36, 1);
  pointer-events: none;
}
.dt-story__visual.active {
  opacity: 1;
  transform: none;
}
.dt-story__visual svg {
  display: block;
  width: 100%;
  height: 100%;
}
.dt-story__badge {
  position: absolute;
  top: 16px;
  right: 18px;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ui-primary-dark, #0369a1);
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(2, 132, 199, 0.16);
  backdrop-filter: blur(8px);
}
.dt-story__meta {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 34px 22px 18px;
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.92) 55%);
}
.dt-story__meta strong {
  font-size: 22px;
  color: var(--ui-text);
}
.dt-story__meta span {
  font-size: 12px;
  color: var(--ui-text-3);
}
.dt-story__steps {
  display: flex;
  flex-direction: column;
  padding: 4vh 0;
}
.dt-step {
  position: relative;
  min-height: 56vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 12px 0 12px 30px;
  border-left: 1px solid rgba(2, 132, 199, 0.14);
  opacity: 0.34;
  transform: translateY(6px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.dt-step.active {
  opacity: 1;
  transform: none;
}
.dt-step__idx {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--ui-primary);
  margin-bottom: 12px;
}
.dt-step h3 {
  margin: 0 0 12px;
  font-size: clamp(24px, 2.6vw, 32px);
  line-height: 1.2;
  color: var(--ui-text);
}
.dt-step p {
  margin: 0;
  max-width: 430px;
  font-size: 14.5px;
  line-height: 1.9;
  color: var(--ui-text-2);
}
.dt-step__line {
  position: absolute;
  left: -1px;
  top: 40%;
  width: 2px;
  height: 0;
  border-radius: 2px;
  background: linear-gradient(180deg, #38bdf8, #0284c7);
  transition: top 0.55s ease, height 0.55s ease;
}
.dt-step.active .dt-step__line {
  top: 18%;
  height: 64%;
}

@media (max-width: 1024px) {
  .dt-main {
    grid-template-columns: 1fr;
  }
  .dt-side {
    order: 2;
  }
  .dt-list {
    max-height: 240px;
  }
  .dt-story {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .dt-story__media {
    position: sticky;
    top: calc(var(--site-nav-h, 72px) + 12px);
    z-index: 2;
  }
  .dt-story__steps {
    padding: 0;
  }
  .dt-step {
    min-height: 0;
    padding: 22px 0 22px 18px;
    opacity: 0.6;
  }
  .dt-step.active {
    opacity: 1;
  }
}
@media (max-width: 720px) {
  .page--digital-twin > main {
    padding: 0 16px 56px;
  }
  .dt-hero {
    padding: 44px 0 28px;
  }
  .dt-hero__stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    padding: 18px;
  }
  .dt-hero__stats li:nth-child(odd) {
    border-left: none;
    padding-left: 0;
  }
  .dt-board-panel {
    padding: 14px;
  }
  .dt-legend {
    left: 8px;
    bottom: 8px;
    gap: 10px;
    font-size: 10px;
  }
  .dt-scan {
    display: none;
  }
  .dt-story__frame {
    aspect-ratio: 16 / 11;
    border-radius: 18px;
  }
  .dt-story__meta {
    padding: 26px 16px 12px;
  }
  .dt-story__meta strong {
    font-size: 18px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dt-story__visual,
  .dt-step,
  .dt-step__line,
  .dt-b__ping,
  .dt-scan {
    transition: none;
    animation: none;
  }
}
</style>
