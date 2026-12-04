<template>
  <div class="page page--company-index" :class="{ 'theme-light': !isDark }">
    <div class="ci-bg" aria-hidden="true">
      <div class="ci-bg__grid"></div>
      <div class="ci-bg__glow ci-bg__glow--a"></div>
      <div class="ci-bg__glow ci-bg__glow--b"></div>
    </div>

    <main>
      <header class="ci-hero">
        <div class="ci-hero__watermark" aria-hidden="true">SOURCE</div>
        <div class="ci-hero__layout">
          <div class="ci-hero__content">
            <span class="ci-hero__eyebrow">
              <span class="ci-dot"></span>
              SONGJIANG UNIVERSITY TOWN
            </span>
            <h1>上海松江高创源科技服务有限公司</h1>
            <p class="ci-hero__tagline">开放共享赋能 · 创新创业筑梦</p>
            <p class="ci-hero__intro">
              为贯彻落实市委、市政府关于松江大学城优化提升的部署要求，松江区按照“高、新、特、实”的发展理念，
              积极推进松江大学城科创源建设，集聚政府、技术、市场、产业等各方资源要素，打造服务科技成果转化的沃土、
              汇聚创新创业的热土、开放共享的乐土，推动科技创新与产业创新深度融合。
            </p>
          </div>

          <div class="ci-hero__emblem" aria-hidden="true">
            <svg viewBox="0 0 360 360" fill="none">
              <defs>
                <linearGradient id="ci-orbit" x1="42" y1="40" x2="318" y2="320" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#7DD3FC" stop-opacity="0.7" />
                  <stop offset="1" stop-color="#6366F1" stop-opacity="0.08" />
                </linearGradient>
                <linearGradient id="ci-core" x1="130" y1="116" x2="232" y2="244" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#38BDF8" stop-opacity="0.24" />
                  <stop offset="1" stop-color="#6366F1" stop-opacity="0.06" />
                </linearGradient>
              </defs>
              <circle cx="180" cy="180" r="142" stroke="url(#ci-orbit)" />
              <circle cx="180" cy="180" r="112" stroke="url(#ci-orbit)" stroke-dasharray="3 8" />
              <path d="M38 180h284M180 38v284" stroke="url(#ci-orbit)" stroke-opacity="0.45" />
              <path d="m180 64 100.46 58v116L180 296l-100.46-58V122L180 64Z" stroke="url(#ci-orbit)" stroke-opacity="0.55" />
              <rect x="122" y="122" width="116" height="116" rx="30" fill="url(#ci-core)" stroke="url(#ci-orbit)" />
              <path d="m180 146 8.5 25.5L214 180l-25.5 8.5L180 214l-8.5-25.5L146 180l25.5-8.5L180 146Z" fill="#7DD3FC" fill-opacity="0.9" />
              <circle cx="180" cy="38" r="5" fill="#38BDF8" />
              <circle cx="322" cy="180" r="4" fill="#818CF8" />
              <circle cx="79.54" cy="238" r="4" fill="#38BDF8" />
              <circle cx="280.46" cy="122" r="5" fill="#7DD3FC" />
            </svg>
            <span>科创源</span>
          </div>
        </div>

        <ul class="ci-hero__stats" aria-label="平台特点">
          <li><strong>区属国有平台</strong></li>
          <li><strong>12 所高校</strong></li>
          <li><strong>2 处载体空间</strong></li>
          <li><strong>全链条服务</strong></li>
        </ul>
      </header>

      <section class="ci-section ci-about">
        <div class="ci-about__layout">
          <div class="ci-heading">
            <div class="ci-heading__meta">
              <span class="ci-heading__index">01</span>
              <span class="ci-heading__eyebrow">ABOUT US</span>
            </div>
            <h2>关于我们</h2>
          </div>
          <div class="ci-about__content">
            <p class="is-lead">
              上海松江高创源科技服务有限公司是松江区委、区政府为高水平建设松江大学城科创源专门成立的区属国有平台公司，
              承担着松江大学城科创源创新创业服务、企业服务、载体运营、投融资运作、规划展示、公共服务管理等日常工作。
            </p>
            <p>
              公司坚持围绕松江“四个区”功能定位，聚焦“2+4”现代化产业体系，围绕产业链部署创新链，坚持用好“校企双向发榜”机制，
              推动科技成果在松江高效转化、产业化；搭建校企合作桥梁，加强与松江大学城各高校及重点企业的常态化沟通联系，
              深化校企地产业化合作；发挥资源汇聚与服务集成的“总窗口”作用，统筹协调各方资源，服务科技企业快速成长；
              打造高校师生创新创业高地，提供创业指导、融资支持、产业交流、市场营销等多维度赋能。
            </p>
            <p>
              紧扣松江大学城科创源教育科技人才融合发展、政产学研用深度合作、宜学宜居创新创业集聚的总体目标，
              公司着力构建政府引导、高校参与、市场运作的协同创新机制，打通科技成果转化“最后一公里”，
              让科技创新成果更快、更好地从实验室走向市场。
            </p>
          </div>
        </div>
      </section>

      <section class="ci-section ci-values">
        <div class="ci-heading ci-heading--row">
          <div class="ci-heading__meta">
            <span class="ci-heading__index">02</span>
            <span class="ci-heading__eyebrow">MISSION · VISION · VALUES</span>
          </div>
          <h2>使命 · 愿景 · 价值观</h2>
        </div>
        <div class="ci-values__grid">
          <article class="ci-value">
            <div class="ci-value__top">
              <span class="ci-value__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M22 12h-3M12 22v-3M2 12h3" />
                </svg>
              </span>
              <span class="ci-value__number">01</span>
            </div>
            <h3>使命</h3>
            <p>打通科技成果转化“最后一公里”，让科技创新成果更快、更好地从实验室走向市场。</p>
          </article>
          <article class="ci-value">
            <div class="ci-value__top">
              <span class="ci-value__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
                  <circle cx="12" cy="12" r="2.8" />
                </svg>
              </span>
              <span class="ci-value__number">02</span>
            </div>
            <h3>愿景</h3>
            <p>打造服务科技成果转化的沃土、汇聚创新创业的热土、开放共享的乐土。</p>
          </article>
          <article class="ci-value">
            <div class="ci-value__top">
              <span class="ci-value__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
                  <path d="m8.5 12 2.2 2.2 4.8-5" />
                </svg>
              </span>
              <span class="ci-value__number">03</span>
            </div>
            <h3>价值观</h3>
            <p>坚持“高、新、特、实”发展理念，政府引导、高校参与、市场运作、多方协同。</p>
          </article>
        </div>
      </section>

      <section class="ci-section ci-services" id="services">
        <div class="ci-services__layout">
          <div class="ci-services__intro">
            <div class="ci-heading">
              <div class="ci-heading__meta">
                <span class="ci-heading__index">03</span>
                <span class="ci-heading__eyebrow">CORE SERVICES</span>
              </div>
              <h2>核心业务</h2>
            </div>
            <p class="ci-services__desc">围绕科技成果转化、载体运营与企业成长，三类服务覆盖科创源建设运营的关键环节，按顺序组合即可形成完整支撑体系。</p>
            <a href="#contact" class="ci-services__cta">
              咨询合作方案
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>

          <ol class="ci-services__list">
            <li class="ci-service">
              <a class="ci-service__link" href="#contact">
                <span class="ci-service__index" aria-hidden="true">01</span>
                <span class="ci-service__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
                  </svg>
                </span>
                <div class="ci-service__body">
                  <h3>科技成果转化服务</h3>
                  <p>坚持用好“校企双向发榜”机制，搭建校企合作桥梁，加强与松江大学城各高校及重点企业的常态化沟通联系，深化校企地产业化合作，推动科技成果在松江高效转化、产业化。</p>
                  <span class="ci-service__cta">
                    咨询
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </a>
            </li>
            <li class="ci-service">
              <a class="ci-service__link" href="#contact">
                <span class="ci-service__index" aria-hidden="true">02</span>
                <span class="ci-service__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 18l9 5 9-5" />
                  </svg>
                </span>
                <div class="ci-service__body">
                  <h3>载体运营与空间服务</h3>
                  <p>承担科创源载体运营、规划展示与公共服务管理，运营松江大学城科创源（上海视觉艺术学院德稻大师楼11层）与泰晤士创意设计产业源两处空间，为创新创业提供优质载体支撑。</p>
                  <span class="ci-service__cta">
                    咨询
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </a>
            </li>
            <li class="ci-service">
              <a class="ci-service__link" href="#contact">
                <span class="ci-service__index" aria-hidden="true">03</span>
                <span class="ci-service__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 20h18" />
                    <rect x="5" y="11" width="3.5" height="6" rx="1" />
                    <rect x="10.25" y="6" width="3.5" height="11" rx="1" />
                    <rect x="15.5" y="9" width="3.5" height="8" rx="1" />
                  </svg>
                </span>
                <div class="ci-service__body">
                  <h3>创新创业与企业服务</h3>
                  <p>打造高校师生创新创业高地，提供创业指导、融资支持、产业交流、市场营销等多维度赋能，并统筹投融资运作，发挥资源汇聚与服务集成的“总窗口”作用，服务科技企业快速成长。</p>
                  <span class="ci-service__cta">
                    咨询
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </a>
            </li>
          </ol>
        </div>
      </section>

      <section class="ci-section ci-advantages">
        <div class="ci-heading ci-heading--row">
          <div class="ci-heading__meta">
            <span class="ci-heading__index">04</span>
            <span class="ci-heading__eyebrow">WHY CHOOSE US</span>
          </div>
          <h2>为什么选择我们</h2>
        </div>
        <div class="ci-advantages__grid">
          <article class="ci-advantage">
            <div class="ci-advantage__top">
              <span class="ci-advantage__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m3 9 9-5 9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" />
                </svg>
              </span>
              <span class="ci-advantage__number">01</span>
            </div>
            <h3>区属国有平台</h3>
            <p>松江区委、区政府为高水平建设松江大学城科创源专门成立的区属国有平台公司，承担科创源建设运营与公共服务的日常工作。</p>
          </article>
          <article class="ci-advantage">
            <div class="ci-advantage__top">
              <span class="ci-advantage__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="5" r="2.5" />
                  <circle cx="5" cy="18" r="2.5" />
                  <circle cx="19" cy="18" r="2.5" />
                  <path d="m10.8 7.2-4.6 8.6M13.2 7.2l4.6 8.6M7.5 18h9" />
                </svg>
              </span>
              <span class="ci-advantage__number">02</span>
            </div>
            <h3>高校资源集聚</h3>
            <p>联动松江大学城12所高校及重点企业，建立常态化沟通联系机制，深化校企地产业化合作。</p>
          </article>
          <article class="ci-advantage">
            <div class="ci-advantage__top">
              <span class="ci-advantage__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2" />
                  <path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2" />
                </svg>
              </span>
              <span class="ci-advantage__number">03</span>
            </div>
            <h3>全链条服务</h3>
            <p>覆盖创新创业服务、企业服务、载体运营、投融资运作、规划展示与公共服务管理，形成科技成果转化全周期支撑。</p>
          </article>
          <article class="ci-advantage">
            <div class="ci-advantage__top">
              <span class="ci-advantage__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18M9 9v11" />
                </svg>
              </span>
              <span class="ci-advantage__number">04</span>
            </div>
            <h3>总窗口统筹</h3>
            <p>发挥资源汇聚与服务集成的“总窗口”作用，统筹协调政府、技术、市场、产业等各方资源，服务科技企业快速成长。</p>
          </article>
        </div>
      </section>

      <section class="ci-section ci-contact-section">
        <div class="ci-contact">
          <div class="ci-contact__ring ci-contact__ring--a" aria-hidden="true"></div>
          <div class="ci-contact__ring ci-contact__ring--b" aria-hidden="true"></div>
          <div class="ci-contact__content">
            <div class="ci-heading__meta">
              <span class="ci-heading__index">05</span>
              <span class="ci-heading__eyebrow">CONTACT US</span>
            </div>
            <h2>开启合作</h2>
            <p>高校、科研团队与企业，欢迎与我们对接合作</p>
          </div>
          <a href="#contact" class="ci-contact__button">
            立即联系我们
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
    </main>

    <footer class="ci-footer" id="contact">
      <div class="ci-footer__inner">
        <div class="ci-footer__company">
          <span class="ci-footer__mark" aria-hidden="true"></span>
          <p>&copy; 2025 上海松江高创源科技服务有限公司 · 保留所有权利</p>
        </div>
        <div class="ci-footer__details">
          <p>地址：上海市松江区文翔路2200号 上海视觉艺术学院德稻大师楼11层</p>
          <p>联系：周老师 021-57733137</p>
        </div>
        <p class="ci-footer__back">
          <a href="/">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            返回首页
          </a>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()
