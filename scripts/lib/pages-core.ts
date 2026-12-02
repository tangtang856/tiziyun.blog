import { AIRPORTS, Airport, UNVERIFIED_TEXT } from "../../src/data/airports.js";
import {
  PageDef,
  SITE_DOMAIN,
  SITE_NAME,
  PUBLISH_DATE,
  UPDATED_DATE,
  buildArticleSchema,
  renderBreadcrumbHtml,
  escapeHtml
} from "./site-config.js";

function statusBadge(status: Airport["testStatus"]): string {
  if (status === "tested") return `<span class="badge badge-ok">已实测</span>`;
  if (status === "official-data") return `<span class="badge badge-blue">官方公开资料</span>`;
  return `<span class="badge badge-warn">尚未核实</span>`;
}

function formatPrice(a: Airport): string {
  return typeof a.startingPrice === "number" && a.currency
    ? `${a.currency} ${a.startingPrice}/月起`
    : UNVERIFIED_TEXT;
}

function formatTraffic(a: Airport): string {
  const p = a.plans[0];
  if (p && p.verified && typeof p.trafficGb === "number") {
    return `${p.trafficGb} GB`;
  }
  return UNVERIFIED_TEXT;
}

function buildAirportCard(a: Airport, rootPrefix: string): string {
  return `
      <article class="card">
        <div class="card-meta">
          <span class="badge badge-blue">${escapeHtml(a.categoryLabel)}</span>
          ${statusBadge(a.testStatus)}
        </div>
        <h3 class="card-title"><a href="${rootPrefix}airport/${a.slug}/index.html">${escapeHtml(a.name)}</a></h3>
        <p>${escapeHtml(a.description)}</p>
        <div class="spec-list">
          <div class="spec-item"><span class="spec-label">起步价格</span><span class="spec-value">${escapeHtml(formatPrice(a))}</span></div>
          <div class="spec-item"><span class="spec-label">套餐流量</span><span class="spec-value">${escapeHtml(formatTraffic(a))}</span></div>
          <div class="spec-item"><span class="spec-label">线路类型</span><span class="spec-value">${escapeHtml(a.lineType)}</span></div>
          <div class="spec-item"><span class="spec-label">适合人群</span><span class="spec-value">${escapeHtml(a.suitableFor[0] || UNVERIFIED_TEXT)}</span></div>
        </div>
        <p><strong>主要优点：</strong>${escapeHtml(a.advantages[0] || UNVERIFIED_TEXT)}</p>
        <p><strong>注意事项：</strong>${escapeHtml(a.disadvantages[0] || UNVERIFIED_TEXT)}</p>
        <div class="card-footer">
          <a href="${rootPrefix}airport/${a.slug}/index.html">查看档案详情</a>
          <a href="${rootPrefix}review/${a.slug}/index.html">独立评测模板 →</a>
        </div>
      </article>`;
}

const HOME_FAQS = [
  {
    q: "机场推荐应该优先看速度宣传还是付费周期？",
    a: "优先看付费周期与可核验的线路稳定性。对于任何刚接触的机场节点服务，建议一律从月付或小额按量开始验证晚高峰（20:00–23:00）丢包与客服响应，切勿在未核实口碑前一次性购买年付或多年套餐。"
  },
  {
    q: "什么是性价比机场？低价就等于高性价比吗？",
    a: "不是。真实性价比必须按「每 GB 实际可用流量成本 = 套餐价格 ÷ (标称流量 ÷ 常用节点倍率)」计算。部分极低价套餐仅提供高倍率节点、限制单设备或高峰限速，折算后的可用性价比反而低于透明标价的常规中转机场。"
  },
  {
    q: "传统 VPN 与常见的分流机场（梯子）有什么核心区别？",
    a: "传统商业 VPN 往往默认全局加密通道（如 OpenVPN/WireGuard），侧重隐私合规与跨区访问，在国内复杂网络环境下容易受到特征识别影响；而基于 Shadowsocks、Trojan、VLESS 或 Hysteria2 的分流机场，配合 Clash/Shadowrocket 规则可实现国内外分流，兼顾日常访问效率与客户端灵活性。"
  },
  {
    q: "为什么本站部分机场档案显示「尚未核实」？",
    a: "为遵守非虚构编辑政策，tiziyun.blog 严禁自动生成虚假品牌、捏造套餐报价或虚构测速评分。在站点运营方录入真实商家截图、订阅配置与实测日志前，所有示例档案的价格、官方网址与测速状态均明确标记为「尚未核实」。"
  },
  {
    q: "使用 ChatGPT、Claude 等 AI 服务，香港节点为什么常不可用？",
    a: "多数海外主流大模型服务出于地区合规政策，对香港（HK）及部分数据中心 IP 采取限制或直接封禁。需要稳定使用 AI 服务时，应优先选择美国、日本、新加坡或欧洲等受支持地区的洁净落地节点，并做好规则分流。"
  }
];

