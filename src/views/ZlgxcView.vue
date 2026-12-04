<template>
  <div class="page page--zlgxc" :class="{ 'theme-light': !isDark }">
<!-- 右侧分区导航 -->
<PageRail :sections="railSections" />

<!-- ═══ Hero ═══ -->
<section class="hero">
  <div class="container hero-content">
    <!-- <span class="hero-badge"><span class="hero-badge-dot"></span>平台已运行 1,280 天</span> -->
    <h1>开放协作，让创新价值流动</h1>
    <p class="hero-sub">专利共享池连接企业、高校与个人发明人，通过标准化授权和透明的收益分配机制，降低技术获取门槛，加速科技成果转化。</p>
    <div class="hero-search" role="search">
      <input type="text" placeholder="搜索专利名称、技术领域、专利号…" aria-label="搜索专利">
      <button type="button">检索</button>
    </div>
    <div class="hero-stats">
      <div class="hero-stat">
        <div class="hero-stat-value">12,860</div>
        <div class="hero-stat-label">入池专利</div>
      </div>
      <div class="hero-stat">
        <div class="hero-stat-value">46</div>
        <div class="hero-stat-label">技术领域</div>
      </div>
      <div class="hero-stat">
        <div class="hero-stat-value">3,200+</div>
        <div class="hero-stat-label">共享成员</div>
      </div>
      <div class="hero-stat">
        <div class="hero-stat-value">892</div>
        <div class="hero-stat-label">成交案例</div>
      </div>
    </div>
  </div>
</section>

<!-- ═══ Categories ═══ -->
<section class="categories" id="categories">
  <div class="container">
    <h2 class="section-title">技术领域分类</h2>
    <p class="section-desc">按技术领域浏览入池专利，快速定位你关注的创新方向</p>
    <div class="cat-grid">
      <div class="cat-card" tabindex="0" role="button" aria-label="浏览人工智能领域专利">
        <div class="cat-icon ai">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2a4 4 0 0 1 4 4v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V6a4 4 0 0 1 4-4Z"/><path d="M16 14H8a4 4 0 0 0-4 4v2h16v-2a4 4 0 0 0-4-4Z"/><circle cx="9" cy="6" r=".5" fill="currentColor"/><circle cx="15" cy="6" r=".5" fill="currentColor"/></svg>
        </div>
        <span class="cat-name">人工智能</span>
        <span class="cat-count">2,340 件</span>
      </div>
      <div class="cat-card" tabindex="0" role="button" aria-label="浏览生物医药领域专利">
        <div class="cat-icon bio">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v8m0 0v12m0-12h8m-8 0H4"/><circle cx="12" cy="6" r="3"/></svg>
        </div>
        <span class="cat-name">生物医药</span>
        <span class="cat-count">1,856 件</span>
      </div>
      <div class="cat-card" tabindex="0" role="button" aria-label="浏览新能源领域专利">
        <div class="cat-icon energy">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z"/></svg>
        </div>
        <span class="cat-name">新能源</span>
        <span class="cat-count">1,420 件</span>
      </div>
      <div class="cat-card" tabindex="0" role="button" aria-label="浏览半导体领域专利">
        <div class="cat-icon chip">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4M18 9h4m-4 6h4"/></svg>
        </div>
        <span class="cat-name">半导体</span>
        <span class="cat-count">1,105 件</span>
      </div>
      <div class="cat-card" tabindex="0" role="button" aria-label="浏览新材料领域专利">
        <div class="cat-icon mat">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2L2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </div>
        <span class="cat-name">新材料</span>
        <span class="cat-count">986 件</span>
      </div>
      <div class="cat-card" tabindex="0" role="button" aria-label="浏览智能制造领域专利">
        <div class="cat-icon mfg">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>
        </div>
        <span class="cat-name">智能制造</span>
        <span class="cat-count">1,532 件</span>
      </div>
    </div>
  </div>
</section>