useSmoothScroll({ offset: 76 })
</script>

<style scoped>
.page--company-index {
  --ci-cyan: #38bdf8;
  --ci-sky: #7dd3fc;
  --ci-indigo: #818cf8;
  --ci-heading: #f3f8ff;
  --ci-text: #e8f1fb;
  --ci-muted: #9db4cd;
  --ci-line: rgba(56, 189, 248, 0.16);
  --ci-panel: linear-gradient(160deg, rgba(15, 29, 49, 0.82), rgba(7, 15, 27, 0.58));
  position: relative;
  min-height: 100vh;
  padding-top: var(--site-nav-h, 72px);
  overflow-x: hidden;
  background: #060d18;
  color: var(--ci-text);
  font-family: var(--ui-font);
}

.page--company-index *,
.page--company-index *::before,
.page--company-index *::after {
  box-sizing: border-box;
}

.page--company-index a,
.page--company-index a * {
  cursor: pointer;
}

.ci-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.ci-bg__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(56, 189, 248, 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.055) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(circle at 50% 12%, #000 8%, transparent 76%);
  mask-image: radial-gradient(circle at 50% 12%, #000 8%, transparent 76%);
}

.ci-bg__glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.42;
}

.ci-bg__glow--a {
  width: 46vw;
  height: 46vw;
  top: -13vw;
  left: -10vw;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.38), transparent 66%);
}