export function getCorePages(): PageDef[] {
  const pages: PageDef[] = [];

  // 1. HOMEPAGE (13 Sections in exact order)
  pages.push({
    filePath: "index.html",
    canonicalPath: "/",
    title: "机场推荐与节点选购指南（2026 核查框架）| 梯子云 tiziyun.blog",
    description:
      "聚焦机场推荐、梯子推荐、性价比机场与 VPN 节点选购核查：提供结构化机场档案库、每 GB 成本核算、多维度排行榜、横向比较工具与多平台客户端教程。",
    h1: "机场推荐与梯子节点选购指南：从线路、协议到性价比核查",
    activeNav: "home",
    searchMeta: {
      category: "首页门户",
      keywords: "机场推荐 梯子推荐 性价比机场 机场节点 vpn vpn机场 vpn节点 vpn推荐"
    },
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_DOMAIN}/`,
        description: "中文机场节点、VPN 代理协议科普与客观选购核查资讯站"
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_DOMAIN}/`
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "机场参考档案列表",
        itemListElement: AIRPORTS.map((a, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: a.name,
          url: `${SITE_DOMAIN}/airport/${a.slug}/`
        }))
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a
          }
        }))
      }
    ],
    bodyHtml: (root) => `
    <!-- Section 2: Hero -->
    <section class="hero">
      <div class="container">
        <span class="hero-badge">tiziyun.blog · 客观资料核查与技术科普门户</span>
        <h1>机场推荐与梯子节点选购指南：从线路、协议到性价比核查</h1>
        <p class="hero-lead">
          挑选稳定的机场节点或 VPN 代理服务，关键不在宣传页里的最高峰值带宽，而在<strong>线路架构（直连 / 中转 / IEPL 专线）、实际每 GB 成本、流量倍率规则与月付风险控制</strong>。本站提供统一的机场资料架构、多维度排行榜框架、横向对比工具以及 Windows / Android / iOS / macOS 教程，帮助你先看懂指标再做选择。
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${root}ranking/overall/index.html">查看综合排行榜</a>
          <a class="btn btn-secondary" href="${root}ranking/value/index.html">性价比与每 GB 换算</a>
          <a class="btn btn-secondary" href="${root}compare/index.html">机场横向对比工具</a>
          <a class="btn btn-secondary" href="${root}recommend/beginner/index.html">新手入门专题</a>
        </div>
        <p class="hero-meta-note">
          透明度声明：本站严禁虚构商家报价与伪造测速评分。尚未录入实测数据或官方账单验证的字段均明确标注为「尚未核实」，未核实套餐不参与自动价格排序。
        </p>
      </div>
    </section>

    <!-- Section 3: 快速答案 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>快速答案：选机场与 VPN 节点先看这 4 个结论</h2>
            <p>把复杂参数浓缩为购买前即可执行的判断标准</p>
          </div>
          <a href="${root}blog/how-to-choose-airport/index.html">阅读完整选购清单 →</a>
        </div>
        <div class="grid grid-4">
          <article class="card">
            <h3>1. 新手应该如何选择？</h3>
            <p>先确认是否支持 <strong>月付试错</strong>、是否兼容主流开源客户端（Clash Verge Rev / Shadowrocket / Mihomo），再检查香港、日本、新加坡节点覆盖，切忌首次购买直接年付。</p>
            <div class="card-footer"><a href="${root}recommend/beginner/index.html">新手入门专题 →</a></div>
          </article>
          <article class="card">
            <h3>2. 哪些因素最值得关注？</h3>
            <p>稳定性看 <strong>入口冗余与晚高峰丢包</strong>；实用性看 <strong>节点倍率与并发设备数</strong>；安全性看是否支持 TLS 伪装协议（Trojan / VLESS）及清晰服务条款。</p>
            <div class="card-footer"><a href="${root}blog/airport-nodes-explained/index.html">节点与线路解析 →</a></div>
          </article>
          <article class="card">
            <h3>3. 如何判断套餐是否划算？</h3>
            <p>用「套餐月价 ÷ (月流量 ÷ 常用节点倍率)」计算真实每 GB 单价。把不限时流量包和年付折算混为一谈，是最常见的价格错觉。</p>
            <div class="card-footer"><a href="${root}ranking/value/index.html">每 GB 成本计算器 →</a></div>
          </article>
          <article class="card">
            <h3>4. 购买前应该检查什么？</h3>
            <p>核查官网域名与工单渠道是否可用、流量重置日规则、是否禁止多 IP 共享、AI/流媒体节点是否单独标注高倍率，以及退款或停服边界。</p>
            <div class="card-footer"><a href="${root}blog/avoid-airport-scams/index.html">购前防跑路 8 项检查 →</a></div>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 4: 精选推荐 -->
    <section id="featured-recommend" class="section section-surface">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>机场类型精选档案（统一数据源）</h2>
            <p>以下档案全部读取自统一数据库，当前处于「待核实商业实体」阶段，绝不伪造评分或虚构优惠码</p>
          </div>
          <a href="${root}editorial-policy/index.html">查看核验与编辑政策 →</a>
        </div>
        <div class="grid grid-2">
          ${AIRPORTS.slice(0, 4)
            .map((a) => buildAirportCard(a, root))
            .join("\n")}
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>综合排行榜与维度对照表</h2>
            <p>按照可核验结构展示，无实测数据时不使用测速打分，未核实套餐不参与自动低价排序</p>
          </div>
          <a href="${root}ranking/overall/index.html">打开完整综合榜 →</a>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>档案序号</th>
                <th>档案类别 / 名称</th>
                <th>起步价格</th>
                <th>套餐流量</th>
                <th>线路架构</th>
                <th>适合人群</th>
                <th>核验状态</th>
                <th>详情入口</th>
              </tr>
            </thead>
            <tbody>
              ${AIRPORTS.map(
                (a, i) => `
              <tr>
                <td>#${i + 1}</td>
                <td><strong>${escapeHtml(a.name)}</strong></td>
                <td>${escapeHtml(formatPrice(a))}</td>
                <td>${escapeHtml(formatTraffic(a))}</td>
                <td>${escapeHtml(a.lineType)}</td>
                <td>${escapeHtml(a.suitableFor[0] || UNVERIFIED_TEXT)}</td>
                <td>${statusBadge(a.testStatus)}</td>
                <td><a href="${root}airport/${a.slug}/index.html">档案</a> · <a href="${root}review/${a.slug}/index.html">评测</a></td>
              </tr>`
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Section 6: 按需求选择 -->
    <section class="section section-surface">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>按使用需求选择专题</h2>
            <p>一个核心场景对应一篇专题指南，避免盲目对比无关参数</p>
          </div>
        </div>
        <div class="grid grid-3">
          <article class="card">
            <h3>低预算入门</h3>
            <p>控制月付门槛，识别低价套餐中的限速、单设备与高倍率限制，适合轻度检索或备用节点需求。</p>
            <div class="card-footer"><a href="${root}recommend/budget/index.html">进入低预算专题 →</a></div>
          </article>
          <article class="card">
            <h3>高端专线（IEPL/IPLC）</h3>
            <p>关注跨境专线架构、多入口冗余与低延迟抖动，面向远程办公、代码协作与长期稳定性需求。</p>
            <div class="card-footer"><a href="${root}recommend/premium/index.html">进入高端专线专题 →</a></div>
          </article>
          <article class="card">
            <h3>新手入门指南</h3>
            <p>从订阅链接、分流规则到首月试用策略，一步步建立正确的机场与客户端使用认知。</p>
            <div class="card-footer"><a href="${root}recommend/beginner/index.html">进入新手专题 →</a></div>
          </article>
          <article class="card">
            <h3>稳定优先推荐</h3>
            <p>拆解晚高峰稳定性背后的中转冗余、监控机制与服务存续评估要点。</p>
            <div class="card-footer"><a href="${root}recommend/stable/index.html">进入稳定优先专题 →</a></div>
          </article>
          <article class="card">
            <h3>AI 服务专用节点</h3>
            <p>梳理 ChatGPT、Claude、Gemini 对节点地区、IP 纯净度及分流规则的具体要求。</p>
            <div class="card-footer"><a href="${root}recommend/ai/index.html">进入 AI 节点专题 →</a></div>
          </article>
          <article class="card">
            <h3>流媒体解锁节点</h3>
            <p>说明 Netflix、Disney+、YouTube 4K 对原生 IP、带宽稳定性及流量倍率的真实影响。</p>
            <div class="card-footer"><a href="${root}recommend/streaming/index.html">进入流媒体专题 →</a></div>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 7: 机场比较 -->
    <section class="section">
      <div class="container">
        <div class="callout callout-info">
          <h2>机场节点横向比较工具</h2>
          <p>支持从统一数据库同时选择 2–4 个机场档案，在线对照价格、套餐流量、每 GB 成本、节点地区、支持协议、设备限制、AI/流媒体支持与优缺点，并附带独立每 GB 实际成本计算器。</p>
          <a class="btn btn-primary" href="${root}compare/index.html">立即打开横向比较工具 →</a>
        </div>
      </div>
    </section>

    <!-- Section 8: 最新深度评测 -->
    <section class="section section-surface">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>独立机场评测模板与档案报告</h2>
            <p>严格区分官方公开资料、编辑整理资料、实际测试结果与尚未核实字段</p>
          </div>
          <a href="${root}review/transit-standard/index.html">查看评测标准样板 →</a>
        </div>
        <div class="grid grid-3">
          ${AIRPORTS.slice(0, 3)
            .map(
              (a) => `
          <article class="card">
            <div class="card-meta">${statusBadge(a.testStatus)}<span>核验：${escapeHtml(a.lastVerified || UNVERIFIED_TEXT)}</span></div>
            <h3><a href="${root}review/${a.slug}/index.html">${escapeHtml(a.name)} 评测</a></h3>
            <p>${escapeHtml(a.description)}</p>
            <div class="card-footer"><a href="${root}review/${a.slug}/index.html">查看 17 项完整评测框架 →</a></div>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- Section 9: 教程中心 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>客户端使用教程中心</h2>
            <p>覆盖 Windows、Android、iOS、macOS 及通用分流规则设置</p>
          </div>
          <a href="${root}guides/subscription-rules/index.html">订阅与分流规则详解 →</a>
        </div>
        <div class="grid grid-4">
          <article class="card">
            <h3>Windows 教程</h3>
            <p>Clash Verge Rev 与 v2rayN 订阅导入、系统代理开启与 TUN 模式说明。</p>
            <div class="card-footer"><a href="${root}guides/windows/index.html">查看 Windows 教程 →</a></div>
          </article>
          <article class="card">
            <h3>Android 教程</h3>
            <p>Clash Meta for Android / Nekobox 配置订阅、分应用代理与后台保活设置。</p>
            <div class="card-footer"><a href="${root}guides/android/index.html">查看 Android 教程 →</a></div>
          </article>
          <article class="card">
            <h3>iOS 教程</h3>
            <p>Shadowrocket（小火箭）与 Stash 一键导入订阅、按需连接与规则分流。</p>
            <div class="card-footer"><a href="${root}guides/ios/index.html">查看 iOS 教程 →</a></div>
          </article>
          <article class="card">
            <h3>macOS 教程</h3>
            <p>Apple Silicon 机型客户端安装、终端代理环境变量与 Surge/Clash 规则管理。</p>
            <div class="card-footer"><a href="${root}guides/macos/index.html">查看 macOS 教程 →</a></div>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 10: 知识百科 -->
    <section class="section section-surface">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>机场与代理知识百科（Glossary）</h2>
            <p>看懂宣传术语背后的技术原理，避免被营销词汇误导</p>
          </div>
        </div>
        <div class="grid grid-3">
          <article class="card">
            <h3><a href="${root}glossary/iepl-iplc/index.html">IEPL 与 IPLC 专线</a></h3>
            <p>解释国际专线与公网中转的底层差异，为何专线抗晚高峰丢包但成本更高。</p>
          </article>
          <article class="card">
            <h3><a href="${root}glossary/traffic-multiplier/index.html">机场流量倍率</a></h3>
            <p>弄懂 0.5x、1x、2x、5x 倍率如何按比例扣减套餐总额度。</p>
          </article>
          <article class="card">
            <h3><a href="${root}glossary/proxy-protocols/index.html">常见代理协议对比</a></h3>
            <p>对比 Shadowsocks、VMess、VLESS、Trojan 与 Hysteria2 的特性与适用网络。</p>
          </article>
          <article class="card">
            <h3><a href="${root}glossary/tun-mode/index.html">系统代理与 TUN 模式</a></h3>
            <p>解决浏览器能通但命令行、游戏或 UWP 应用不走代理的问题。</p>
          </article>
          <article class="card">
            <h3><a href="${root}glossary/subscription-url/index.html">机场订阅链接</a></h3>
            <p>说明 Subscription URL 的节点自动更新机制与链接防泄漏注意事项。</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 11: 最新文章 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>精选深度攻略与避坑文章</h2>
            <p>针对机场节点、VPN 对比、性价比核算与风险识别的原创长文</p>
          </div>
        </div>
        <div class="grid grid-2">
          <article class="card">
            <div class="card-meta"><span class="badge">选型指南</span><span>更新于 ${UPDATED_DATE}</span></div>
            <h3><a href="${root}blog/how-to-choose-airport/index.html">VPN 机场怎么选：购买前必查的 7 项客观指标</a></h3>
            <p>从线路入口、协议栈、并发设备、工单响应到月付试错，给出一套可直接打勾核验的选型清单。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge">节点科普</span><span>更新于 ${UPDATED_DATE}</span></div>
            <h3><a href="${root}blog/airport-nodes-explained/index.html">机场节点全解析：香港、新加坡、日本与美国线路差异</a></h3>
            <p>不同地理区域的延迟特征、三大运营商互联路由差异，以及日常浏览/AI/影音的最佳地区匹配。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge">成本计算</span><span>更新于 ${UPDATED_DATE}</span></div>
            <h3><a href="${root}blog/value-per-gb-guide/index.html">性价比机场怎么算：流量倍率、月付年付折算避坑指南</a></h3>
            <p>拆解虚假低价套路，手把手教你用真实可用流量与时间风险折算实际每 GB 费用。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge">原理对比</span><span>更新于 ${UPDATED_DATE}</span></div>
            <h3><a href="${root}blog/vpn-vs-airport/index.html">VPN 与分流机场有什么区别？协议原理与适用场景对比</a></h3>
            <p>厘清商业 VPN 与代理机场在加密路径、客户端分流、跨区合规及使用体验上的本质差异。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge">风险控制</span><span>更新于 ${UPDATED_DATE}</span></div>
            <h3><a href="${root}blog/avoid-airport-scams/index.html">购买机场节点前必查 8 件事：跑路信号与隐私边界</a></h3>
            <p>总结高风险营销话术、永久套餐骗局特征，以及日常使用中的账号隔离与订阅安全建议。</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 12: FAQ -->
    <section class="section section-surface">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>常见问题（FAQ）</h2>
            <p>围绕机场推荐、性价比计算与本站数据核验原则的高频疑问解答</p>
          </div>
        </div>
        <div class="faq-list">
          ${HOME_FAQS.map(
            (f, idx) => `
          <details class="faq-item"${idx === 0 ? " open" : ""}>
            <summary>${escapeHtml(f.q)}</summary>
            <p>${escapeHtml(f.a)}</p>
          </details>`
          ).join("")}
        </div>
      </div>
    </section>