<!-- ═══ Patents ═══ -->
<section class="patents" id="patents">
  <div class="container">
    <div class="patent-header">
      <div>
        <h2 class="section-title">专利大厅</h2>
        <p class="section-desc" style="margin-bottom:0">浏览最新入池和热门共享专利</p>
      </div>
      <div class="patent-tabs" role="tablist">
        <button class="patent-tab active" role="tab" aria-selected="true">最新入池</button>
        <button class="patent-tab" role="tab" aria-selected="false">热门共享</button>
        <button class="patent-tab" role="tab" aria-selected="false">即将到期</button>
      </div>
    </div>
    <div class="patent-grid">
      <article class="patent-card">
        <div class="patent-meta">
          <span class="patent-tag">人工智能</span>
          <span class="patent-tag share">开放许可</span>
          <span class="patent-tag new">新入池</span>
          <span class="patent-date">2026-08-22</span>
        </div>
        <h3 class="patent-title">基于多模态Transformer的工业缺陷检测方法</h3>
        <p class="patent-abstract">提出一种融合视觉与声学信号的多模态Transformer架构，用于复杂工业场景下的产品表面缺陷实时检测，检测精度达到99.2%，推理速度满足产线需求。</p>
        <div class="patent-footer">
          <div class="patent-owner">
            <span class="patent-avatar">浙</span>
            <span class="patent-owner-name">浙江大学 · 张明团队</span>
          </div>
          <span class="patent-action" tabindex="0" role="button">查看详情 →</span>
        </div>
      </article>
      <article class="patent-card">
        <div class="patent-meta">
          <span class="patent-tag">新能源</span>
          <span class="patent-tag share">作价入股</span>
          <span class="patent-tag hot">热门</span>
          <span class="patent-date">2026-08-18</span>
        </div>
        <h3 class="patent-title">固态锂电池复合电解质膜制备工艺</h3>
        <p class="patent-abstract">开发了一种氧化物-聚合物复合电解质膜的低温制备方法，在120°C条件下即可实现离子电导率超过3.5 mS/cm，显著降低固态电池制造成本。</p>
        <div class="patent-footer">
          <div class="patent-owner">
            <span class="patent-avatar">清</span>
            <span class="patent-owner-name">清华大学材料学院</span>
          </div>
          <span class="patent-action" tabindex="0" role="button">查看详情 →</span>
        </div>
      </article>
      <article class="patent-card">
        <div class="patent-meta">
          <span class="patent-tag">生物医药</span>
          <span class="patent-tag share">技术转让</span>
          <span class="patent-date">2026-08-15</span>
        </div>
        <h3 class="patent-title">靶向PD-L1的新型双特异性抗体及其用途</h3>
        <p class="patent-abstract">设计了一种同时靶向PD-L1和4-1BB的双特异性抗体，在临床前模型中展现出显著的免疫增强效果和良好的安全性窗口，适用于多种实体瘤治疗。</p>
        <div class="patent-footer">
          <div class="patent-owner">
            <span class="patent-avatar">百</span>
            <span class="patent-owner-name">百济神州研究院</span>
          </div>
          <span class="patent-action" tabindex="0" role="button">查看详情 →</span>
        </div>
      </article>
      <article class="patent-card">
        <div class="patent-meta">
          <span class="patent-tag">半导体</span>
          <span class="patent-tag share">开放许可</span>
          <span class="patent-tag new">新入池</span>
          <span class="patent-date">2026-08-20</span>
        </div>
        <h3 class="patent-title">面向边缘推理的稀疏化神经网络加速芯片</h3>
        <p class="patent-abstract">提出一种动态稀疏感知的近存计算架构，在12nm工艺下实现2.4 TOPS/W能效比，适用于IoT和边缘设备上的实时AI推理任务。</p>
        <div class="patent-footer">
          <div class="patent-owner">
            <span class="patent-avatar">中</span>
            <span class="patent-owner-name">中科院微电子所</span>
          </div>
          <span class="patent-action" tabindex="0" role="button">查看详情 →</span>
        </div>
      </article>
      <article class="patent-card">
        <div class="patent-meta">
          <span class="patent-tag">智能制造</span>
          <span class="patent-tag share">作价入股</span>
          <span class="patent-tag hot">热门</span>
          <span class="patent-date">2026-08-10</span>
        </div>
        <h3 class="patent-title">基于数字孪生的柔性产线自适应调度系统</h3>
        <p class="patent-abstract">构建了产线级数字孪生模型，结合强化学习实现多品种小批量场景下的自适应调度，产线换型时间缩短62%，设备综合利用率提升18%。</p>
        <div class="patent-footer">
          <div class="patent-owner">
            <span class="patent-avatar">华</span>
            <span class="patent-owner-name">华中科技大学</span>
          </div>
          <span class="patent-action" tabindex="0" role="button">查看详情 →</span>
        </div>
      </article>
      <article class="patent-card">
        <div class="patent-meta">
          <span class="patent-tag">新材料</span>
          <span class="patent-tag share">许可使用</span>
          <span class="patent-date">2026-08-08</span>
        </div>
        <h3 class="patent-title">超轻高强镁锂合金板材及其制备方法</h3>
        <p class="patent-abstract">通过微量稀土元素调控和异步轧制工艺，获得密度仅1.48 g/cm³、抗拉强度超过320 MPa的镁锂合金板材，适用于航空航天轻量化结构件。</p>
        <div class="patent-footer">
          <div class="patent-owner">
            <span class="patent-avatar">哈</span>
            <span class="patent-owner-name">哈尔滨工程大学</span>
          </div>
          <span class="patent-action" tabindex="0" role="button">查看详情 →</span>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- ═══ 关联图谱 ═══ -->
<section class="graph-section" id="graph">
  <div class="container">
    <h2 class="section-title">专利关联图谱</h2>
    <p class="section-desc">入池专利按技术领域与专利权属关联成网，悬停任意节点可高亮其上下游关系。</p>

    <div class="graph-wrap">
      <svg class="graph-svg" viewBox="0 0 1000 560" role="img" aria-label="专利技术领域与专利权属关联图谱">
        <!-- 连线 -->
        <g>
          <line
            v-for="link in graphLinks"
            :key="`${link.s}-${link.t}`"
            :x1="nodeById(link.s).x"
            :y1="nodeById(link.s).y"
            :x2="nodeById(link.t).x"
            :y2="nodeById(link.t).y"
            class="graph-link"
            :class="{ 'is-active': isLinkActive(link), 'is-dim': hoverId && !isLinkActive(link) }"
            :stroke="hoverId && isLinkActive(link) ? link.color : undefined"
          />
        </g>

        <!-- 中心节点 -->
        <g class="graph-node graph-node--center" :class="{ 'is-active': hoverId === 'center' }" @mouseenter="hoverId = 'center'" @mouseleave="hoverId = ''">
          <circle cx="500" cy="280" r="54" class="graph-halo" />
          <circle cx="500" cy="280" r="40" />
          <text x="500" y="276" text-anchor="middle">专利</text>
          <text x="500" y="294" text-anchor="middle">共享池</text>
        </g>

        <!-- 领域 / 权属节点 -->
        <g
          v-for="node in graphNodes"
          :key="node.id"
          class="graph-node"
          :class="[`graph-node--${node.type}`, { 'is-active': hoverId === node.id, 'is-dim': hoverId && hoverId !== node.id && !isNeighbor(node.id) }]"
          @mouseenter="hoverId = node.id"
          @mouseleave="hoverId = ''"
        >
          <circle :cx="node.x" :cy="node.y" :r="node.type === 'field' ? 34 : 24" :fill="node.color" fill-opacity="0.14" :stroke="node.color" />
          <text
            :x="node.x"
            :y="node.type === 'owner' ? node.y + 24 + 16 : node.y + 4"
            :class="{ 'graph-label--outside': node.type === 'owner' }"
            text-anchor="middle"
            :fill="node.color"
          >{{ node.label }}</text>
        </g>
      </svg>
      <div class="graph-legend">
        <span><i class="dot dot--center"></i>共享池</span>
        <span><i class="dot dot--field"></i>技术领域</span>
        <span><i class="dot dot--owner"></i>专利权属</span>
      </div>
    </div>
  </div>