.ci-bg__glow--b {
  width: 42vw;
  height: 42vw;
  top: 34vh;
  right: -12vw;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.32), transparent 66%);
}

main {
  position: relative;
  z-index: 1;
}

.ci-hero,
.ci-section {
  width: 100%;
  max-width: 1228px;
  margin: 0 auto;
  padding-right: 24px;
  padding-left: 24px;
}

.ci-hero {
  position: relative;
  padding-top: clamp(54px, 7vw, 90px);
  padding-bottom: clamp(52px, 7vw, 82px);
}

.ci-hero__watermark {
  position: absolute;
  top: 14px;
  right: 20px;
  color: rgba(56, 189, 248, 0.045);
  font-size: clamp(88px, 15vw, 210px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.04em;
  pointer-events: none;
  user-select: none;
}

.ci-hero__layout {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: clamp(28px, 3.5vw, 48px);
  align-items: center;
}

.ci-hero__content {
  min-width: 0;
}

.ci-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ci-sky);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2em;
}

.ci-dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--ci-cyan);
  box-shadow: 0 0 12px var(--ci-cyan);
}

.ci-hero h1 {
  max-width: 820px;
  margin: 22px 0 20px;
  background: linear-gradient(120deg, #fff 5%, #d9efff 45%, var(--ci-sky) 76%, var(--ci-cyan));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: clamp(38px, 4vw, 52px);
  font-weight: 700;
  line-height: 1.22;
  letter-spacing: 0.025em;
}

.ci-hero__tagline {
  margin: 0 0 24px;
  color: var(--ci-sky);
  font-size: clamp(18px, 2vw, 23px);
  font-weight: 500;
  letter-spacing: 0.12em;
}

.ci-hero__intro {
  max-width: 720px;
  margin: 0;
  color: var(--ci-muted);
  font-size: 14px;
  line-height: 2;
}

.ci-hero__emblem {
  position: relative;
  width: 100%;
  max-width: 330px;
  justify-self: end;
  color: var(--ci-sky);
}

.ci-hero__emblem::before {
  content: '';
  position: absolute;
  inset: 23%;
  border-radius: 50%;
  background: rgba(56, 189, 248, 0.13);
  filter: blur(34px);
}

.ci-hero__emblem svg {
  position: relative;
  display: block;
  width: 100%;
  height: auto;
}

.ci-hero__emblem > span {
  position: absolute;
  left: 50%;
  bottom: 68px;
  transform: translateX(-50%);
  color: var(--ci-heading);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.32em;
  text-indent: 0.32em;
}

.ci-hero__stats {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: clamp(36px, 5vw, 58px) 0 0;
  padding: 8px 0;
  list-style: none;
  border: 1px solid var(--ci-line);
  border-radius: 18px;
  background: linear-gradient(160deg, rgba(15, 29, 49, 0.78), rgba(7, 15, 27, 0.52));
  box-shadow: 0 20px 60px -44px rgba(56, 189, 248, 0.6);
  backdrop-filter: blur(12px);
}

.ci-hero__stats li {
  display: flex;
  min-width: 0;
  min-height: 68px;
  align-items: center;
  justify-content: center;
  padding: 14px 20px;
  border-left: 1px solid var(--ci-line);
  text-align: center;
}

.ci-hero__stats li:first-child {
  border-left: 0;
}

.ci-hero__stats strong {
  color: var(--ci-heading);
  font-size: clamp(15px, 1.7vw, 19px);
  font-weight: 600;
  letter-spacing: 0.04em;
}

.ci-section {
  padding-top: clamp(54px, 7vw, 88px);
  padding-bottom: clamp(54px, 7vw, 88px);
}

.ci-heading {
  min-width: 0;
}

.ci-heading--row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 30px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--ci-line);
}