`
  });

  // 2. SIX TOPIC LANDING PAGES (/recommend/.../)
  const recommendTopics = [
    {
      slug: "budget",
      title: "低预算机场推荐筛选方法与入门门槛指南 | tiziyun.blog",
      description:
        "面向低预算用户的机场推荐核查指南：如何在控制月付开支的同时，避开限速、超高倍率与年付跑路陷阱。",
      h1: "低预算机场专题：控制月付成本与避免低价陷阱",
      lead: "预算有限并不意味着必须盲目购买「年付 20 元无限流量」这类违背带宽成本规律的套餐。真正合理的低预算策略是：选择支持月付、节点精简但协议现代（如 VLESS/Hysteria2）的轻量套餐，并严格计算折算后的每 GB 成本。",
      filterSlugs: ["budget-entry", "pay-as-you-go"],
      checklist: [
        "确认是否支持单月购买，避免为了压低月均单价而被迫预付一年费用。",
        "核查套餐是否隐藏低速上限（例如仅限 20Mbps–50Mbps）或限制仅 1 台设备同时在线。",
        "如果每月总流量低于 15GB，优先对比不限时按量流量包与小流量月付的实际浪费率。"
      ],
      relatedRankPath: "ranking/budget/index.html",
      relatedRankLabel: "查看低预算机场排行榜"
    },
    {
      slug: "premium",
      title: "高端专线机场（IEPL/IPLC）选购标准与适用场景 | tiziyun.blog",
      description:
        "解析高端专线机场推荐的核心判断标准：IEPL/IPLC 跨境专线原理、多入口冗余、晚高峰稳定性与商务场景匹配。",
      h1: "高端专线机场专题：跨境专线架构与低延迟办公需求",
      lead: "对于远程开发者、外贸团队或对晚高峰丢包零容忍的用户而言，公网中转在骨干网拥塞时段仍可能出现抖动。高端专线机场通常采用 IEPL 或 IPLC 跨境内网通道，以更高的每 GB 价格换取更可控的延迟与稳定度。",
      filterSlugs: ["iepl-premium", "transit-standard"],
      checklist: [
        "区分真实专线与普通公网中转：专线往往在晚高峰依然保持平滑延迟，且成本显著高于公网带宽。",
        "核查是否提供多个国内入口节点（如广港、沪日、京德分入口），避免单一入口波动影响全局。",
        "重点确认专线节点的流量倍率（部分专线为 1.5x–3x），避免按 1x 误算套餐可用额度。"
      ],
      relatedRankPath: "ranking/stable/index.html",
      relatedRankLabel: "查看稳定性排行榜"
    },
    {
      slug: "beginner",
      title: "新手机场入门推荐：从零看懂订阅、客户端与套餐 | tiziyun.blog",
      description:
        "第一次购买梯子/机场不知如何下手？本专题面向新手解释订阅链接、分流客户端、月付试错与地区节点选择步骤。",
      h1: "新手入门专题：第一次使用机场与客户端配置指南",
      lead: "新手挑选机场与 VPN 节点最容易踩的坑，是把「下载一个自带全部节点的一键 App」和「使用支持标准订阅链接的开源客户端」混为一谈。选择支持通用 Clash / Shadowrocket 订阅格式、提供月付试用的服务，能给你最大的自主权与安全性。",
      filterSlugs: ["transit-standard", "budget-entry"],
      checklist: [
        "先在本站教程中心装好对应系统的标准客户端（Windows 用 Clash Verge Rev，iOS 用 Shadowrocket，Android 用 Clash Meta）。",
        "首选月付入门档，重点测试香港、日本、新加坡 3 个常用地区的白天与晚高峰打开网页速度。",
        "日常保持客户端在「规则分流（Rule）」模式，防止国内网站流量也误走海外节点浪费额度。"
      ],
      relatedRankPath: "ranking/overall/index.html",
      relatedRankLabel: "查看综合排行榜与评分标准"
    },
    {
      slug: "stable",
      title: "稳定 VPN 机场推荐筛选标准与多线路冗余指南 | tiziyun.blog",
      description:
        "追求长期稳定不失联的 VPN 机场推荐指南：拆解多线 BGP 入口、订阅域名冗余、故障切换策略与主备双机场方案。",
      h1: "稳定型 VPN 与机场筛选专题：晚高峰可用性评估标准",
      lead: "没有任何单一机场能保证 100% 永不故障。真正稳定的使用策略包括两个层面：一是单家机场具备多入口冗余、及时维护节点与备用订阅域名；二是对重度依赖网络的工作者而言，准备一家主力月付机场 + 一家不限时按量机场作为热备。",
      filterSlugs: ["iepl-premium", "transit-standard", "pay-as-you-go"],
      checklist: [
        "观察商家是否提供实时节点状态页或及时的工单/公告通知机制。",
        "优先考虑同时支持 Shadowsocks/Trojan 与备用协议的架构，应对局部协议干扰。",
        "通过「主力月付 + 备用按量包」组合消除单点故障风险，比盲目寻找所谓「永久稳定」更可靠。"
      ],
      relatedRankPath: "ranking/stable/index.html",
      relatedRankLabel: "查看稳定性排行榜"
    },
    {
      slug: "ai",
      title: "AI 服务（ChatGPT/Claude）机场节点地区与 IP 要求 | tiziyun.blog",
      description:
        "面向 ChatGPT、Claude、Gemini、Cursor 等 AI 工具的机场节点选择指南：地区限制规则、IP 风控排查与分流规则建议。",
      h1: "AI 服务专用节点专题：地区合规、风控与 IP 纯净度说明",
      lead: "使用海外 AI 服务时，速度并不是唯一瓶颈——IP 所属地区与风控评分往往直接决定能否登录或是否频繁触发验证。由于香港地区多数不被 OpenAI / Anthropic 支持，合理配置分流规则指向美国、日本或新加坡洁净节点尤为关键。",
      filterSlugs: ["ai-streaming", "iepl-premium"],
      checklist: [
        "切勿将 ChatGPT、Claude 或 Gemini 路由至香港节点，应固定分流至受支持的美国、日本、新加坡或欧洲地区。",
        "避免在短时间内频繁在不同大洲节点间切换同一个 AI 账号，以免触发风控封号。",
        "若商家标注「AI 专用高倍率节点」，务必先核实其倍率扣减与实际可用性，当前示例档案状态为尚未核实。"
      ],
      relatedRankPath: "compare/index.html",
      relatedRankLabel: "打开机场横向对比工具"
    },
    {
      slug: "streaming",
      title: "流媒体解锁机场节点选择标准：Netflix/YouTube 要求 | tiziyun.blog",
      description:
        "流媒体解锁机场怎么选？详解 Netflix 非自制剧、Disney+、YouTube 4K 缓冲对原生 IP、晚高峰带宽与倍率的实际要求。",
      h1: "流媒体节点专题：原生 IP、带宽要求与倍率说明",
      lead: "看 4K 视频与解锁特定地区版权库（如 Netflix、Disney+）是高消耗流量场景。普通机房 IP 往往只能播放平台自制剧，而具备原生或家宽落地 IP 的节点通常伴随较高流量倍率，选购前需要把高清晰度视频的月消耗纳入预算。",
      filterSlugs: ["ai-streaming", "transit-standard"],
      checklist: [
        "4K 视频码率通常在 15–25 Mbps，连续观看每小时可消耗 7–11 GB 流量，若节点为 2x 倍率则翻倍扣减。",
        "解锁状态会随流媒体平台风控策略动态更新，不要轻信「永久 100% 全解锁」宣传。",
        "电视端（Apple TV / Android TV）建议确认商家设备在线数限制与路由器端代理兼容性。"
      ],
      relatedRankPath: "ranking/value/index.html",
      relatedRankLabel: "查看性价比与流量换算"
    }
  ];

  recommendTopics.forEach((topic) => {
    const matched = AIRPORTS.filter((a) => topic.filterSlugs.includes(a.slug));
    const canonicalPath = `/recommend/${topic.slug}/`;
    pages.push({
      filePath: `recommend/${topic.slug}/index.html`,
      canonicalPath,
      title: topic.title,
      description: topic.description,
      h1: topic.h1,
      activeNav: "recommend",
      searchMeta: {
        category: "需求专题",
        keywords: `${topic.h1} ${topic.slug} 机场推荐 vpn推荐`
      },
      breadcrumbs: [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        { label: "按需求专题" },
        { label: topic.h1.split("：")[0], canonicalPath }
      ],
      schemas: [
        buildArticleSchema({
          title: topic.title,
          description: topic.description,
          canonicalPath
        })
      ],
      bodyHtml: (root) => `
      <section class="section">
        <div class="container">
          ${renderBreadcrumbHtml(
            [
              { label: "首页", relPath: "index.html" },
              { label: "机场推荐专题" },
              { label: topic.h1.split("：")[0] }
            ],
            root
          )}
          <h1>${escapeHtml(topic.h1)}</h1>
          <p class="hero-lead">${escapeHtml(topic.lead)}</p>

          <div class="callout callout-info">
            <h3>本专题核心核查要点</h3>
            <ul>
              ${topic.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("\n              ")}
            </ul>
            <p style="margin-bottom:0"><a class="btn btn-primary" href="${root}${topic.relatedRankPath}">${escapeHtml(topic.relatedRankLabel)} →</a></p>
          </div>

          <h2>匹配档案模板（来自统一数据库）</h2>
          <p class="card-meta">注：下列档案当前均标记为「尚未核实」，未录入商业品牌实测前仅用于展示架构评估维度。</p>
          <div class="grid grid-2">
            ${matched.map((a) => buildAirportCard(a, root)).join("\n")}
          </div>

          <section class="section-tight">
            <h2>延伸阅读与相关工具</h2>
            <div class="tag-list">
              <a class="btn btn-secondary" href="${root}ranking/overall/index.html">综合排行榜</a>
              <a class="btn btn-secondary" href="${root}compare/index.html">横向对比工具</a>
              <a class="btn btn-secondary" href="${root}guides/windows/index.html">Windows 教程</a>
              <a class="btn btn-secondary" href="${root}guides/ios/index.html">iOS 教程</a>
              <a class="btn btn-secondary" href="${root}blog/how-to-choose-airport/index.html">7 项选型核查清单</a>
            </div>
          </section>
        </div>
      </section>`
    });
  });

  // 3. FOUR RANKING PAGES (/ranking/.../)
  const rankingConfigs = [
    {
      slug: "overall",
      title: "梯子推荐综合排行榜与核查评分标准 | tiziyun.blog",
      description:
        "tiziyun.blog 综合机场排行榜：公开展示可核验评价维度，无实测数据时不使用测速评分，所有待核实档案透明标注。",
      h1: "梯子推荐综合排行榜：基于可核验维度的公开评分框架",
      conclusion:
        "当前数据库内收录 5 类标准架构样本，均处于「尚未核实」阶段（未接入具体商业推广价格与实测节点日志）。为杜绝虚假排行榜误导，本站目前仅按「架构透明度与试错风险」展示客观参数，不虚构综合评分。",
      basis: [
        "【评分规则公开】仅当某机场同时具备：① 官方公开套餐验证、② 连续晚高峰实测记录、③ 明确退款/月付条款时，才启用加权评分。",
        "【禁用虚假测速】在缺乏实测数据（testStatus !== 'tested'）时，绝不将宣传带宽或虚拟跑分计入排名权重。",
        "【低风险优先】支持按月付费、采用标准开源客户端订阅协议的服务，在综合可用性维度优先级高于强制长周期绑定方案。"
      ],
      order: ["transit-standard", "iepl-premium", "budget-entry", "ai-streaming", "pay-as-you-go"],
      includeCalc: false
    },
    {
      slug: "value",
      title: "性价比机场排行榜与每 GB 成本核算模型 | tiziyun.blog",
      description:
        "性价比机场怎么排？按「套餐价格 ÷ (可用流量 ÷ 节点倍率)」自动折算每 GB 成本，区分月付、年付与不限时套餐。",
      h1: "性价比机场排行榜：每 GB 实际成本与倍率折算方法",
      conclusion:
        "判断性价比机场的核心公式为：每 GB 实际单价 = 套餐价格 ÷ (标称流量 ÷ 常用节点倍率)。由于目前档案套餐均处于「尚未核实」状态，未核实套餐严禁参与自动价格排序；你可直接使用下方每 GB 计算器验证任何商家的真实单价。",
      basis: [
        "【月付与年付严格区分】月付试错成本低；年付即使表观单价低，也必须计入商家存续与折旧风险，不能直接等同于低价月付。",
        "【流量倍率折算】若某套餐标称 200GB，但主力晚高峰或流媒体节点倍率为 2x，则实际有效流量仅为 100GB。",
        "【不限时套餐单列】不限时流量包按总消耗计算，不可直接当作月均固定流量参与月付性价比排名。",
        "【未核实禁止排序】凡 verified=false 或价格/流量缺失的套餐，一律显示「尚未核实」且不参与自动升序排列。"
      ],
      order: ["budget-entry", "transit-standard", "pay-as-you-go", "ai-streaming", "iepl-premium"],
      includeCalc: true
    },
    {
      slug: "budget",
      title: "低预算机场排行榜模板与月付安全阈值说明 | tiziyun.blog",
      description:
        "按低月付门槛与轻量流量结构整理的低预算机场排行榜框架，帮助你识别超售限速与高倍率陷阱。",
      h1: "低预算机场排行榜：按月付门槛与流量结构分类",
      conclusion:
        "低预算排行重点筛查「月付起步价、是否限速、并发设备数与最低消费门槛」。在商业数据核实录入之前，本页展示轻量与按量架构的客观风险对比，避免盲目追求极低价格而购买到高丢包节点。",
      basis: [
        "优先考察支持单月结算且无隐性手续费的入门档位。",
        "核查低价套餐是否限制仅使用冷门地区节点或禁用流媒体/AI 出口。",
        "所有尚未核实真实账单与实测带宽的商家，均不给出虚假低价推荐排名。"
      ],
      order: ["budget-entry", "pay-as-you-go", "transit-standard", "ai-streaming", "iepl-premium"],
      includeCalc: false
    },
    {
      slug: "stable",
      title: "稳定性优先机场排行榜模板与冗余评估依据 | tiziyun.blog",
      description:
        "从跨境专线（IEPL/IPLC）、多入口 BGP 冗余与主备策略角度整理的稳定性机场排行榜评估标准。",
      h1: "稳定性优先机场排行榜：在线率与故障切换维度说明",
      conclusion:
        "稳定性评估不能只看单一时段测速，而应关注「多入口冗余数量、晚高峰（20:00–23:00）丢包率、协议抗干扰能力以及订阅域名容灾机制」。目前各档案处于待核实状态，无实测数据的项目不参与稳定性打分。",
      basis: [
        "专线架构（IEPL/IPLC）在跨境骨干拥塞时通常具备更好的延迟一致性，但需核实入口冗余。",
        "多协议支持（Trojan / Shadowsocks / VLESS / Hysteria2）有助于在复杂网络环境中灵活切换。",
        "公开故障公告与工单响应速度是长期稳定性核验的必要辅助指标。"
      ],
      order: ["iepl-premium", "transit-standard", "pay-as-you-go", "ai-streaming", "budget-entry"],
      includeCalc: false
    }
  ];

  rankingConfigs.forEach((rc) => {
    const orderedAirports = rc.order
      .map((s) => AIRPORTS.find((a) => a.slug === s))
      .filter((x): x is Airport => Boolean(x));
    const canonicalPath = `/ranking/${rc.slug}/`;
    const extraScripts = rc.includeCalc ? ["js/airports-data.js", "js/compare.js"] : undefined;

    pages.push({
      filePath: `ranking/${rc.slug}/index.html`,
      canonicalPath,
      title: rc.title,
      description: rc.description,
      h1: rc.h1,
      activeNav: "ranking",
      extraScripts,
      searchMeta: {
        category: "排行榜",
        keywords: `${rc.h1} 机场排行 梯子推荐 性价比机场`
      },
      breadcrumbs: [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        { label: "机场排行榜" },
        { label: rc.h1.split("：")[0], canonicalPath }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: rc.h1,
          itemListElement: orderedAirports.map((a, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: a.name,
            url: `${SITE_DOMAIN}/airport/${a.slug}/`
          }))
        }
      ],
      bodyHtml: (root) => `
      <section class="section">
        <div class="container">
          ${renderBreadcrumbHtml(
            [
              { label: "首页", relPath: "index.html" },
              { label: "机场排行" },
              { label: rc.h1.split("：")[0] }
            ],
            root
          )}
          <h1>${escapeHtml(rc.h1)}</h1>
          <p class="card-meta">最后核验更新：${UPDATED_DATE} · 数据来源：tiziyun.blog 统一档案库（src/data/airports.ts）</p>

          <div class="callout callout-info">
            <h2>快速结论</h2>
            <p style="margin-bottom:0">${escapeHtml(rc.conclusion)}</p>
          </div>

          <div class="card" style="margin-bottom:1.5rem">
            <h2>排名依据与公开规则</h2>
            <ul style="margin-bottom:0">
              ${rc.basis.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n              ")}
            </ul>
          </div>

          ${
            rc.includeCalc
              ? `
          <div class="card" style="margin-bottom:1.5rem">
            <h2>每 GB 实际成本与倍率折算计算器</h2>
            <p>输入任意套餐的真实价格、标称流量、常用节点倍率与付费周期，立即得出真实单价：</p>
            <div class="calc-grid">
              <div class="calc-field">
                <label for="calcPrice">套餐价格（元）</label>
                <input id="calcPrice" class="input-control" type="number" min="1" step="0.5" value="25">
              </div>
              <div class="calc-field">
                <label for="calcTraffic">标称总流量（GB）</label>
                <input id="calcTraffic" class="input-control" type="number" min="1" step="10" value="150">
              </div>
              <div class="calc-field">
                <label for="calcMultiplier">常用节点倍率</label>
                <input id="calcMultiplier" class="input-control" type="number" min="0.1" step="0.1" value="1">
              </div>
              <div class="calc-field">
                <label for="calcCycle">计费周期（月数）</label>
                <select id="calcCycle" class="select-control">
                  <option value="1" selected>月付（1 个月）</option>
                  <option value="3">季付（3 个月）</option>
                  <option value="12">年付（12 个月）</option>
                </select>
              </div>
            </div>
            <div id="calcResult" class="callout callout-info" style="margin-bottom:0"></div>
          </div>`
              : ""
          }

          <h2>多维度比较表格</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>序号</th>
                  <th>档案名称</th>
                  <th>计费周期</th>
                  <th>起步价格</th>
                  <th>标称流量</th>
                  <th>每 GB 成本</th>
                  <th>线路架构</th>
                  <th>核验状态</th>
                  <th>评测入口</th>
                </tr>
              </thead>
              <tbody>
                ${orderedAirports
                  .map((a, idx) => {
                    const p = a.plans[0];
                    const cycleText =
                      p?.billingCycle === "monthly"
                        ? "月付"
                        : p?.billingCycle === "quarterly"
                          ? "季付"
                          : p?.billingCycle === "pay-as-you-go"
                            ? "按量不限时"
                            : UNVERIFIED_TEXT;
                    return `
                <tr>
                  <td>#${idx + 1}</td>
                  <td><a href="${root}airport/${a.slug}/index.html"><strong>${escapeHtml(a.name)}</strong></a></td>
                  <td>${escapeHtml(cycleText)}</td>
                  <td>${escapeHtml(formatPrice(a))}</td>
                  <td>${escapeHtml(formatTraffic(a))}</td>
                  <td>${UNVERIFIED_TEXT}</td>
                  <td>${escapeHtml(a.lineType)}</td>
                  <td>${statusBadge(a.testStatus)}</td>
                  <td><a href="${root}review/${a.slug}/index.html">查看评测</a></td>
                </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>

          <h2>各档位简介与适合人群</h2>
          <div class="grid grid-2">
            ${orderedAirports.map((a) => buildAirportCard(a, root)).join("\n")}
          </div>

          <section class="section-tight">
            <h2>切换其他排行榜与工具</h2>
            <div class="tag-list">
              <a class="btn btn-secondary" href="${root}ranking/overall/index.html">综合排行榜</a>
              <a class="btn btn-secondary" href="${root}ranking/value/index.html">性价比排行榜</a>
              <a class="btn btn-secondary" href="${root}ranking/budget/index.html">低预算排行榜</a>
              <a class="btn btn-secondary" href="${root}ranking/stable/index.html">稳定性排行榜</a>
              <a class="btn btn-primary" href="${root}compare/index.html">横向对比工具</a>
            </div>
          </section>
        </div>
      </section>`
    });
  });

  // 4. COMPARE PAGE (/compare/index.html)
  pages.push({
    filePath: "compare/index.html",
    canonicalPath: "/compare/",
    title: "VPN节点与机场参数横向对比工具 | tiziyun.blog",
    description:
      "支持同时选择 2–4 家机场档案进行横向对比：对照起步价格、套餐流量、每 GB 成本、节点地区、支持协议、设备限制、AI 与流媒体支持。",
    h1: "机场与 VPN 节点横向对比工具：协议、地区与限制对照",
    activeNav: "compare",
    extraScripts: ["js/airports-data.js", "js/compare.js"],
    searchMeta: {
      category: "对比工具",
      keywords: "机场对比 节点比较 vpn节点 横向对比 每GB成本计算"
    },
    breadcrumbs: [
      { label: "首页", relPath: "index.html", canonicalPath: "/" },
      { label: "机场横向对比工具", canonicalPath: "/compare/" }
    ],
    bodyHtml: (root) => `
    <section class="section">
      <div class="container">
        ${renderBreadcrumbHtml(
          [
            { label: "首页", relPath: "index.html" },
            { label: "机场横向对比工具" }
          ],
          root
        )}
        <h1>机场与 VPN 节点横向对比工具：协议、地区与限制对照</h1>
        <p class="hero-lead">从统一数据库中选择 2–4 个机场档案，动态对照线路、协议、价格与风险要点；移动端可左右滑动表格查看完整列。</p>

        <div class="card" style="margin-bottom:1.5rem">
          <h2>选择对比项目（2–4 家）</h2>
          <div class="compare-controls">
            <label class="skip-link" for="compareAddSelect">选择机场档案</label>
            <select id="compareAddSelect" class="select-control"></select>
            <button id="compareAddBtn" class="btn btn-primary" type="button">添加到对比</button>
          </div>
          <div id="compareChips" class="compare-controls" aria-live="polite"></div>

          <div id="compareEmptyState" class="callout callout-warn" style="display:none">
            请至少保留 2 家机场档案以生成横向对比表，可从上方下拉框重新添加。
          </div>

          <div id="compareTableWrap" class="table-wrap"></div>
        </div>

        <div class="card">
          <h2>辅助工具：自填套餐每 GB 实际成本换算</h2>
          <p>如果你手头已有外部机场套餐报价，可直接在下方填入价格、流量与倍率进行折算：</p>
          <div class="calc-grid">
            <div class="calc-field">
              <label for="calcPrice">套餐价格（元）</label>
              <input id="calcPrice" class="input-control" type="number" min="1" step="0.5" value="20">
            </div>
            <div class="calc-field">
              <label for="calcTraffic">标称流量（GB）</label>
              <input id="calcTraffic" class="input-control" type="number" min="1" step="10" value="100">
            </div>
            <div class="calc-field">
              <label for="calcMultiplier">常用倍率（如 1 / 2）</label>
              <input id="calcMultiplier" class="input-control" type="number" min="0.1" step="0.1" value="1">
            </div>
            <div class="calc-field">
              <label for="calcCycle">计费周期</label>
              <select id="calcCycle" class="select-control">
                <option value="1" selected>月付（1 个月）</option>
                <option value="3">季付（3 个月）</option>
                <option value="12">年付（12 个月）</option>
              </select>
            </div>
          </div>
          <div id="calcResult" class="callout callout-info" style="margin-bottom:0"></div>
        </div>
      </div>
    </section>`
  });

  // 5. AIRPORT PROFILE PAGES (/airport/[slug]/index.html) & INDEPENDENT REVIEW PAGES (/review/[slug]/index.html)
  AIRPORTS.forEach((a) => {
    const others = AIRPORTS.filter((x) => x.slug !== a.slug).slice(0, 3);
    const airportCanonical = `/airport/${a.slug}/`;
    pages.push({
      filePath: `airport/${a.slug}/index.html`,
      canonicalPath: airportCanonical,
      title: `${a.name} 资料档案：套餐、协议与核验状态 | tiziyun.blog`,
      description: `${a.name} 结构化资料页：涵盖线路架构、支持协议、地区节点、优缺点分析、适用人群与当前数据核验状态。`,
      h1: `${a.name} — 机场资料与核验档案`,
      activeNav: "review",
      searchMeta: {
        category: "机场档案",
        keywords: `${a.name} ${a.categoryLabel} ${a.protocols.join(" ")}`
      },
      breadcrumbs: [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        { label: "机场资料库", relPath: "ranking/overall/index.html", canonicalPath: "/ranking/overall/" },
        { label: a.name, canonicalPath: airportCanonical }
      ],
      schemas: [
        buildArticleSchema({
          title: `${a.name} 资料档案`,
          description: a.description,
          canonicalPath: airportCanonical
        })
      ],
      bodyHtml: (root) => `
      <section class="section">
        <div class="container">
          ${renderBreadcrumbHtml(
            [
              { label: "首页", relPath: "index.html" },
              { label: "机场排行榜", relPath: "ranking/overall/index.html" },
              { label: a.name }
            ],
            root
          )}
          <div class="card-meta" style="margin-bottom:0.5rem">
            <span class="badge badge-blue">${escapeHtml(a.categoryLabel)}</span>
            ${statusBadge(a.testStatus)}
            <span>最后核验：${escapeHtml(a.lastVerified || UNVERIFIED_TEXT)}</span>
          </div>
          <h1>${escapeHtml(a.name)}</h1>
          <p class="hero-lead">${escapeHtml(a.description)}</p>

          <div class="callout callout-warn">
            <strong>资料透明度说明：</strong>本档案当前状态为「${statusBadge(a.testStatus)}」。官网链接：${escapeHtml(a.officialUrl || UNVERIFIED_TEXT)}；起步价格：${escapeHtml(formatPrice(a))}。站方未填入实测与官方截图前，绝不生成虚假商业报价或虚拟测速数据。
          </div>

          <h2>核心参数一览</h2>
          <div class="spec-list">
            <div class="spec-item"><span class="spec-label">线路架构</span><span class="spec-value">${escapeHtml(a.lineType)}</span></div>
            <div class="spec-item"><span class="spec-label">支持协议</span><span class="spec-value">${escapeHtml(a.protocols.join(" / "))}</span></div>
            <div class="spec-item"><span class="spec-label">地区覆盖</span><span class="spec-value">${escapeHtml(a.regions.join("、"))}</span></div>
            <div class="spec-item"><span class="spec-label">设备限制</span><span class="spec-value">${escapeHtml(a.deviceLimit || UNVERIFIED_TEXT)}</span></div>
          </div>

          <h2>套餐数据结构表</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>计费周期</th>
                  <th>价格</th>
                  <th>标称流量</th>
                  <th>倍率说明</th>
                  <th>设备限制</th>
                  <th>核验状态</th>
                </tr>
              </thead>
              <tbody>
                ${a.plans
                  .map(
                    (p) => `
                <tr>
                  <td>${escapeHtml(p.name)}</td>
                  <td>${escapeHtml(p.billingCycle)}</td>
                  <td>${typeof p.price === "number" ? `${p.currency || "CNY"} ${p.price}` : UNVERIFIED_TEXT}</td>
                  <td>${typeof p.trafficGb === "number" ? `${p.trafficGb} GB` : UNVERIFIED_TEXT}</td>
                  <td>${escapeHtml(p.multiplierNote)}</td>
                  <td>${escapeHtml(p.deviceLimit || UNVERIFIED_TEXT)}</td>
                  <td>${p.verified ? "已核实" : UNVERIFIED_TEXT}</td>
                </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div class="grid grid-2">
            <div class="card">
              <h3>架构优势分析</h3>
              <ul>${a.advantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            </div>
            <div class="card">
              <h3>风险与注意事项</h3>
              <ul>${a.disadvantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            </div>
          </div>

          <section class="section-tight">
            <h2>适用人群与下一步</h2>
            <ul>${a.suitableFor.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            <p><strong>数据来源：</strong>${escapeHtml(a.sources.join("；"))}</p>
            <div class="tag-list">
              <a class="btn btn-primary" href="${root}review/${a.slug}/index.html">查看独立评测模板 →</a>
              <a class="btn btn-secondary" href="${root}compare/index.html">加入横向对比</a>
              ${others.map((o) => `<a class="btn btn-secondary" href="${root}airport/${o.slug}/index.html">${escapeHtml(o.categoryLabel)}</a>`).join("")}
            </div>
          </section>
        </div>
      </section>`
    });

    // Independent 17-part Review Template (/review/[slug]/index.html)
    const reviewCanonical = `/review/${a.slug}/`;
    pages.push({
      filePath: `review/${a.slug}/index.html`,
      canonicalPath: reviewCanonical,
      title: `${a.name} 独立评测框架（非虚构核验报告）| tiziyun.blog`,
      description: `${a.name} 17 项标准独立评测报告：包含一句话结论、套餐表、节点与线路、客户端、AI 与流媒体、优缺点、FAQ 与数据来源。`,
      h1: `${a.name} 独立评测报告（17 项核验标准模板）`,
      activeNav: "review",
      searchMeta: {
        category: "独立评测",
        keywords: `${a.name} 机场评测 独立评测 ${a.categoryLabel}`
      },
      breadcrumbs: [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        { label: "机场评测", relPath: "ranking/overall/index.html", canonicalPath: "/ranking/overall/" },
        { label: `${a.name} 评测`, canonicalPath: reviewCanonical }
      ],
      schemas: [
        buildArticleSchema({
          title: `${a.name} 独立评测报告`,
          description: a.description,
          canonicalPath: reviewCanonical,
          type: "BlogPosting"
        })
      ],
      bodyHtml: (root) => `
      <section class="section">
        <div class="container">
          ${renderBreadcrumbHtml(
            [
              { label: "首页", relPath: "index.html" },
              { label: "机场排行榜", relPath: "ranking/overall/index.html" },
              { label: `${a.name} 评测` }
            ],
            root
          )}
          <div class="article-layout">
            <article class="article-main">
              <div class="card-meta" style="margin-bottom:0.5rem">
                ${statusBadge(a.testStatus)}
                <span>分类：${escapeHtml(a.categoryLabel)}</span>
                <span>最后核验日期：${escapeHtml(a.lastVerified || UNVERIFIED_TEXT)}</span>
              </div>
              <h1>${escapeHtml(a.name)} 独立评测报告</h1>

              <div class="callout callout-info">
                <h2 id="verdict">1. 一句话结论</h2>
                <p style="margin-bottom:0">
                  <strong>[编辑整理资料 / 尚未实测]</strong> ${escapeHtml(a.description)} 在接入真实商家报价与多时段连续测速记录之前，本评测不对延迟数值或综合得分下定论。
                </p>
              </div>

              <h2 id="intro">2. 机场基本介绍与资料分级</h2>
              <ul>
                <li><strong>官方公开资料：</strong>官网域名（${escapeHtml(a.officialUrl || UNVERIFIED_TEXT)}）、公开套餐名与计费周期说明（${UNVERIFIED_TEXT}）。</li>
                <li><strong>编辑整理资料：</strong>线路架构归类（${escapeHtml(a.lineType)}）、协议适配特征与潜在风险提示。</li>
                <li><strong>实际测试结果：</strong>晚高峰速度、丢包率与连续在线率当前为 <strong>${UNVERIFIED_TEXT}</strong>（不把官方宣传当作实测）。</li>
              </ul>

              <h2 id="plans">3. 套餐价格表</h2>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>套餐</th>
                      <th>周期</th>
                      <th>价格</th>
                      <th>流量</th>
                      <th>倍率</th>
                      <th>状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${a.plans
                      .map(
                        (p) => `
                    <tr>
                      <td>${escapeHtml(p.name)}</td>
                      <td>${escapeHtml(p.billingCycle)}</td>
                      <td>${typeof p.price === "number" ? `${p.currency || "CNY"} ${p.price}` : UNVERIFIED_TEXT}</td>
                      <td>${typeof p.trafficGb === "number" ? `${p.trafficGb} GB` : UNVERIFIED_TEXT}</td>
                      <td>${escapeHtml(p.multiplierNote)}</td>
                      <td>${p.verified ? "已核实" : UNVERIFIED_TEXT}</td>
                    </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>

              <h2 id="nodes">4. 节点与线路资料</h2>
              <p><strong>线路说明：</strong>${escapeHtml(a.lineType)}</p>
              <p><strong>节点覆盖地区：</strong>${escapeHtml(a.regions.join("、"))}</p>
              <p><strong>支持协议：</strong>${escapeHtml(a.protocols.join("、"))}</p>

              <h2 id="clients">5. 客户端支持</h2>
              <p>标准机场架构通常采用通用订阅 URL 协议，可搭配开源与主流客户端使用（具体是否提供自定义客户端仍需核实商家官网）：</p>
              <ul>
                <li>Windows：<a href="${root}guides/windows/index.html">Clash Verge Rev / v2rayN 配置教程</a></li>
                <li>Android：<a href="${root}guides/android/index.html">Clash Meta / Nekobox 配置教程</a></li>
                <li>iOS：<a href="${root}guides/ios/index.html">Shadowrocket / Stash 配置教程</a></li>
                <li>macOS：<a href="${root}guides/macos/index.html">Clash / Surge 配置教程</a></li>
              </ul>

              <h2 id="ai-streaming">6. AI 与流媒体支持</h2>
              <p><strong>AI 服务支持：</strong>${escapeHtml((a.aiSupport || [UNVERIFIED_TEXT]).join("；"))}</p>
              <p><strong>流媒体支持：</strong>${escapeHtml((a.streamingSupport || [UNVERIFIED_TEXT]).join("；"))}</p>

              <h2 id="pros-cons">7. 优点与缺点分析</h2>
              <h3>主要优点（编辑分析）</h3>
              <ul>${a.advantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              <h3>主要缺点与风险（编辑分析）</h3>
              <ul>${a.disadvantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>

              <h2 id="audience">8. 适合人群与购前注意事项</h2>
              <ul>${a.suitableFor.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              <p><strong>购前注意事项：</strong>请优先使用月付验证本地宽带（电信/联通/移动）晚高峰实际表现，核查在线设备限制（当前：${escapeHtml(a.deviceLimit || UNVERIFIED_TEXT)}），并保留支付与工单记录。</p>

              <h2 id="faq">9. 评测相关 FAQ</h2>
              <div class="faq-list">
                <details class="faq-item" open>
                  <summary>这篇评测为什么没有列出具体测速 Mbps 截图？</summary>
                  <p>依据 tiziyun.blog 编辑政策，未在本站实际完成测试环境搭建与连续采样前，绝不填入虚构跑分或搬运他站无来源测速截图。</p>
                </details>
                <details class="faq-item">
                  <summary>如何把该档案与其他档位横向对比？</summary>
                  <p>请访问 <a href="${root}compare/index.html">机场横向对比工具</a>，一次勾选 2–4 个档案对照参数与成本。</p>
                </details>
              </div>

              <h2 id="sources">10. 数据来源与相关对比</h2>
              <ul>${a.sources.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
              <p><strong>相关比较：</strong><a href="${root}compare/index.html">进入多品牌横向对比</a> · <a href="${root}airport/${a.slug}/index.html">返回基础资料页</a></p>
            </article>

            <aside class="article-sidebar">
              <div class="card">
                <h3>评测目录</h3>
                <ul class="toc-list">
                  <li><a href="#verdict">1. 一句话结论</a></li>
                  <li><a href="#intro">2. 基本介绍与资料分级</a></li>
                  <li><a href="#plans">3. 套餐价格表</a></li>
                  <li><a href="#nodes">4. 节点与线路资料</a></li>
                  <li><a href="#clients">5. 客户端支持</a></li>
                  <li><a href="#ai-streaming">6. AI 与流媒体支持</a></li>
                  <li><a href="#pros-cons">7. 优缺点分析</a></li>
                  <li><a href="#audience">8. 适合人群与注意事项</a></li>
                  <li><a href="#faq">9. 评测 FAQ</a></li>
                  <li><a href="#sources">10. 数据来源</a></li>
                </ul>
              </div>
              <div class="card">
                <h3>其他档案评测</h3>
                <ul class="toc-list">
                  ${others.map((o) => `<li><a href="${root}review/${o.slug}/index.html">${escapeHtml(o.name)}</a></li>`).join("")}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>`
    });
  });

  return pages;
}