</section>

<!-- ═══ Stats ═══ -->
<section class="stats" id="stats">
  <div class="container">
    <h2 class="section-title" style="text-align:center">平台数据概览</h2>
    <p class="section-desc" style="text-align:center">实时呈现专利共享池的运营数据与增长趋势</p>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-number">12,860</div>
        <div class="stat-label">入池专利总量</div>
        <div class="stat-trend up">↑ 本月 +186</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">892</div>
        <div class="stat-label">累计授权成交</div>
        <div class="stat-trend up">↑ 本月 +47</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">3,200+</div>
        <div class="stat-label">注册共享成员</div>
        <div class="stat-trend up">↑ 本月 +124</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">46</div>
        <div class="stat-label">覆盖技术领域</div>
        <div class="stat-trend neutral">— 持平</div>
      </div>
    </div>
  </div>
</section>

<!-- ═══ Process ═══ -->
<section class="process" id="process">
  <div class="container">
    <h2 class="section-title" style="text-align:center">共享流程</h2>
    <p class="section-desc" style="text-align:center">四步完成专利入池，从提交到收益全程透明可追溯</p>
    <div class="process-steps">
      <div class="step">
        <div class="step-num">1</div>
        <h3 class="step-title">提交申请</h3>
        <p class="step-desc">填写专利基本信息、权属证明和期望授权方式，提交入池申请</p>
      </div>
      <div class="step">
        <div class="step-num">2</div>
        <h3 class="step-title">审核入库</h3>
        <p class="step-desc">平台对专利有效性、权属清晰度和技术分类进行专业审核</p>
      </div>
      <div class="step">
        <div class="step-num">3</div>
        <h3 class="step-title">共享授权</h3>
        <p class="step-desc">需求方在线检索、匹配和申请授权，智能合约自动生成许可协议</p>
      </div>
      <div class="step">
        <div class="step-num">4</div>
        <h3 class="step-title">收益分配</h3>
        <p class="step-desc">授权费用按预设比例自动分配至专利权人，全程链上可追溯</p>
      </div>
    </div>
  </div>
</section>

<!-- ═══ CTA ═══ -->
<section class="cta">
  <div class="container">
    <h2>加入专利共享池</h2>
    <p>无论你是企业、高校还是个人发明人，都可以将闲置专利入池共享，让技术创造更大价值。</p>
    <button class="cta-btn" type="button" id="openApplyBtn">立即申请入驻</button>
  </div>
</section>

<!-- ═══ Apply Modal ═══ -->
<div class="modal-overlay" id="applyModal" aria-hidden="true">
  <div class="modal-container" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <button class="modal-close" id="closeModalBtn" aria-label="关闭">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <div class="modal-header">
      <h2 id="modalTitle">申请入驻专利共享池</h2>
      <p class="modal-desc">填写以下信息，我们将在 1-3 个工作日内与您联系</p>
    </div>
    <form class="apply-form" id="applyForm" novalidate>
      <div class="form-row">
        <div class="form-group">
          <label for="applicantName">申请人姓名 <span class="required">*</span></label>
          <input type="text" id="applicantName" name="name" placeholder="请输入姓名" required>
        </div>
        <div class="form-group">
          <label for="phone">联系电话 <span class="required">*</span></label>
          <input type="tel" id="phone" name="phone" placeholder="请输入手机号" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="email">电子邮箱 <span class="required">*</span></label>
          <input type="email" id="email" name="email" placeholder="请输入邮箱" required>
        </div>
        <div class="form-group">
          <label for="org">单位/机构名称</label>
          <input type="text" id="org" name="organization" placeholder="请输入单位或机构">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="identity">身份类型 <span class="required">*</span></label>
          <select id="identity" name="identity" required>
            <option value="">请选择身份类型</option>
            <option value="enterprise">企业</option>
            <option value="university">高校/科研院所</option>
            <option value="individual">个人发明人</option>
            <option value="agency">专利代理机构</option>
          </select>
        </div>
        <div class="form-group">
          <label for="techField">技术领域 <span class="required">*</span></label>
          <select id="techField" name="techField" required>
            <option value="">请选择技术领域</option>
            <option value="ai">人工智能</option>
            <option value="bio">生物医药</option>
            <option value="energy">新能源</option>
            <option value="chip">半导体</option>
            <option value="material">新材料</option>
            <option value="manufacturing">智能制造</option>
            <option value="other">其他</option>
          </select>
        </div>
      </div>
      <div class="form-group full-width">
        <label for="patentInfo">已有专利/技术简介</label>
        <textarea id="patentInfo" name="patentInfo" rows="3" placeholder="简要描述您希望入池共享的专利技术（选填）"></textarea>
      </div>
      <div class="form-group full-width">
        <label for="message">补充说明</label>
        <textarea id="message" name="message" rows="2" placeholder="其他需要说明的事项（选填）"></textarea>
      </div>
      <div class="form-agreement">
        <input type="checkbox" id="agreeTerms" name="agreeTerms" required>
        <label for="agreeTerms">我已阅读并同意 <a href="#">《平台服务协议》</a> 和 <a href="#">《知识产权声明》</a></label>
      </div>
      <button type="submit" class="submit-btn">提交申请</button>
    </form>
    <div class="form-success" id="formSuccess" style="display:none">
      <div class="success-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#16A37B" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>
      </div>
      <h3>申请提交成功！</h3>
      <p>感谢您的申请，我们将在 1-3 个工作日内通过邮件或电话与您联系。</p>
      <button class="submit-btn" id="successCloseBtn">关闭</button>
    </div>
  </div>