.ci-heading__meta {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 14px;
}

.ci-heading--row .ci-heading__meta {
  margin-bottom: 0;
}

.ci-heading__index {
  color: var(--ci-cyan);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.ci-heading__eyebrow {
  color: var(--ci-sky);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
}

.ci-heading h2,
.ci-contact h2 {
  margin: 0;
  color: var(--ci-heading);
  font-size: clamp(27px, 3vw, 38px);
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: 0.04em;
}

.ci-about {
  border-top: 1px solid var(--ci-line);
}

.ci-about__layout {
  display: grid;
  grid-template-columns: minmax(210px, 0.65fr) minmax(0, 1.65fr);
  gap: clamp(36px, 7vw, 88px);
  align-items: start;
}

.ci-about .ci-heading {
  position: sticky;
  top: calc(var(--site-nav-h, 72px) + 32px);
}

.ci-about__content {
  min-width: 0;
}

.ci-about__content p {
  margin: 0;
  padding-left: 22px;
  border-left: 1px solid rgba(56, 189, 248, 0.22);
  color: var(--ci-muted);
  font-size: 14px;
  line-height: 2;
}

.ci-about__content p + p {
  margin-top: 24px;
}

.ci-about__content p.is-lead {
  padding: 22px 24px;
  border: 1px solid var(--ci-line);
  border-left: 2px solid var(--ci-cyan);
  border-radius: 0 14px 14px 0;
  background: linear-gradient(100deg, rgba(56, 189, 248, 0.08), rgba(15, 29, 49, 0.32));
  color: var(--ci-text);
  font-size: 15px;
}

.ci-values {
  padding-top: 0;
}

.ci-values__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.ci-value,
.ci-service,
.ci-advantage {
  position: relative;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--ci-line);
  background: var(--ci-panel);
  transition: transform 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
}

.ci-value::before,
.ci-service::before,
.ci-advantage::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 88% 0%, rgba(56, 189, 248, 0.17), transparent 60%);
  opacity: 0;
  transition: opacity 260ms ease;
  pointer-events: none;
}

.ci-value:hover,
.ci-service:hover,
.ci-advantage:hover {
  transform: translateY(-2px);
  border-color: rgba(103, 232, 249, 0.45);
  box-shadow: 0 18px 44px -28px rgba(56, 189, 248, 0.7), 0 0 24px -16px rgba(56, 189, 248, 0.5);
}

.ci-value:hover::before,
.ci-service:hover::before,
.ci-advantage:hover::before {
  opacity: 1;
}

.ci-value {
  min-height: 252px;
  padding: 26px;
  border-radius: 18px;
}

.ci-value > *,
.ci-service__link,
.ci-advantage > * {
  position: relative;
  z-index: 1;
}

.ci-value__top,
.ci-advantage__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.ci-value__icon,
.ci-advantage__icon {
  display: inline-flex;
  width: 44px;
  height: 44px;
  flex: none;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(56, 189, 248, 0.18);
  border-radius: 12px;
  background: rgba(56, 189, 248, 0.07);
  color: var(--ci-sky);
}

.ci-value__icon svg,
.ci-advantage__icon svg {
  width: 22px;
  height: 22px;
}