</div>

<!-- ═══ Footer ═══ -->
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="logo">
          <span class="logo-icon">P</span>
          <span>专利共享池</span>
        </div>
        <p>连接创新者与使用者，通过标准化授权和透明机制，加速科技成果转化与共享。</p>
      </div>
      <div class="footer-col">
        <h4>平台服务</h4>
        <ul>
          <li><a href="#">专利检索</a></li>
          <li><a href="#">入池申请</a></li>
          <li><a href="#">授权交易</a></li>
          <li><a href="#">价值评估</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>帮助支持</h4>
        <ul>
          <li><a href="#">常见问题</a></li>
          <li><a href="#">操作指南</a></li>
          <li><a href="#">API 文档</a></li>
          <li><a href="#">联系客服</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>关于我们</h4>
        <ul>
          <li><a href="#">平台介绍</a></li>
          <li><a href="#">合作伙伴</a></li>
          <li><a href="#">用户协议</a></li>
          <li><a href="#">隐私政策</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 专利共享池 Patent Sharing Pool. All rights reserved.</span>
      <span>让创新不再沉睡</span>
    </div>
  </div>
</footer>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useTheme } from '@/composables/useTheme'
import PageRail from '@/components/PageRail.vue'

const { isDark } = useTheme()

const railSections = [
  { id: 'categories', label: '技术分类' },
  { id: 'patents', label: '专利大厅' },
  { id: 'stats', label: '平台数据' },
  { id: 'process', label: '共享流程' },
]

// ═══ 专利关联图谱（数据取自本页 6 条专利）═══
const graphFields = [
  { name: '人工智能', owner: '浙江大学', color: '#38bdf8' },
  { name: '新能源', owner: '清华大学', color: '#34d399' },
  { name: '生物医药', owner: '百济神州研究院', color: '#f472b6' },
  { name: '半导体', owner: '中科院微电子所', color: '#a78bfa' },
  { name: '智能制造', owner: '华中科技大学', color: '#fbbf24' },
  { name: '新材料', owner: '哈尔滨工程大学', color: '#fb7185' },
]

const GRAPH_CX = 500
const GRAPH_CY = 280

const graphNodes = graphFields.flatMap((field, index) => {
  const fa = (-90 + index * 60) * (Math.PI / 180)
  const oa = (-90 + index * 60 + 30) * (Math.PI / 180)
  return [
    {
      id: `f${index}`,
      type: 'field',
      label: field.name,
      color: field.color,
      x: GRAPH_CX + Math.cos(fa) * 170,
      y: GRAPH_CY + Math.sin(fa) * 170,
    },
    {
      id: `o${index}`,
      type: 'owner',
      label: field.owner,
      color: field.color,
      x: GRAPH_CX + Math.cos(oa) * 290,
      y: GRAPH_CY + Math.sin(oa) * 290,
    },
  ]
})

const graphLinks = graphFields.flatMap((field, index) => [
  { s: 'center', t: `f${index}`, color: field.color },
  { s: `f${index}`, t: `o${index}`, color: field.color },
])

const hoverId = ref('')

function nodeById(id) {
  if (id === 'center') return { x: GRAPH_CX, y: GRAPH_CY }
  return graphNodes.find((node) => node.id === id) || { x: 0, y: 0 }
}

function isLinkActive(link) {
  if (!hoverId.value) return false
  return link.s === hoverId.value || link.t === hoverId.value
}

function isNeighbor(id) {
  return graphLinks.some(
    (link) =>
      (link.s === hoverId.value && link.t === id) ||
      (link.t === hoverId.value && link.s === id)
  )
}