.ci-value__number,
.ci-advantage__number {
  color: rgba(125, 211, 252, 0.38);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.14em;
}

.ci-value h3,
.ci-service h3,
.ci-advantage h3 {
  margin: 24px 0 12px;
  color: var(--ci-heading);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.ci-value p,
.ci-service p,
.ci-advantage p {
  margin: 0;
  color: var(--ci-muted);
  font-size: 13.5px;
  line-height: 1.9;
}

.ci-services {
  max-width: none;
  padding-right: max(24px, calc((100vw - 1180px) / 2));
  padding-left: max(24px, calc((100vw - 1180px) / 2));
  border-top: 1px solid var(--ci-line);
  border-bottom: 1px solid var(--ci-line);
  background: rgba(8, 18, 32, 0.36);
  scroll-margin-top: calc(var(--site-nav-h, 72px) + 16px);
}

.ci-services__layout {
  display: grid;
  grid-template-columns: minmax(240px, 300px) minmax(0, 1fr);
  gap: clamp(36px, 6vw, 76px);
  max-width: 1180px;
  margin: 0 auto;
  align-items: start;
}

.ci-services__intro {
  position: sticky;
  top: calc(var(--site-nav-h, 72px) + 32px);
}

.ci-services__desc {
  margin: 22px 0 26px;
  color: var(--ci-muted);
  font-size: 13.5px;
  line-height: 1.95;
}

.ci-services__cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--ci-cyan);
  color: var(--ci-sky);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: gap 220ms ease, color 220ms ease;
}

.ci-services__cta svg,
.ci-service__cta svg,
.ci-contact__button svg,
.ci-footer__back svg {
  width: 16px;
  height: 16px;
  flex: none;
}

.ci-services__cta:hover {
  gap: 15px;
  color: var(--ci-heading);
}

.ci-services__list {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ci-service {
  border-radius: 18px;
}

.ci-service__link {
  display: grid;
  grid-template-columns: 42px 52px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
  padding: 26px;
  color: inherit;
  text-decoration: none;
}

.ci-service__link:focus-visible,
.ci-services__cta:focus-visible,
.ci-contact__button:focus-visible,
.ci-footer__back a:focus-visible {
  outline: 2px solid var(--ci-sky);
  outline-offset: 5px;
}

.ci-service__index {
  padding-top: 5px;
  color: rgba(125, 211, 252, 0.48);
  font-size: 22px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: 0.04em;
  font-variant-numeric: tabular-nums;
}

.ci-service__icon {
  display: inline-flex;
  width: 52px;
  height: 52px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(56, 189, 248, 0.2);
  border-radius: 14px;
  background: rgba(56, 189, 248, 0.07);
  color: var(--ci-sky);
}

.ci-service__icon svg {
  width: 25px;
  height: 25px;
}

.ci-service__body {
  min-width: 0;
}

.ci-service h3 {
  margin: 0 0 10px;
  font-size: 18px;
  transition: color 220ms ease;
}

.ci-service:hover h3 {
  color: var(--ci-sky);
}

.ci-service__cta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 16px;
  color: var(--ci-sky);
  font-size: 12px;
  font-weight: 600;
}

.ci-service__cta svg {
  width: 14px;
  height: 14px;
  transition: transform 220ms ease;
}

.ci-service:hover .ci-service__cta svg {
  transform: translateX(4px);
}

.ci-advantages__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.ci-advantage {
  padding: 26px;
  border-radius: 18px;
}

.ci-advantage h3 {
  margin-top: 20px;
  font-size: 18px;
}

.ci-contact-section {
  padding-top: 0;
  padding-bottom: clamp(64px, 8vw, 104px);
}

.ci-contact {
  position: relative;
  display: flex;
  overflow: hidden;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: clamp(32px, 5vw, 52px);
  border: 1px solid rgba(125, 211, 252, 0.28);
  border-radius: 22px;
  background:
    radial-gradient(circle at 85% 10%, rgba(56, 189, 248, 0.2), transparent 45%),
    linear-gradient(120deg, #0b2945, #0b3c5c 55%, #172c59);
  box-shadow: 0 26px 70px -44px rgba(56, 189, 248, 0.7);
}

.ci-contact__content {
  position: relative;
  z-index: 1;
  min-width: 0;
}

.ci-contact .ci-heading__meta {
  margin-bottom: 16px;
}

.ci-contact .ci-heading__index,
.ci-contact .ci-heading__eyebrow {
  color: #7dd3fc;
}

.ci-contact h2 {
  color: #fff;
}

.ci-contact p {
  margin: 14px 0 0;
  color: #c4d9eb;
  font-size: 14px;
  line-height: 1.8;
}

.ci-contact__button {
  position: relative;
  z-index: 1;
  display: inline-flex;
  min-width: max-content;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 14px 22px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 12px;
  background: #eff8ff;
  box-shadow: 0 12px 32px -20px rgba(125, 211, 252, 0.9);
  color: #0b4f7a;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
  transition: transform 220ms ease, box-shadow 220ms ease, background 220ms ease;
}

.ci-contact__button:hover {
  transform: translateY(-2px);
  background: #fff;
  box-shadow: 0 16px 36px -18px rgba(125, 211, 252, 0.8);
}

.ci-contact__ring {
  position: absolute;
  border: 1px solid rgba(125, 211, 252, 0.12);
  border-radius: 50%;
  pointer-events: none;
}

.ci-contact__ring--a {
  top: -150px;
  right: -80px;
  width: 360px;
  height: 360px;
}

.ci-contact__ring--b {
  top: -95px;
  right: -25px;
  width: 250px;
  height: 250px;
}

.ci-footer {
  position: relative;
  z-index: 1;
  padding: 30px 24px 34px;
  border-top: 1px solid var(--ci-line);
  background: rgba(4, 10, 19, 0.78);
  scroll-margin-top: calc(var(--site-nav-h, 72px) + 20px);
}

.ci-footer__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 18px 32px;
  max-width: 1180px;
  margin: 0 auto;
  align-items: center;
}

.ci-footer__company {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
}

.ci-footer__mark {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--ci-cyan);
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.65);
}

.ci-footer p {
  margin: 0;
  color: var(--ci-muted);
  font-size: 12px;
  line-height: 1.8;
}

.ci-footer__details {
  display: flex;
  grid-column: 1;
  flex-wrap: wrap;
  gap: 4px 24px;
}

.ci-footer__back {
  grid-column: 2;
  grid-row: 1 / span 2;
}

.ci-footer__back a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ci-sky);
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: color 220ms ease, gap 220ms ease;
}

.ci-footer__back a:hover {
  gap: 12px;
  color: var(--ci-heading);
}