onMounted(() => {
  document.querySelectorAll('.patent-tabs').forEach((tabGroup) => {
    tabGroup.querySelectorAll('.patent-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        tabGroup.querySelectorAll('.patent-tab').forEach((t) => {
          t.classList.remove('active')
          t.setAttribute('aria-selected', 'false')
        })
        tab.classList.add('active')
        tab.setAttribute('aria-selected', 'true')
      })
    })
  })

  const modal = document.getElementById('applyModal')
  const openBtn = document.getElementById('openApplyBtn')
  const closeBtn = document.getElementById('closeModalBtn')
  const successCloseBtn = document.getElementById('successCloseBtn')
  const form = document.getElementById('applyForm')
  const formSuccess = document.getElementById('formSuccess')
  if (!modal) return

  let resetTimer = null

  const openModal = () => {
    modal.classList.add('active')
    modal.setAttribute('aria-hidden', 'false')
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    modal.classList.remove('active')
    modal.setAttribute('aria-hidden', 'true')
    document.body.style.overflow = ''
    resetTimer = setTimeout(() => {
      form.style.display = ''
      formSuccess.style.display = 'none'
      form.reset()
    }, 300)
  }

  const onOverlay = (e) => { if (e.target === modal) closeModal() }
  const onKeydown = (e) => { if (e.key === 'Escape' && modal.classList.contains('active')) closeModal() }
  const onSubmit = (e) => {
    e.preventDefault()
    let valid = true
    form.querySelectorAll('[required]').forEach((field) => {
      if (!field.value.trim()) {
        field.style.borderColor = '#DC2626'
        valid = false
      } else {
        field.style.borderColor = ''
      }
    })
    if (!valid) return
    form.style.display = 'none'
    formSuccess.style.display = 'block'
  }

  openBtn?.addEventListener('click', openModal)
  closeBtn?.addEventListener('click', closeModal)
  successCloseBtn?.addEventListener('click', closeModal)
  modal.addEventListener('click', onOverlay)
  document.addEventListener('keydown', onKeydown)
  form?.addEventListener('submit', onSubmit)

  onBeforeUnmount(() => {
    clearTimeout(resetTimer)
    openBtn?.removeEventListener('click', openModal)
    closeBtn?.removeEventListener('click', closeModal)
    successCloseBtn?.removeEventListener('click', closeModal)
    modal.removeEventListener('click', onOverlay)
    document.removeEventListener('keydown', onKeydown)
    form?.removeEventListener('submit', onSubmit)
    document.body.style.overflow = ''
  })
})
</script>

<style scoped>

/* ── Reset & Base ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
.page--zlgxc {
  --color-bg:        var(--ui-canvas, #f8fafc);
  --color-bg-alt:    var(--ui-surface-alt, #f1f5f9);
  --color-surface:   var(--ui-surface, #ffffff);
  --color-primary:   var(--ui-primary, #0284c7);
  --color-primary-d: var(--ui-primary-dark, #0369a1);
  --color-primary-l: var(--ui-primary-light, #38bdf8);
  --color-accent:    #0ea5e9;
  --color-text:      var(--ui-text, #0f172a);
  --color-text-2:    var(--ui-text-2, #475569);
  --color-text-3:    var(--ui-text-4, #94a3b8);
  --color-border:    var(--ui-border, #e2e8f0);
  --color-border-l:  var(--ui-border-soft, #f1f5f9);
  --color-tag-bg:    var(--ui-primary-soft, #e0f2fe);
  --color-tag-text:  var(--ui-primary-dark, #0369a1);
  --color-success:   #16a37b;
  --color-warning:   #d97706;
  --radius-sm: var(--ui-radius-sm);
  --radius-md: var(--ui-radius-md);
  --radius-lg: var(--ui-radius-lg);
  --shadow-sm: 0 1px 3px rgba(22,32,54,.06);
  --shadow-md: 0 4px 16px rgba(22,32,54,.08);
  --shadow-lg: 0 8px 30px rgba(22,32,54,.10);
  --font-sans: var(--ui-font);
  --font-mono: var(--ui-font-mono);
}
.page--zlgxc { font-size: var(--ui-fs-base); scroll-behavior: smooth; }
.page--zlgxc {
  font-family: var(--font-sans);
  background: var(--color-bg);
  color: var(--color-text);
  line-height: var(--ui-lh-normal);
  -webkit-font-smoothing: antialiased;
}
a { color: var(--color-primary); text-decoration: none; }
a:hover { color: var(--color-primary-d); }
a:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; border-radius: 3px; }
img { max-width: 100%; display: block; }

/* ── Utility ── */
.container { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0; }
.section-title { font-size: 1.5rem; font-weight: 700; color: var(--color-text); margin-bottom: 8px; }
.section-desc { font-size: .95rem; color: var(--color-text-2); margin-bottom: 32px; }

/* ── Header / Nav ── */
.site-header {
  position: sticky; top: 0; z-index: 100;
  background: rgba(255,255,255,.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border-l);
}
.nav-inner {
  display: flex; align-items: center; justify-content: space-between;
  height: 60px;
}
.logo {
  display: flex; align-items: center; gap: 10px;
  font-size: 1.15rem; font-weight: 700; color: var(--color-text);
}
.logo-icon {
  width: 32px; height: 32px; border-radius: 8px;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: .85rem; font-weight: 800;
}
.nav-links { display: flex; gap: 28px; list-style: none; }
.nav-links a {
  font-size: .88rem; font-weight: 500; color: var(--color-text-2);
  transition: color .2s;
}
.nav-links a:hover, .nav-links a.active { color: var(--color-primary); }
.nav-actions { display: flex; align-items: center; gap: 12px; }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 8px 18px; border-radius: var(--radius-sm);
  font-size: .88rem; font-weight: 600; border: none; cursor: pointer;
  transition: background .2s, box-shadow .2s, transform .1s;
}
.btn:active { transform: translateY(1px); }
.btn-outline {
  background: transparent; color: var(--color-primary);
  border: 1.5px solid var(--color-border);
}
.btn-outline:hover { background: var(--color-tag-bg); border-color: var(--color-primary-l); }
.btn-primary {
  background: var(--color-primary); color: #fff;
  box-shadow: 0 2px 8px rgba(49,120,198,.25);
}
.btn-primary:hover { background: var(--color-primary-d); }
.mobile-toggle { display: none; background: none; border: none; cursor: pointer; padding: 4px; }
.mobile-toggle svg { width: 24px; height: 24px; color: var(--color-text); }