.theme-light.page--company-index {
  --ci-cyan: var(--ui-primary, #0e74b2);
  --ci-sky: var(--ui-primary-dark, #096aa6);
  --ci-indigo: #4f46b8;
  --ci-heading: var(--ui-text, #0b2945);
  --ci-text: var(--ui-text-2, #203b55);
  --ci-muted: var(--ui-text-3, #526c86);
  --ci-line: rgba(14, 116, 178, 0.17);
  --ci-panel: linear-gradient(160deg, #ffffff, #f1f7fd);
  background: var(--ui-canvas, #f3f8fd);
}

.theme-light .ci-bg__grid {
  background-image:
    linear-gradient(rgba(14, 116, 178, 0.065) 1px, transparent 1px),
    linear-gradient(90deg, rgba(14, 116, 178, 0.065) 1px, transparent 1px);
}

.theme-light .ci-bg__glow {
  opacity: 0.25;
}

.theme-light .ci-hero__watermark {
  color: rgba(14, 116, 178, 0.05);
}

.theme-light .ci-hero h1 {
  background: linear-gradient(120deg, #0b2945, #0e74b2 62%, #12669c);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.theme-light .ci-hero__stats {
  background: linear-gradient(160deg, #fff, #eef5fc);
  box-shadow: 0 16px 42px -32px rgba(14, 80, 130, 0.45);
}

.theme-light .ci-about__content p.is-lead {
  background: linear-gradient(100deg, rgba(14, 116, 178, 0.08), rgba(255, 255, 255, 0.7));
  color: var(--ui-text-2, #203b55);
}

.theme-light .ci-services {
  background: rgba(230, 241, 251, 0.58);
}

.theme-light .ci-value,
.theme-light .ci-service,
.theme-light .ci-advantage {
  box-shadow: 0 12px 30px -28px rgba(20, 75, 120, 0.45);
}

.theme-light .ci-value:hover,
.theme-light .ci-service:hover,
.theme-light .ci-advantage:hover {
  border-color: rgba(14, 116, 178, 0.42);
  box-shadow: 0 18px 40px -28px rgba(14, 116, 178, 0.48), 0 0 22px -16px rgba(14, 116, 178, 0.35);
}

.theme-light .ci-value__number,
.theme-light .ci-advantage__number,
.theme-light .ci-service__index {
  color: rgba(9, 106, 166, 0.58);
}

.theme-light .ci-footer {
  background: rgba(232, 242, 251, 0.88);
}

@media (max-width: 1080px) {
  .ci-hero__layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .ci-hero__content {
    max-width: 850px;
  }

  .ci-hero__emblem {
    display: none;
  }

  .ci-services__layout {
    grid-template-columns: minmax(220px, 260px) minmax(0, 1fr);
    gap: 34px;
  }
}

@media (max-width: 900px) {
  .ci-about__layout,
  .ci-services__layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }

  .ci-about .ci-heading,
  .ci-services__intro {
    position: static;
  }

  .ci-services__intro {
    max-width: 680px;
  }

  .ci-heading--row {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }
}

@media (max-width: 720px) {
  .ci-hero,
  .ci-section {
    padding-right: 18px;
    padding-left: 18px;
  }

  .ci-services {
    padding-right: 18px;
    padding-left: 18px;
  }

  .ci-hero__stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 0;
  }

  .ci-hero__stats li {
    min-height: 62px;
    padding: 13px 10px;
  }

  .ci-hero__stats li:nth-child(odd) {
    border-left: 0;
  }

  .ci-hero__stats li:nth-child(-n + 2) {
    border-bottom: 1px solid var(--ci-line);
  }

  .ci-values__grid,
  .ci-advantages__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .ci-value {
    min-height: 0;
  }

  .ci-contact {
    align-items: flex-start;
    flex-direction: column;
  }

  .ci-footer__inner {
    grid-template-columns: minmax(0, 1fr);
  }

  .ci-footer__back {
    grid-column: 1;
    grid-row: auto;
    margin-top: 4px;
  }
}

@media (max-width: 600px) {
  .ci-hero h1 {
    font-size: clamp(32px, 9vw, 42px);
  }

  .ci-hero__tagline {
    letter-spacing: 0.07em;
  }

  .ci-about__content p {
    padding-left: 16px;
  }

  .ci-about__content p.is-lead {
    padding: 18px;
  }

  .ci-service__link {
    grid-template-columns: 36px minmax(0, 1fr);
    gap: 14px;
    padding: 22px 18px;
  }

  .ci-service__icon {
    display: none;
  }

  .ci-service__body {
    grid-column: 2;
  }

  .ci-contact__button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ci-value,
  .ci-service,
  .ci-advantage,
  .ci-services__cta,
  .ci-service__cta svg,
  .ci-contact__button,
  .ci-footer__back a {
    transition: none;
  }
}
</style>