/* ── Hero ── */
.hero {
  padding: 72px 0 56px;
  background: linear-gradient(170deg, #E8F1FA 0%, var(--color-bg) 50%, #DCE9F6 100%);
  position: relative; overflow: hidden;
}
.hero::before {
  content: ''; position: absolute; top: -120px; right: -80px;
  width: 480px; height: 480px; border-radius: 50%;
  background: radial-gradient(circle, rgba(49,120,198,.08) 0%, transparent 70%);
  pointer-events: none;
}
.hero::after {
  content: ''; position: absolute; bottom: -60px; left: -40px;
  width: 320px; height: 320px; border-radius: 50%;
  background: radial-gradient(circle, rgba(14,165,233,.06) 0%, transparent 70%);
  pointer-events: none;
}
.hero-content { position: relative; z-index: 1; text-align: center; max-width: 720px; margin: 0 auto; }
.hero-badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 14px; border-radius: 20px;
  background: rgba(49,120,198,.1); color: var(--color-primary);
  font-size: .8rem; font-weight: 600; margin-bottom: 20px;
}
.hero-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--color-success); animation: page--zlgxc-pulse-dot 2s infinite; }
@keyframes page--zlgxc-pulse-dot { 0%,100% { opacity: 1; } 50% { opacity: .4; } }
.hero h1 {
  font-size: 2.5rem; font-weight: 800; line-height: 1.25;
  background: linear-gradient(135deg, var(--color-text) 30%, var(--color-primary) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 16px;
}
.hero-sub { font-size: 1.08rem; color: var(--color-text-2); margin-bottom: 36px; line-height: 1.7; }
.hero-search {
  display: flex; align-items: center; gap: 0;
  max-width: 560px; margin: 0 auto 32px;
  background: var(--color-surface);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  transition: border-color .2s, box-shadow .2s;
}
.hero-search:focus-within { border-color: var(--color-primary-l); box-shadow: 0 4px 20px rgba(49,120,198,.15); }
.hero-search input {
  flex: 1; padding: 14px 18px; border: none; outline: none;
  font-size: .95rem; color: var(--color-text); background: transparent;
}
.hero-search input::placeholder { color: var(--color-text-3); }
.hero-search button {
  padding: 14px 24px; background: var(--color-primary); color: #fff;
  border: none; cursor: pointer; font-size: .9rem; font-weight: 600;
  transition: background .2s;
}
.hero-search button:hover { background: var(--color-primary-d); }
.hero-stats { display: flex; justify-content: center; gap: 48px; flex-wrap: wrap; }
.hero-stat { text-align: center; }
.hero-stat-value { font-size: 1.6rem; font-weight: 800; color: var(--color-primary); font-family: var(--font-mono); }
.hero-stat-label { font-size: .78rem; color: var(--color-text-3); margin-top: 2px; }

/* ── Categories ── */
.categories { padding: 64px 0; }
.cat-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}
.cat-card {
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  padding: 28px 16px; border-radius: var(--radius-md);
  background: var(--color-surface); border: 1px solid var(--color-border-l);
  cursor: pointer; transition: all .25s; text-align: center;
}
.cat-card:hover { border-color: var(--color-primary-l); box-shadow: var(--shadow-md); transform: translateY(-2px); }
.cat-icon {
  width: 48px; height: 48px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.4rem;
}
.cat-icon.ai    { background: #EBF5FF; color: #3B82F6; }
.cat-icon.bio   { background: #ECFDF5; color: #10B981; }
.cat-icon.energy{ background: #FFF7ED; color: #F59E0B; }
.cat-icon.chip  { background: #F0F0FF; color: #6366F1; }
.cat-icon.mat   { background: #FEF2F2; color: #EF4444; }
.cat-icon.mfg   { background: #F0FDFA; color: #14B8A6; }
.cat-name { font-size: .92rem; font-weight: 600; color: var(--color-text); }
.cat-count { font-size: .78rem; color: var(--color-text-3); }

/* ── Patents List ── */
.patents { padding: 64px 0; background: var(--color-bg-alt); }
.patent-header { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 32px; }
.patent-tabs { display: flex; gap: 4px; background: var(--color-surface); border-radius: var(--radius-sm); padding: 3px; border: 1px solid var(--color-border-l); }
.patent-tab {
  padding: 6px 16px; border-radius: 5px; border: none; background: transparent;
  font-size: .82rem; font-weight: 500; color: var(--color-text-2); cursor: pointer;
  transition: all .2s;
}
.patent-tab.active { background: var(--color-primary); color: #fff; }
.patent-tab:hover:not(.active) { background: var(--color-tag-bg); }
.patent-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 20px; }
.patent-card {
  background: var(--color-surface); border-radius: var(--radius-md);
  border: 1px solid var(--color-border-l); padding: 24px;
  transition: box-shadow .25s, border-color .25s;
}
.patent-card:hover { box-shadow: var(--shadow-md); border-color: var(--color-primary-l); }
.patent-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
.patent-tag {
  display: inline-block; padding: 3px 10px; border-radius: 4px;
  font-size: .72rem; font-weight: 600;
  background: var(--color-tag-bg); color: var(--color-tag-text);
}
.patent-tag.new { background: #ECFDF5; color: #059669; }
.patent-tag.hot { background: #FEF2F2; color: #DC2626; }
.patent-tag.share { background: #EFF6FF; color: #2563EB; border: 1px solid #BFDBFE; }
.patent-date { font-size: .75rem; color: var(--color-text-3); margin-left: auto; }
.patent-title { font-size: 1rem; font-weight: 700; color: var(--color-text); line-height: 1.5; margin-bottom: 8px; }
.patent-abstract { font-size: .85rem; color: var(--color-text-2); line-height: 1.65; margin-bottom: 16px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.patent-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--color-border-l); }
.patent-owner { display: flex; align-items: center; gap: 8px; }
.patent-avatar {
  width: 28px; height: 28px; border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary-l), var(--color-accent));
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: .65rem; font-weight: 700;
}
.patent-owner-name { font-size: .8rem; color: var(--color-text-2); font-weight: 500; }
.patent-action {
  font-size: .8rem; font-weight: 600; color: var(--color-primary);
  display: flex; align-items: center; gap: 4px; cursor: pointer;
  transition: gap .2s;
}
.patent-action:hover { gap: 8px; }

/* ── 专利关联图谱 ── */
.graph-section { padding: 72px 0 8px; }
.graph-wrap {
  position: relative;
  margin-top: 8px;
  border-radius: 20px;
  background:
    radial-gradient(circle at 50% 45%, rgba(14, 165, 233, 0.08), transparent 62%),
    var(--color-surface);
  border: 1px solid var(--color-border-l);
  overflow: hidden;
}
.graph-svg { display: block; width: 100%; height: auto; }
.graph-link {
  stroke: rgba(100, 116, 139, 0.28);
  stroke-width: 1.2;
  stroke-dasharray: 4 6;
  animation: graph-flow 7s linear infinite;
  transition: stroke 220ms ease, opacity 220ms ease, stroke-width 220ms ease;
}
.graph-link.is-active { stroke-width: 2; animation-duration: 2.4s; }
.graph-link.is-dim { opacity: 0.18; }
@keyframes graph-flow { to { stroke-dashoffset: -120; } }

.graph-node { cursor: pointer; transition: opacity 220ms ease; }
.graph-node circle {
  stroke-width: 1.4;
  transition: fill-opacity 220ms ease, stroke-width 220ms ease, filter 220ms ease;
}
.graph-node:hover circle { fill-opacity: 0.26; }
.graph-node.is-active circle {
  fill-opacity: 0.3;
  stroke-width: 2.4;
  filter: drop-shadow(0 0 10px currentColor);
}
.graph-node.is-dim { opacity: 0.28; }
.graph-node text {
  font-size: 13px;
  font-weight: 600;
  pointer-events: none;
  user-select: none;
}
.graph-node text.graph-label--outside { font-size: 12px; font-weight: 500; }
.graph-node--center circle { fill: rgba(14, 165, 233, 0.16); stroke: #0ea5e9; }
.graph-node--center text { fill: #0ea5e9; font-size: 14px; }
.graph-node--center .graph-halo {
  fill: rgba(14, 165, 233, 0.08);
  stroke: rgba(14, 165, 233, 0.25);
  stroke-dasharray: 3 5;
  animation: graph-pulse 4s ease-in-out infinite;
}
@keyframes graph-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

.graph-legend {
  position: absolute;
  left: 24px;
  bottom: 18px;
  display: flex;
  gap: 18px;
  font-size: 12px;
  color: var(--color-text-2);
}
.graph-legend span { display: inline-flex; align-items: center; gap: 6px; }
.graph-legend .dot { width: 8px; height: 8px; border-radius: 50%; }
.graph-legend .dot--center { background: #0ea5e9; }
.graph-legend .dot--field { background: #38bdf8; }
.graph-legend .dot--owner { background: #a78bfa; }

/* ── Stats ── */
.stats { padding: 64px 0; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.stat-card {
  background: var(--color-surface); border-radius: var(--radius-md);
  border: 1px solid var(--color-border-l); padding: 28px 24px;
  text-align: center; position: relative; overflow: hidden;
}
.stat-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
}
.stat-number { font-size: 2rem; font-weight: 800; color: var(--color-primary); font-family: var(--font-mono); margin-bottom: 4px; }
.stat-label { font-size: .85rem; color: var(--color-text-2); }
.stat-trend { display: inline-flex; align-items: center; gap: 3px; font-size: .75rem; font-weight: 600; margin-top: 8px; padding: 2px 8px; border-radius: 12px; }
.stat-trend.up { background: #ECFDF5; color: #059669; }
.stat-trend.neutral { background: var(--color-tag-bg); color: var(--color-tag-text); }

/* ── Process ── */
.process { padding: 64px 0; background: var(--color-bg-alt); }
.process-steps {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;
  position: relative;
}
.process-steps::before {
  content: ''; position: absolute; top: 36px; left: 10%; right: 10%;
  height: 2px; background: linear-gradient(90deg, var(--color-border), var(--color-primary-l), var(--color-border));
}
.step { text-align: center; position: relative; z-index: 1; }
.step-num {
  width: 48px; height: 48px; border-radius: 50%;
  background: var(--color-surface); border: 2px solid var(--color-primary-l);
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; font-weight: 800; color: var(--color-primary);
  margin: 0 auto 16px; box-shadow: var(--shadow-sm);
  transition: all .3s;
}
.step:hover .step-num { background: var(--color-primary); color: #fff; transform: scale(1.1); }
.step-title { font-size: .95rem; font-weight: 700; color: var(--color-text); margin-bottom: 6px; }
.step-desc { font-size: .82rem; color: var(--color-text-2); line-height: 1.6; }

/* ── CTA ── */
.cta {
  padding: 72px 0;
  background: linear-gradient(135deg, var(--color-primary) 0%, #0EA5E9 100%);
  text-align: center; color: #fff;
}
.cta h2 { font-size: 1.8rem; font-weight: 800; margin-bottom: 12px; }
.cta p { font-size: 1rem; opacity: .9; margin-bottom: 32px; max-width: 520px; margin-left: auto; margin-right: auto; }
.cta-btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 14px 36px; border-radius: var(--radius-sm);
  background: #fff; color: var(--color-primary); font-size: .95rem; font-weight: 700;
  border: none; cursor: pointer; box-shadow: 0 4px 16px rgba(0,0,0,.15);
  transition: transform .2s, box-shadow .2s;
}
.cta-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(0,0,0,.2); }

/* ── Footer ── */
.site-footer {
  padding: 48px 0 32px;
  background: #1A2B42; color: rgba(255,255,255,.65);
}
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 40px; }
.footer-brand { }
.footer-brand .logo { color: #fff; margin-bottom: 12px; }
.footer-brand p { font-size: .85rem; line-height: 1.7; max-width: 280px; }
.footer-col h4 { color: #fff; font-size: .88rem; font-weight: 700; margin-bottom: 16px; }
.footer-col ul { list-style: none; }
.footer-col li { margin-bottom: 10px; }
.footer-col a { color: rgba(255,255,255,.55); font-size: .85rem; transition: color .2s; }
.footer-col a:hover { color: #fff; }
.footer-bottom { padding-top: 24px; border-top: 1px solid rgba(255,255,255,.1); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; font-size: .8rem; }

/* ── Responsive ── */
@media (max-width: 1024px) {
  .cat-grid { grid-template-columns: repeat(3, 1fr); }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .process-steps { grid-template-columns: repeat(2, 1fr); }
  .process-steps::before { display: none; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 768px) {
  .nav-links { display: none; }
  .mobile-toggle { display: block; }
  .hero { padding: 48px 0 40px; }
  .hero h1 { font-size: 1.8rem; }
  .hero-stats { gap: 28px; }
  .hero-stat-value { font-size: 1.3rem; }
  .cat-grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }
  .cat-card { padding: 20px 12px; }
  .patent-grid { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
  .process-steps { grid-template-columns: 1fr; gap: 20px; }
  .footer-grid { grid-template-columns: 1fr; gap: 24px; }
  .footer-bottom { flex-direction: column; text-align: center; }
}
@media (max-width: 480px) {
  .container { padding: 0 16px; }
  .hero h1 { font-size: 1.5rem; }
  .hero-search { flex-direction: column; }
  .hero-search button { width: 100%; }
  .section-title { font-size: 1.25rem; }
}

/* ── Modal ── */
.modal-overlay {
  position: fixed; inset: 0; z-index: 1000;
  background: rgba(22,32,54,.5);
  backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center;
  opacity: 0; visibility: hidden;
  transition: opacity .3s, visibility .3s;
  padding: 20px;
}
.modal-overlay.active { opacity: 1; visibility: visible; }
.modal-overlay.active .modal-container { transform: translateY(0); }
.modal-container {
  position: relative;
  width: 100%; max-width: 640px; max-height: 90vh;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: 0 20px 60px rgba(22,32,54,.2);
  overflow-y: auto;
  transform: translateY(20px);
  transition: transform .3s;
  padding: 36px 32px;
}
.modal-close {
  position: absolute; top: 16px; right: 16px;
  width: 36px; height: 36px; border-radius: 50%;
  background: var(--color-tag-bg); border: none;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; color: var(--color-text-2);
  transition: background .2s, color .2s;
}
.modal-close:hover { background: var(--color-border); color: var(--color-text); }
.modal-header { text-align: center; margin-bottom: 28px; }
.modal-header h2 { font-size: 1.35rem; font-weight: 700; color: var(--color-text); margin-bottom: 6px; }
.modal-desc { font-size: .88rem; color: var(--color-text-2); }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group.full-width { margin-bottom: 16px; }
.form-group label { font-size: .82rem; font-weight: 600; color: var(--color-text); }
.required { color: #DC2626; }
.form-group input,
.form-group select,
.form-group textarea {
  padding: 10px 14px; border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm); font-size: .88rem;
  color: var(--color-text); background: var(--color-surface);
  transition: border-color .2s, box-shadow .2s;
  font-family: var(--font-sans);
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none; border-color: var(--color-primary-l);
  box-shadow: 0 0 0 3px rgba(49,120,198,.1);
}
.form-group textarea { resize: vertical; min-height: 70px; }
.form-agreement {
  display: flex; align-items: flex-start; gap: 8px;
  margin-bottom: 20px; font-size: .82rem; color: var(--color-text-2);
}
.form-agreement input[type="checkbox"] {
  width: 16px; height: 16px; margin-top: 2px; flex-shrink: 0;
  accent-color: var(--color-primary);
}
.form-agreement a { color: var(--color-primary); text-decoration: underline; }
.submit-btn {
  width: 100%; padding: 13px; border: none; border-radius: var(--radius-sm);
  background: var(--color-primary); color: #fff;
  font-size: .95rem; font-weight: 700; cursor: pointer;
  transition: background .2s;
}
.submit-btn:hover { background: var(--color-primary-d); }
.form-success { text-align: center; padding: 24px 0; }
.form-success .success-icon { margin-bottom: 16px; }
.form-success h3 { font-size: 1.2rem; font-weight: 700; color: var(--color-text); margin-bottom: 8px; }
.form-success p { font-size: .88rem; color: var(--color-text-2); margin-bottom: 20px; }
.form-success .submit-btn { max-width: 200px; margin: 0 auto; }

@media (max-width: 640px) {
  .modal-container { padding: 24px 20px; }
  .form-row { grid-template-columns: 1fr; }
}

/* ── Print ── */
@media print {
  .site-header, .hero-search, .cta, .mobile-toggle { display: none; }
  .page--zlgxc { background: #fff; }
  .hero { background: none; padding: 24px 0; }
  .patents, .process { background: none; }
  .patent-card, .stat-card, .cat-card { break-inside: avoid; box-shadow: none; border: 1px solid #ccc; }
}

</style>
