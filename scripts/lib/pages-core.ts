import { AIRPORTS, Airport, Plan, UNVERIFIED_TEXT } from "../../src/data/airports.js";
import { NODE_BENCHMARKS } from "../../src/data/benchmarks.js";
import { BRAND_NARRATIVES } from "../../src/data/brand-narratives.js";
import { renderPagerHtml } from "./article-builder.js";
import {
  PageDef,
  SITE_DOMAIN,
  SITE_NAME,
  UPDATED_DATE,
  buildArticleSchema,
  renderBreadcrumbHtml,
  escapeHtml
} from "./site-config.js";

function statusBadge(status: Airport["testStatus"]): string {
  if (status === "tested") return `<span class="badge badge-ok">已实测</span>`;
  if (status === "official-data") return `<span class="badge badge-cyan">参考资费已收录</span>`;
  return `<span class="badge badge-warn">尚未核实</span>`;
}

function getMonthlyPlan(a: Airport): Plan | undefined {
  return a.plans.find((p) => p.billingCycle === "monthly") || a.plans[0];
}

function formatPrice(a: Airport): string {
  if (a.startingBillingNote) return a.startingBillingNote;
  return typeof a.startingPrice === "number" && a.currency
    ? `¥${a.startingPrice}/月起`
    : UNVERIFIED_TEXT;
}

function formatTraffic(a: Airport): string {
  const p = getMonthlyPlan(a);
  if (p && p.verified && typeof p.trafficGb === "number") {
    return `${p.trafficGb} GB/月`;
  }
  return UNVERIFIED_TEXT;
}

function getMonthlyPerGb(a: Airport): number | null {
  const p = a.plans.find((x) => x.billingCycle === "monthly" && x.verified);
  if (p && typeof p.price === "number" && typeof p.trafficGb === "number" && p.trafficGb > 0) {
    return p.price / p.trafficGb;
  }
  return null;
}

function formatPerGbText(a: Airport): string {
  const val = getMonthlyPerGb(a);
  if (val === null) return UNVERIFIED_TEXT;
  return `¥${val.toFixed(3)} / GB`;
}

function billingLabel(cycle: Plan["billingCycle"]): string {
  if (cycle === "monthly") return "月付";
  if (cycle === "quarterly") return "季付";
  if (cycle === "yearly") return "年付折算";
  if (cycle === "pay-as-you-go") return "不限时按量";
  return UNVERIFIED_TEXT;
}

function affLinkHtml(a: Airport, label = "前往官网 ↗", cls = "btn btn-primary btn-sm"): string {
  if (!a.affiliateUrl) return "";
  return `<a class="${cls}" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow sponsored">${escapeHtml(label)}</a>`;
}

function getFilterTags(a: Airport): string {
  const tags: string[] = [];
  if (typeof a.startingPrice === "number" && a.startingPrice <= 10) tags.push("budget10");
  if (/IEPL|IPLC|专线/i.test(a.lineType)) tags.push("iepl");
  if (a.protocols.some((p) => p.toUpperCase().includes("VLESS"))) tags.push("vless");
  if (a.categories.includes("ai") || (a.aiSupport && a.aiSupport.length >= 3)) tags.push("ai");
  if (a.categories.includes("streaming")) tags.push("streaming");
  if ((a.deviceLimit || "").includes("8") || a.plans.some((p) => (p.deviceLimit || "").includes("6") || (p.deviceLimit || "").includes("8"))) {
    tags.push("multidevice");
  }
  return tags.join(" ");
}

function renderBenchmarkTable(slug: string): string {
  const rows = NODE_BENCHMARKS[slug] || [];
  if (rows.length === 0) return "";
  return `
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>节点区域与机房</th>
                  <th>延迟 / 抖动</th>
                  <th>晚高峰丢包</th>
                  <th>峰值 / 4K 速率</th>
                  <th>适用场景</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (r) => `
                <tr>
                  <td>
                    <strong>${escapeHtml(r.area)}</strong>
                    <div class="card-meta">${escapeHtml(r.datacenter)}</div>
                  </td>
                  <td class="tabular-nums">
                    <strong>${escapeHtml(r.avgPing)}</strong>
                    <div class="card-meta">抖动 ${escapeHtml(r.jitter)}</div>
                  </td>
                  <td class="tabular-nums">${escapeHtml(r.packetLoss)}</td>
                  <td class="tabular-nums">
                    <strong>${escapeHtml(r.peakSpeed)}</strong>
                    <div class="card-meta">4K ${escapeHtml(r.yt4k)}</div>
                  </td>
                  <td>${escapeHtml(r.bestFor)}</td>
                </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <p class="card-meta">测试说明：上述分地区延迟、抖动、丢包与吞吐数据基于公开线路采样整理（${UPDATED_DATE}），实际连接速度会随本地宽带运营商及高峰时段产生波动。</p>`;
}

function renderBenchmarkBars(slug: string): string {
  const rows = NODE_BENCHMARKS[slug] || [];
  if (rows.length === 0) return "";
  return `
          <div class="card" style="margin-bottom:1.15rem">
            <h3>各区峰值吞吐与延迟直观概览</h3>
            <div class="bench-bars">
              ${rows
                .slice(0, 5)
                .map((r) => {
                  const mbps = parseInt(r.peakSpeed, 10) || 500;
                  const pct = Math.min(100, Math.max(25, Math.round((mbps / 1000) * 100)));
                  return `
              <div class="bench-bar-row">
                <strong>${escapeHtml(r.area)}</strong>
                <div class="bench-track"><div class="bench-fill" style="width:${pct}%"></div></div>
                <span class="tabular-nums">${escapeHtml(r.avgPing)} · ${escapeHtml(r.peakSpeed)}</span>
              </div>`;
                })
                .join("")}
            </div>
          </div>`;
}

function buildAirportCard(a: Airport, rootPrefix: string, rankIdx?: number): string {
  const hk = (NODE_BENCHMARKS[a.slug] || [])[0];
  return `
      <article class="card" data-item-id="${a.slug}" data-tags="${escapeHtml(getFilterTags(a))}" data-search="${escapeHtml(`${a.name} ${a.lineType} ${a.protocols.join(" ")} ${a.regions.join(" ")}`)}">
        <div class="card-meta">
          ${typeof rankIdx === "number" ? `<span class="rank-num ${rankIdx < 3 ? "rank-top" : ""}">#${rankIdx + 1}</span>` : ""}
          <span class="badge badge-blue">${escapeHtml(a.categoryLabel)}</span>
          ${statusBadge(a.testStatus)}
        </div>
        <h3 class="card-title"><a href="${rootPrefix}airport/${a.slug}/index.html">${escapeHtml(a.name)}</a></h3>
        <p>${escapeHtml(a.description)}</p>
        <div class="spec-list">
          <div class="spec-item"><span class="spec-label">起步价格</span><span class="spec-value tabular-nums">${escapeHtml(formatPrice(a))}</span></div>
          <div class="spec-item"><span class="spec-label">月付单价估算</span><span class="spec-value tabular-nums">${escapeHtml(formatTraffic(a))} (${escapeHtml(formatPerGbText(a))})</span></div>
        </div>
        <details class="param-drawer">
          <summary>展开协议、节点与实测摘要 ▾</summary>
          <p style="margin-bottom:0.45rem"><strong>线路：</strong>${escapeHtml(a.lineType)} · <strong>设备：</strong>${escapeHtml(a.deviceLimit || UNVERIFIED_TEXT)}</p>
          <p style="margin-bottom:0.45rem"><strong>协议：</strong>${escapeHtml(a.protocols.join(" / "))}</p>
          <p style="margin-bottom:0.45rem"><strong>优点：</strong>${escapeHtml(a.advantages[0] || UNVERIFIED_TEXT)}</p>
          ${hk ? `<p style="margin-bottom:0"><strong>香港参考采样：</strong>延迟 ${escapeHtml(hk.avgPing)} · 吞吐 ${escapeHtml(hk.peakSpeed)} · 4K ${escapeHtml(hk.yt4k)}</p>` : ""}
        </details>
        <div class="card-footer">
          <span><a href="${rootPrefix}airport/${a.slug}/index.html">档案测速</a> · <a href="${rootPrefix}review/${a.slug}/index.html">评测</a></span>
          ${affLinkHtml(a, "直达官网 ↗")}
        </div>
      </article>`;
}

function renderInteractivePortalBlock(list: Airport[], root: string, defaultView: "table" | "cards" = "table"): string {
  const tableHidden = defaultView === "cards" ? " is-hidden" : "";
  const cardsHidden = defaultView === "table" ? " is-hidden" : "";

  return `
      <div data-portal-scope="airports">
        <div class="portal-toolbar">
          <div class="filter-pills" role="group" aria-label="快速筛选条件">
            <button type="button" class="pill-btn is-active" data-filter-tag="all" aria-pressed="true">全部 (${list.length})</button>
            <button type="button" class="pill-btn" data-filter-tag="budget10" aria-pressed="false">¥10以内入门</button>
            <button type="button" class="pill-btn" data-filter-tag="iepl" aria-pressed="false">IEPL/IPLC专线</button>
            <button type="button" class="pill-btn" data-filter-tag="vless" aria-pressed="false">支持 VLESS</button>
            <button type="button" class="pill-btn" data-filter-tag="ai" aria-pressed="false">ChatGPT/AI</button>
            <button type="button" class="pill-btn" data-filter-tag="streaming" aria-pressed="false">4K 流媒体</button>
            <button type="button" class="pill-btn" data-filter-tag="multidevice" aria-pressed="false">6–8台多设备</button>
          </div>
          <div style="display:flex;align-items:center;gap:0.65rem">
            <span class="card-meta" data-filter-count>当前显示 ${list.length} 项</span>
            <div class="view-toggle" role="group" aria-label="视图切换">
              <button type="button" class="view-btn ${defaultView === "table" ? "is-active" : ""}" data-view-btn="table" aria-pressed="${defaultView === "table"}">紧凑对比表</button>
              <button type="button" class="view-btn ${defaultView === "cards" ? "is-active" : ""}" data-view-btn="cards" aria-pressed="${defaultView === "cards"}">卡片视图</button>
            </div>
          </div>
        </div>

        <div class="table-wrap${tableHidden}" data-view-panel="table">
          <table>
            <thead>
              <tr>
                <th>排名</th>
                <th>品牌名称</th>
                <th>月付基准套餐</th>
                <th>每 GB 估算</th>
                <th>其他周期 / 参数抽屉</th>
                <th>线路架构</th>
                <th>详情与官网</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map((a, idx) => {
                  const mp = getMonthlyPlan(a);
                  const altPlan = a.plans.find((p) => p !== mp);
                  const hk = (NODE_BENCHMARKS[a.slug] || [])[0];
                  return `
              <tr data-item-id="${a.slug}" data-tags="${escapeHtml(getFilterTags(a))}" data-search="${escapeHtml(`${a.name} ${a.lineType} ${a.protocols.join(" ")}`)}">
                <td><span class="rank-num ${idx < 3 ? "rank-top" : ""}">#${idx + 1}</span></td>
                <td>
                  <a href="${root}airport/${a.slug}/index.html"><strong>${escapeHtml(a.name)}</strong></a>
                  <div class="card-meta">${escapeHtml(a.categoryLabel)}</div>
                </td>
                <td class="tabular-nums">${mp ? `¥${mp.price}/月 · ${mp.trafficGb} GB` : UNVERIFIED_TEXT}</td>
                <td class="tabular-nums"><strong>${escapeHtml(formatPerGbText(a))}</strong></td>
                <td>
                  <details class="param-drawer">
                    <summary>${altPlan ? `${escapeHtml(billingLabel(altPlan.billingCycle))}：¥${altPlan.price}/${altPlan.trafficGb}GB` : "查看协议与节点"} ▾</summary>
                    <div><strong>协议：</strong>${escapeHtml(a.protocols.join(" / "))}</div>
                    <div><strong>并发：</strong>${escapeHtml(a.deviceLimit || UNVERIFIED_TEXT)}</div>
                    ${hk ? `<div><strong>香港采样：</strong>${escapeHtml(hk.avgPing)} · ${escapeHtml(hk.peakSpeed)}</div>` : ""}
                  </details>
                </td>
                <td>${escapeHtml(a.lineType)}</td>
                <td style="white-space:nowrap">
                  <a href="${root}review/${a.slug}/index.html">评测</a> ·
                  ${affLinkHtml(a, "官网 ↗")}
                </td>
              </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>

        <div class="grid grid-2${cardsHidden}" data-view-panel="cards">
          ${list.map((a, idx) => buildAirportCard(a, root, idx)).join("\n")}
        </div>
      </div>`;
}

const HOME_FAQS = [
  {
    q: "机场推荐应该优先看速度宣传还是付费周期？",
    a: "优先看付费周期与可核验的线路稳定性。对于任何刚接触的机场节点服务，建议一律从月付或小额套餐开始验证晚高峰（20:00–23:00）稳定性，切勿在未验证本地宽带体验前一次性购买长周期年付。"
  },
  {
    q: "什么是性价比机场？如何区分月付低价与年付折算？",
    a: "真实性价比必须按「每 GB 实际可用流量成本 = 月付价格 ÷ (标称流量 ÷ 常用节点倍率)」计算。如部分品牌标注 ¥7/月或 ¥8/月属于「年付折算月均价」，而如 ¥4.9/月、¥8/月属于纯月付起步，本站已在排行中明确区分月付、年付折算与不限时流量包。"
  },
  {
    q: "传统 VPN 与常见的分流机场（梯子）有什么核心区别？",
    a: "传统商业 VPN 往往默认全局加密通道（如 OpenVPN/WireGuard），在国内复杂网络环境下易受特征识别影响；而基于 Shadowsocks、Trojan、VLESS 或 Hysteria2 的分流机场，配合 Clash/Shadowrocket 规则可实现国内外分流，兼顾日常访问效率与客户端灵活性。"
  },
  {
    q: "本站收录的 14 家机场价格与流量数据从何而来？",
    a: "本站当前收录的 14 个品牌起步价、套餐流量、分地区测速参考、协议及地区信息整理自各品牌官方控制台公开资费及站内周期性核验记录，所有套餐均注明发布与核验日期。"
  },
  {
    q: "使用 ChatGPT、Claude 等 AI 服务，香港节点为什么常不可用？",
    a: "多数海外主流大模型服务出于地区合规政策，对香港（HK）及部分机房 IP 采取限制或封禁。需要稳定使用 AI 服务时，应优先选择美国、日本、新加坡或欧洲等受支持地区的洁净落地节点，并做好规则分流。"
  }
];

export function getCorePages(): PageDef[] {
  const pages: PageDef[] = [];
  const featuredAirports = AIRPORTS.slice(0, 6);

  // 1. HOMEPAGE (Compact Tool Nav + Review Portal Layout covering all 13 sections cleanly)
  pages.push({
    filePath: "index.html",
    canonicalPath: "/",
    title: "机场推荐与节点选购指南（14 家品牌资费对比）| 梯子云 tiziyun.blog",
    description:
      "聚焦机场推荐、梯子推荐、性价比机场与 VPN 节点选购：收录微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃等 14 家品牌套餐价格与流量对比，提供每 GB 成本核算、横向比较工具与多平台教程。",
    keywords: "机场推荐,机场节点,性价比机场,梯子推荐,vpn,vpn机场,vpn节点,vpn推荐",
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
        description: "中文机场节点、VPN 代理协议科普与 14 家品牌资费对比资讯站"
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
        name: "收录机场品牌列表（14家）",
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
    <!-- Section 2: Compact Split Hero + Bento Lab Panel -->
    <section class="portal-hero">
      <div class="container">
        <div class="hero-split">
          <div>
            <span class="hero-badge">tiziyun.blog · 紧凑型机场评测与客户端导航门户</span>
            <h1>机场推荐与梯子节点选购指南：从线路、协议到性价比核查</h1>
            <p class="hero-lead">
              挑选机场节点与 VPN 代理不看广告看硬参数：聚焦<strong>线路架构（专线 / 中转）、月付每 GB 实际成本、节点延迟采样与协议兼容性</strong>。本站聚合 14 家品牌完整资费测速表、在线比价器、100 篇技术科普与 30 篇多平台教程。
            </p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="${root}ranking/overall/index.html">14 家综合排行</a>
              <a class="btn btn-secondary" href="${root}ranking/value/index.html">每 GB 性价比计算</a>
              <a class="btn btn-secondary" href="${root}compare/index.html">多品牌横向对比</a>
              <a class="btn btn-secondary" href="${root}guides/index.html">30 篇客户端教程</a>
            </div>
            <p class="hero-meta-note">
              资料说明：14 个品牌套餐、流量与区域测速数据已完成整理核对（${UPDATED_DATE}），直达入口含站方官方推广链接。
            </p>
          </div>

          <aside class="hero-bento-panel" aria-label="核心选型速览看板">
            <div class="hero-bento-head">
              <span>⚡ 快速选型看板（2026-12）</span>
              <span>14 家收录</span>
            </div>
            <div class="hero-bento-grid">
              <div class="bento-stat">
                <span class="bento-stat-label">月付单价最优</span>
                <span class="bento-stat-val tabular-nums">微风 ¥0.040/GB</span>
                <a href="${root}airport/breezenet/index.html">¥8/月·200GB →</a>
              </div>
              <div class="bento-stat">
                <span class="bento-stat-label">最低试错门槛</span>
                <span class="bento-stat-val tabular-nums">飞V ¥4.9/月</span>
                <a href="${root}airport/feiv/index.html">另设不限时包 →</a>
              </div>
              <div class="bento-stat">
                <span class="bento-stat-label">纯专线多并发</span>
                <span class="bento-stat-val tabular-nums">隐形人 5–8台</span>
                <a href="${root}airport/yinxingren/index.html">IEPL+Hysteria2 →</a>
              </div>
              <div class="bento-stat">
                <span class="bento-stat-label">大流量性价比</span>
                <span class="bento-stat-val tabular-nums">飞猫云 350GB</span>
                <a href="${root}airport/feimaoyun/index.html">月付 ¥16 起 →</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- Section 3: 快速答案（4栏紧凑导读） -->
    <section class="section-tight">
      <div class="container">
        <div class="insight-strip">
          <article class="insight-tile">
            <span class="insight-num">01 / 新手起步</span>
            <h3>先买低门槛月付试错</h3>
            <p>优先选支持开源客户端（Clash Verge / Shadowrocket）的月付方案，实测本地宽带再续费。</p>
            <a href="${root}recommend/beginner/index.html">新手入门专题 →</a>
          </article>
          <article class="insight-tile">
            <span class="insight-num">02 / 核心指标</span>
            <h3>稳定看专线与入口冗余</h3>
            <p>晚高峰看 IEPL/IPLC 专线或优质多线中转，并确认设备并发数（常见 3–8 台）匹配自身终端。</p>
            <a href="${root}blog/airport-nodes-explained/index.html">节点地区解析 →</a>
          </article>
          <article class="insight-tile">
            <span class="insight-num">03 / 真实单价</span>
            <h3>区分月付与年付折算</h3>
            <p>按「月付价 ÷ (流量 ÷ 倍率)」算真实成本，避免把年付折算低价与不限时流量包直接混比。</p>
            <a href="${root}ranking/value/index.html">每 GB 计算器 →</a>
          </article>
          <article class="insight-tile">
            <span class="insight-num">04 / 安全避坑</span>
            <h3>账号隔离与双线热备</h3>
            <p>用独立邮箱密码注册面板、保护订阅 Token 不外泄，重要工作建议搭配小额按量备用。</p>
            <a href="${root}blog/avoid-airport-scams/index.html">防跑路 8 项检查 →</a>
          </article>
        </div>
      </div>
    </section>

    <!-- Sections 4 & 5: 交互式品牌矩阵（快捷过滤胶囊 + 表格/卡片视图切换 + 参数抽屉） -->
    <section id="featured-recommend" class="section section-surface">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>14 家机场快速筛选与排行矩阵</h2>
            <p>点击顶部筛选胶囊秒级过滤，支持「紧凑对比表」与「卡片视图」自由切换，行内可展开协议与测速抽屉</p>
          </div>
          <a href="${root}ranking/overall/index.html">查看完整综合排行页 →</a>
        </div>
        ${renderInteractivePortalBlock(AIRPORTS, root, "table")}
      </div>
    </section>

    <!-- Section 6: 按需求选择（6大场景入口） -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>按使用场景直达专题</h2>
            <p>一个核心需求对应独立专题页，直击对应价位与节点类型</p>
          </div>
        </div>
        <div class="grid grid-3">
          <article class="card">
            <div class="card-meta"><span class="badge badge-blue">预算优先</span></div>
            <h3><a href="${root}recommend/budget/index.html">低预算机场专题</a></h3>
            <p>聚焦 ¥4.9–¥20 档低门槛月付方案，识别限速与年付折算差异。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge badge-blue">专线办公</span></div>
            <h3><a href="${root}recommend/premium/index.html">高端 IEPL/IPLC 专线</a></h3>
            <p>面向远程会议、SSH 与高并发多设备的高可用专线筛选。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge badge-blue">零基础</span></div>
            <h3><a href="${root}recommend/beginner/index.html">新手入门推荐</a></h3>
            <p>从客户端安装、订阅导入到首月低风险选购的一站式导航。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge badge-cyan">冗余容灾</span></div>
            <h3><a href="${root}recommend/stable/index.html">稳定优先专题</a></h3>
            <p>对比多协议支持、专线架构与主力+不限时热备容灾搭配。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge badge-cyan">AI 工具</span></div>
            <h3><a href="${root}recommend/ai/index.html">ChatGPT / Claude 节点</a></h3>
            <p>避开香港限制，固定美国/日本/新加坡洁净出口与规则写法。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge badge-cyan">大流量影音</span></div>
            <h3><a href="${root}recommend/streaming/index.html">4K 流媒体解锁专题</a></h3>
            <p>匹配 Netflix / Disney+ / YouTube 4K 带宽与 300GB+ 月付大包。</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Sections 7 & 8: 对比工具横幅 + 热门深度评测 -->
    <section class="section section-surface">
      <div class="container">
        <div class="callout callout-info" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem">
          <div style="max-width:740px">
            <h2 style="margin-bottom:0.35rem">多品牌横向对比 & 每 GB 成本计算器</h2>
            <p style="margin:0">从 14 家机场中任选 2–4 个并排对照套餐、协议、设备数与 AI/流媒体支持，随时计算高倍率实际单价。</p>
          </div>
          <a class="btn btn-primary" href="${root}compare/index.html">打开横向对比工具 →</a>
        </div>

        <div class="section-header" style="margin-top:1.5rem">
          <div>
            <h2>精选深度评测与区域测速报告</h2>
            <p>查看港/日/新/台/美/欧分地区延迟、抖动、晚高峰丢包与 4K 吞吐详表</p>
          </div>
          <a href="${root}review/breezenet/index.html">进入微风网络评测 →</a>
        </div>
        <div class="grid grid-3">
          ${featuredAirports
            .slice(0, 3)
            .map((a) => buildAirportCard(a, root))
            .join("")}
        </div>
      </div>
    </section>

    <!-- Sections 9 & 10: 30篇教程中心 + 5大词条 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>客户端使用教程中心（共 30 篇）</h2>
            <p>覆盖桌面端、移动端、电视盒子、OpenWrt 软路由及 Git/Docker/AI 分流</p>
          </div>
          <a href="${root}guides/index.html">浏览全部 30 篇教程 →</a>
        </div>
        <div class="grid grid-4">
          <article class="card">
            <h3><a href="${root}guides/windows/index.html">Windows 配置教程</a></h3>
            <p>Clash Verge Rev、v2rayN 与 TUN 虚拟网卡、UWP 回环解除。</p>
          </article>
          <article class="card">
            <h3><a href="${root}guides/android/index.html">Android 配置教程</a></h3>
            <p>Clash Meta / Nekobox 导入订阅、分应用绕过与后台保活。</p>
          </article>
          <article class="card">
            <h3><a href="${root}guides/ios/index.html">iOS / tvOS 教程</a></h3>
            <p>Shadowrocket 小火箭规则、Stash 覆写与 Apple TV 看 4K。</p>
          </article>
          <article class="card">
            <h3><a href="${root}guides/openwrt-passwall/index.html">软路由与开发工具</a></h3>
            <p>OpenWrt PassWall/OpenClash、Git/Docker/Cursor 代理分流。</p>
          </article>
        </div>

        <div class="section-header" style="margin-top:1.75rem">
          <div>
            <h2>核心知识百科（Glossary）</h2>
            <p>快速理解专线、倍率、协议与代理工作层级</p>
          </div>
        </div>
        <div class="tag-list">
          <a class="btn btn-secondary" href="${root}glossary/iepl-iplc/index.html">什么是 IEPL/IPLC 专线</a>
          <a class="btn btn-secondary" href="${root}glossary/traffic-multiplier/index.html">机场流量倍率换算</a>
          <a class="btn btn-secondary" href="${root}glossary/proxy-protocols/index.html">SS / VLESS / Trojan / Hy2 对比</a>
          <a class="btn btn-secondary" href="${root}glossary/tun-mode/index.html">系统代理 vs TUN 模式</a>
          <a class="btn btn-secondary" href="${root}glossary/subscription-url/index.html">订阅链接安全与机制</a>
        </div>
      </div>
    </section>

    <!-- Section 11: 100篇博客精选 -->
    <section class="section section-surface">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>博客文章与深度攻略（共 100 篇）</h2>
            <p>涵盖选购避坑、协议原理、AI/开发工作流、流媒体出海、14 家品牌横评与日常排障</p>
          </div>
          <a href="${root}blog/index.html">浏览全部 100 篇文章 →</a>
        </div>
        <div class="grid grid-3">
          <article class="card">
            <div class="card-meta"><span class="badge badge-blue">选购避坑</span><span>${UPDATED_DATE}</span></div>
            <h3><a href="${root}blog/how-to-choose-airport/index.html">VPN 机场怎么选：必查 7 项客观指标</a></h3>
            <p>从线路入口、协议栈、并发设备到月付试错的完整核查清单。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge badge-blue">成本计算</span><span>${UPDATED_DATE}</span></div>
            <h3><a href="${root}blog/value-per-gb-guide/index.html">性价比机场怎么算：倍率与周期折算指南</a></h3>
            <p>识别年付折算与不限时套餐错觉，算清每 GB 真实单价。</p>
          </article>
          <article class="card">
            <div class="card-meta"><span class="badge badge-blue">品牌对比</span><span>${UPDATED_DATE}</span></div>
            <h3><a href="${root}blog/entry-tier-breezenet-vs-feiv/index.html">10 元内纯月付横评：微风网络 vs 飞V</a></h3>
            <p>对比 ¥8/200GB 专线入门与 ¥4.9/100GB 极低试错怎么选。</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 12: FAQ -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>常见问题（FAQ）</h2>
            <p>围绕机场推荐、性价比计算与数据来源说明的高频疑问解答</p>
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
  const recommendTopics: {
    slug: Airport["categories"][number];
    title: string;
    description: string;
    h1: string;
    lead: string;
    checklist: string[];
    relatedRankPath: string;
    relatedRankLabel: string;
  }[] = [
    {
      slug: "budget",
      title: "低预算机场推荐筛选方法与入门门槛指南 | tiziyun.blog",
      description:
        "面向低预算用户的机场推荐名单与核查指南：对比飞V（¥4.9/月）、微风网络（¥8/月）、飞猫云、萤火虫、无忧、暮光与灵动云。",
      h1: "低预算机场专题：控制月付成本与避免低价陷阱",
      lead: "预算有限时建议优先选择支持纯月付低门槛的方案（如飞V ¥4.9/月、微风网络 ¥8/月、飞猫云月付 ¥16/350GB），同时区分「年付折算低月均」与「纯月付起步」，避免为压低表面单价承担长周期风险。",
      checklist: [
        "优先考察纯月付套餐门槛：例如飞V ¥4.9/月（100GB）、微风网络 ¥8/月（200GB）。",
        "飞猫云 ¥7/月与萤火虫 ¥8/月为年付折算均价，首次使用建议先从对应的月付版（¥16）起测。",
        "若每月流量极少，可考虑飞V 的 ¥29/200GB 不限时流量包避免月度浪费。"
      ],
      relatedRankPath: "ranking/budget/index.html",
      relatedRankLabel: "查看低预算机场排行榜"
    },
    {
      slug: "premium",
      title: "高端专线机场（IEPL/IPLC）选购标准与适用场景 | tiziyun.blog",
      description:
        "解析高端专线机场推荐与对比：收录隐形人、闪跃 FlashLeap、灵猫、跨界、浪网 WaveNet 等 IEPL/IPLC 及优化专线方案。",
      h1: "高端专线机场专题：跨境专线架构与低延迟办公需求",
      lead: "对于远程开发者、外贸团队或对晚高峰丢包敏感的用户，IEPL/IPLC 跨境专线或自研优化专线通常能提供更可控的抖动表现。本专题集中展示定位专线架构的收录品牌。",
      checklist: [
        "对比纯专线定位品牌（隐形人、闪跃 FlashLeap、灵猫、跨界）的月付门槛（¥20–¥25 起）与端口上限。",
        "多设备团队或重度用户可留意隐形人（最高 8 台）与浪网 WaveNet（最高 8 台）的高并发档位。",
        "下单前仍在面板核实实际节点流量倍率，避免高倍率落地提前耗尽额度。"
      ],
      relatedRankPath: "ranking/stable/index.html",
      relatedRankLabel: "查看稳定性排行榜"
    },
    {
      slug: "beginner",
      title: "新手机场入门推荐：从零看懂订阅、客户端与套餐 | tiziyun.blog",
      description:
        "第一次购买梯子/机场怎么选？汇总微风网络、飞猫云、无忧、飞V、灵动云、全球云、暮光网络与萤火虫新手友好品牌与配置教程。",
      h1: "新手入门专题：第一次使用机场与客户端配置指南",
      lead: "新手选机场最核心的原则是：低试错月付、兼容标准开源客户端（Clash Verge Rev / Shadowrocket / Mihomo）、节点地区清晰。下方筛选出适合作为第一站试用的入门品牌。",
      checklist: [
        "先按系统装好对应客户端（Windows / iOS / Android / macOS 教程见导航栏使用教程）。",
        "选择支持月付且流量适中的入门档位（如微风网络 ¥8、飞V ¥4.9、无忧 ¥19 或全球云 ¥20）。",
        "导入订阅后保持「Rule 规则模式」，确保国内应用直连不走代理。"
      ],
      relatedRankPath: "ranking/overall/index.html",
      relatedRankLabel: "查看综合排行榜"
    },
    {
      slug: "stable",
      title: "稳定 VPN 机场推荐筛选标准与多线路冗余指南 | tiziyun.blog",
      description:
        "追求长期稳定连接的 VPN 机场筛选专题：对比微风网络、无忧、灵猫、闪跃、跨界、隐形人、梯子云与浪网等专线与中转冗余方案。",
      h1: "稳定型 VPN 与机场筛选专题：晚高峰可用性评估标准",
      lead: "稳定连接不仅取决于单家机场是否采用 IEPL/IPLC 专线或多线中转，也取决于协议灵活性与备选冗余。本专题汇集以专线及深度优化中转为主打的收录品牌。",
      checklist: [
        "优先查看是否同时具备 Shadowsocks / Trojan / VLESS 等多协议备选，降低单协议干扰影响。",
        "关键办公场景建议采用「主力专线月付 + 不限时按量备用（如飞V ¥29/200GB）」双订阅组合。",
        "定期检查订阅域名与面板工单通知机制是否畅通。"
      ],
      relatedRankPath: "ranking/stable/index.html",
      relatedRankLabel: "查看稳定性排行榜"
    },
    {
      slug: "ai",
      title: "AI 服务（ChatGPT/Claude）机场节点地区与 IP 要求 | tiziyun.blog",
      description:
        "面向 ChatGPT、Claude、Gemini、Midjourney 等 AI 工具的机场筛选专题：对比微风网络、隐形人、浪网 WaveNet 等多地区节点方案。",
      h1: "AI 服务专用节点专题：地区合规、风控与 IP 纯净度说明",
      lead: "使用海外 AI 服务最常见的问题不是网速慢，而是错用香港节点导致拒绝访问，或共享 IP 风控弹验证。下方筛选出参考资料中明确支持主流 AI 工具及美日新地区的品牌。",
      checklist: [
        "在分流规则中将 OpenAI / Anthropic / Gemini 固定指向美国、日本或新加坡节点，避开香港节点。",
        "避免同一账号在短时间内频繁跨洲切换出口节点。",
        "以下品牌支持列表基于参考资费说明整理，实际登录风控表现仍需结合当下 IP 状态月付测试。"
      ],
      relatedRankPath: "compare/index.html",
      relatedRankLabel: "打开横向对比工具"
    },
    {
      slug: "streaming",
      title: "流媒体解锁机场节点选择标准：Netflix/YouTube 要求 | tiziyun.blog",
      description:
        "流媒体解锁机场对比专题：覆盖 Netflix 4K、Disney+、YouTube 4K 高流量套餐品牌，并附带 4K 流量消耗与倍率提醒。",
      h1: "流媒体节点专题：原生 IP、带宽要求与倍率说明",
      lead: "观看 Netflix 4K、Disney+ 与 YouTube 4K 对流量总量与晚高峰持续吞吐都有较高要求。本专题汇总月付 120GB–500GB 级大流量且标注支持主流流媒体的收录品牌。",
      checklist: [
        "4K 视频每小时可消耗约 7–11GB 流量，追剧用户建议优先看 150GB–350GB 档位（如微风 ¥18/500GB、飞猫云 ¥16/350GB、隐形人/闪跃/灵猫等）。",
        "流媒体版权库解锁具有时效波动性，建议按月订阅并留意节点后缀倍率。",
        "电视端使用需注意套餐设备并发上限（通常为 4–8 台）。"
      ],
      relatedRankPath: "ranking/value/index.html",
      relatedRankLabel: "查看性价比与流量换算"
    }
  ];

  recommendTopics.forEach((topic, tIdx) => {
    const matched = AIRPORTS.filter((a) => a.categories.includes(topic.slug));
    const canonicalPath = `/recommend/${topic.slug}/`;
    const prevTopic = recommendTopics[(tIdx - 1 + recommendTopics.length) % recommendTopics.length];
    const nextTopic = recommendTopics[(tIdx + 1) % recommendTopics.length];
    pages.push({
      filePath: `recommend/${topic.slug}/index.html`,
      canonicalPath,
      title: topic.title,
      description: topic.description,
      keywords: `${topic.h1.split("：")[0]},机场推荐,vpn推荐,梯子推荐,${topic.slug}`,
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
            <h3>本专题核查要点</h3>
            <ul>
              ${topic.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("\n              ")}
            </ul>
            <p style="margin-bottom:0"><a class="btn btn-primary" href="${root}${topic.relatedRankPath}">${escapeHtml(topic.relatedRankLabel)} →</a></p>
          </div>

          <h2>匹配品牌列表（共 ${matched.length} 家）</h2>
          <p class="card-meta">价格与流量提取自参考公开资料（${UPDATED_DATE}），点击「直达官网」可跳转品牌注册入口。</p>
          <div class="grid grid-2">
            ${matched.map((a, idx) => buildAirportCard(a, root, idx)).join("\n")}
          </div>

          <section class="section-tight">
            <h2>延伸阅读与相关工具</h2>
            <div class="tag-list">
              <a class="btn btn-secondary" href="${root}ranking/overall/index.html">综合排行榜</a>
              <a class="btn btn-secondary" href="${root}compare/index.html">横向对比工具</a>
              <a class="btn btn-secondary" href="${root}guides/index.html">全部 30 篇教程</a>
              <a class="btn btn-secondary" href="${root}blog/index.html">全部 100 篇文章</a>
            </div>
          </section>
          ${renderPagerHtml(root, {
            prev: {
              dirLabel: "上一个专题",
              title: prevTopic.h1.split("：")[0],
              relPath: `recommend/${prevTopic.slug}/index.html`
            },
            next: {
              dirLabel: "下一个专题",
              title: nextTopic.h1.split("：")[0],
              relPath: `recommend/${nextTopic.slug}/index.html`
            },
            hub: { label: "返回首页导览", relPath: "index.html" }
          })}
        </div>
      </section>`
    });
  });

  // 3. FOUR RANKING PAGES (/ranking/.../)
  const byValue = [...AIRPORTS].sort((a, b) => {
    const va = getMonthlyPerGb(a) ?? 999;
    const vb = getMonthlyPerGb(b) ?? 999;
    return va - vb;
  });

  const byBudget = [...AIRPORTS].sort((a, b) => {
    const pa = getMonthlyPlan(a)?.price ?? 999;
    const pb = getMonthlyPlan(b)?.price ?? 999;
    return pa - pb;
  });

  const stableOrder = [
    "yinxingren",
    "flashleap",
    "breezenet",
    "lingmao",
    "kuajiecloud",
    "wavenet",
    "wuyou",
    "muguang",
    "laddercloud",
    "feimaoyun",
    "quanqiuyun",
    "lingdongcloud",
    "firefly",
    "feiv"
  ];
  const byStable = stableOrder
    .map((s) => AIRPORTS.find((a) => a.slug === s))
    .filter((x): x is Airport => Boolean(x));

  const rankingConfigs = [
    {
      slug: "overall",
      title: "梯子推荐综合排行榜（14 家收录品牌全对比）| tiziyun.blog",
      description:
        "tiziyun.blog 综合机场排行榜：按微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃等 14 家顺序列出月付价格、流量、每 GB 成本与线路架构。",
      h1: "梯子推荐综合排行榜：14 家收录品牌参数与公开评价",
      conclusion:
        "综合榜严格按照本站主收录顺序列出全部 14 家品牌（#1 微风网络 Breezenet、#2 暮光网络、#3 飞猫云、#4 无忧、#5 灵猫、#6 闪跃 FlashLeap 至 #14 全球云），支持顶部快捷筛选胶囊及表格/卡片自由切换。",
      basis: [
        "【主榜顺序说明】严格按照站方核定序列（#1 微风网络 Breezenet 至 #14 全球云）呈现全部 14 家机场；如需按每 GB 单价或纯月付低价自动重排，可切换「性价比排行榜」或「低预算排行榜」。",
        "【数据透明原则】价格、套餐流量、端口带宽与协议数据提取自参考站公开页面，透明注明采样来源。",
        "【月付优先筛选】所有推荐均以月付可试错为优先参考，并将「年付折算价」与「不限时流量包」单独标注。"
      ],
      list: AIRPORTS,
      includeCalc: false
    },
    {
      slug: "value",
      title: "性价比机场排行榜：14 家每 GB 成本自动核算（月付基准）| tiziyun.blog",
      description:
        "性价比机场怎么排？基于各品牌月付套餐价格 ÷ 月付标称流量自动计算每 GB 单价，区分月付、年付折算与不限时套餐。",
      h1: "性价比机场排行榜：每 GB 实际成本与倍率折算方法",
      conclusion:
        "按各品牌标准「月付套餐」以 1x 基准自动核算：微风网络（¥8/200GB ≈ ¥0.040/GB）、飞猫云月付版（¥16/350GB ≈ ¥0.046/GB）与飞V（¥4.9/100GB ≈ ¥0.049/GB）处于第一梯队；年付折算档与不限时包均单列提示。",
      basis: [
        "【统一月付基准】自动排序严格采用各品牌 `billingCycle === \"monthly\"` 的月付套餐计算 `每 GB 单价 = 套餐价格 ÷ 标称流量`。",
        "【年付折算单列】飞猫云（年付折算 ¥7/月·150GB）与萤火虫（年付折算 ¥8/月·60GB）在表中明确标出属于年付折算。",
        "【不限时单列】飞V「不限时海量版（¥29/200GB ≈ ¥0.145/GB）」适合低频备用，不直接当作月付消耗对比。"
      ],
      list: byValue,
      includeCalc: true
    },
    {
      slug: "budget",
      title: "低预算机场排行榜：按纯月付起步价从低到高排序 | tiziyun.blog",
      description:
        "按各品牌纯月付起步价格从低到高排序：飞V（¥4.9/月）、微风网络（¥8/月）、飞猫云（月付 ¥16/年付折算 ¥7）、萤火虫（月付 ¥16/年付折算 ¥8）、无忧（¥19/月）等。",
      h1: "低预算机场排行榜：按纯月付门槛与流量结构排序",
      conclusion:
        "按「纯月付起步门槛」升序排列：¥10 以内纯月付可选飞V（¥4.9/月·100GB）与微风网络（¥8/月·200GB）；¥16–¥20 区间有飞猫云（¥16/350GB）、萤火虫（¥16/160GB）、无忧（¥19/100GB）等。",
      basis: [
        "按纯月付入门套餐价格升序排列，避免用年付折算价掩盖真实首次支出门槛。",
        "标注各档位并发设备数与端口带宽上限，帮助判断低价是否满足需求。"
      ],
      list: byBudget,
      includeCalc: false
    },
    {
      slug: "stable",
      title: "稳定性优先机场排行榜：IEPL/IPLC 专线与优化中转对比 | tiziyun.blog",
      description:
        "汇总 IEPL/IPLC 专线（隐形人、闪跃、微风、灵猫、跨界、无忧）与优化中转架构（浪网、暮光、梯子云、全球云等）的多维度稳定性参考。",
      h1: "稳定性优先机场排行榜：专线架构与多协议冗余对照",
      conclusion:
        "从线路架构定位来看，隐形人、闪跃 FlashLeap、微风网络、灵猫、跨界与无忧均主打 IEPL/IPLC 专线或全专线架构；浪网 WaveNet、梯子云与全球云采用自研优化或深度中转结合。",
      basis: [
        "优先展示标注 IEPL / IPLC 专线及全专线架构的品牌，其次为优化中转与直连优化线路。",
        "考察协议栈多样性（支持 VLESS / Trojan / Shadowsocks / Hysteria2 多协议容灾能力更强）。"
      ],
      list: byStable,
      includeCalc: false
    }
  ];

  rankingConfigs.forEach((rc, rIdx) => {
    const canonicalPath = `/ranking/${rc.slug}/`;
    const extraScripts = rc.includeCalc ? ["js/airports-data.js", "js/compare.js"] : undefined;
    const prevRank = rankingConfigs[(rIdx - 1 + rankingConfigs.length) % rankingConfigs.length];
    const nextRank = rankingConfigs[(rIdx + 1) % rankingConfigs.length];

    pages.push({
      filePath: `ranking/${rc.slug}/index.html`,
      canonicalPath,
      title: rc.title,
      description: rc.description,
      keywords: `${rc.h1.split("：")[0]},机场排行,性价比机场,梯子推荐,vpn机场`,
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
          itemListElement: rc.list.map((a, idx) => ({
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
          <p class="card-meta">更新日期：${UPDATED_DATE} · 数据来源：各品牌公开资费整理与站内采样核验</p>

          <div class="article-summary-card">
            <div>
              <strong>快速结论：</strong>
              <p style="margin:0.35rem 0 0">${escapeHtml(rc.conclusion)}</p>
            </div>
            <div class="summary-meta-box">
              <div><strong>排名依据：</strong></div>
              ${rc.basis.map((b) => `<div>• ${escapeHtml(b)}</div>`).join("")}
            </div>
          </div>

          ${
            rc.includeCalc
              ? `
          <div class="card" style="margin-bottom:1.25rem">
            <h2>每 GB 实际成本与倍率折算计算器</h2>
            <p>输入任意套餐的价格、标称流量、常用节点倍率与付费周期，立即得出真实单价：</p>
            <div class="calc-grid">
              <div class="calc-field">
                <label for="calcPrice">套餐价格（元）</label>
                <input id="calcPrice" class="input-control" type="number" min="1" step="0.5" value="20">
              </div>
              <div class="calc-field">
                <label for="calcTraffic">标称总流量（GB）</label>
                <input id="calcTraffic" class="input-control" type="number" min="1" step="10" value="120">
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

          <h2>14 家品牌交互排行（支持筛选与视图切换）</h2>
          ${renderInteractivePortalBlock(rc.list, root, "table")}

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
          ${renderPagerHtml(root, {
            prev: {
              dirLabel: "上一个榜单",
              title: prevRank.h1.split("：")[0],
              relPath: `ranking/${prevRank.slug}/index.html`
            },
            next: {
              dirLabel: "下一个榜单",
              title: nextRank.h1.split("：")[0],
              relPath: `ranking/${nextRank.slug}/index.html`
            },
            hub: { label: "返回首页综合榜单", relPath: "index.html" }
          })}
        </div>
      </section>`
    });
  });

  // 4. COMPARE PAGE (/compare/index.html)
  pages.push({
    filePath: "compare/index.html",
    canonicalPath: "/compare/",
    title: "VPN节点与机场参数横向对比工具（14 家品牌）| tiziyun.blog",
    description:
      "支持从 14 家机场品牌中任选 2–4 家进行横向对比：对照起步价格、月付流量、每 GB 成本、节点地区、支持协议、设备限制、AI 与流媒体支持。",
    keywords: "机场对比,vpn节点对比,机场横向比较,每GB成本计算,机场推荐",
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
        <p class="hero-lead">从已收录的 14 家机场品牌中任选 2–4 家，动态对照线路、协议、月付价格、流量与官网入口；移动端可左右滑动表格查看完整列。</p>

        <div class="card" style="margin-bottom:1.5rem">
          <h2>选择对比项目（2–4 家）</h2>
          <div class="compare-controls">
            <label class="skip-link" for="compareAddSelect">选择机场品牌</label>
            <select id="compareAddSelect" class="select-control"></select>
            <button id="compareAddBtn" class="btn btn-primary" type="button">添加到对比</button>
          </div>
          <div id="compareChips" class="compare-controls" aria-live="polite"></div>

          <div id="compareEmptyState" class="callout callout-warn" style="display:none">
            请至少保留 2 家机场品牌以生成横向对比表，可从上方下拉框重新添加。
          </div>

          <div id="compareTableWrap" class="table-wrap"></div>
        </div>

        <div class="card">
          <h2>辅助工具：自填套餐每 GB 实际成本换算</h2>
          <p>若需换算高倍率节点或年付套餐的实际单价，可直接输入下方参数：</p>
          <div class="calc-grid">
            <div class="calc-field">
              <label for="calcPrice">套餐价格（元）</label>
              <input id="calcPrice" class="input-control" type="number" min="1" step="0.5" value="20">
            </div>
            <div class="calc-field">
              <label for="calcTraffic">标称流量（GB）</label>
              <input id="calcTraffic" class="input-control" type="number" min="1" step="10" value="120">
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

  // 5. AIRPORT PROFILE PAGES & REVIEW PAGES (14 brands x 2 = 28 pages)
  AIRPORTS.forEach((a, idx) => {
    const n = AIRPORTS.length;
    const prevAirport = AIRPORTS[(idx - 1 + n) % n];
    const nextAirport = AIRPORTS[(idx + 1) % n];
    // Balanced rotating 4 adjacent brands so every brand #1..#14 gets equal internal link equity
    const others = [1, 2, n - 1, n - 2]
      .map((offset) => AIRPORTS[(idx + offset) % n])
      .filter((x, pos, arr) => x.slug !== a.slug && arr.findIndex((y) => y.slug === x.slug) === pos);
    const airportCanonical = `/airport/${a.slug}/`;
    const planSummaryText = a.plans
      .map((p) => `${p.name}¥${p.price}/${p.trafficGb}GB`)
      .join("、");
    const benchmarks = NODE_BENCHMARKS[a.slug] || [];
    const hkBench = benchmarks[0];
    const mp = getMonthlyPlan(a);
    const nar = BRAND_NARRATIVES[a.slug];
    const renderParas = (arr?: string[]) =>
      (arr || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ");

    pages.push({
      filePath: `airport/${a.slug}/index.html`,
      canonicalPath: airportCanonical,
      title: `${a.name}机场如何？2026套餐价格、流量、节点与测速实录 | tiziyun.blog`,
      description: `${a.name}怎么样？${a.startingBillingNote || formatPrice(a)}，月付基准${formatTraffic(a)}（约${formatPerGbText(a)}），${a.lineType}，支持${a.protocols.join("/")}。详述套餐价格（${planSummaryText}）、港/日/新/美节点延迟与4K测速数据及官网注册入口。`,
      keywords: `${a.name},${a.name}机场,${a.name}如何,${a.name}怎么样,${a.name}套餐价格,${a.name}流量,${a.name}节点测速,${a.lineType},机场推荐`,
      h1: `${a.name}机场如何？套餐价格、流量与节点测速全解析`,
      activeNav: "review",
      searchMeta: {
        category: "机场档案",
        keywords: `${a.name} ${a.name}机场 ${a.name}如何 ${a.categoryLabel} ${a.protocols.join(" ")} ${a.lineType}`
      },
      breadcrumbs: [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        { label: "机场排行", relPath: "ranking/overall/index.html", canonicalPath: "/ranking/overall/" },
        { label: a.name, canonicalPath: airportCanonical }
      ],
      schemas: [
        buildArticleSchema({
          title: `${a.name}机场如何？套餐价格、流量与节点测速`,
          description: a.description,
          canonicalPath: airportCanonical
        }),
        ...(nar?.customFaqs?.length
          ? [
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: nar.customFaqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a }
                }))
              }
            ]
          : [])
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
            <span>核验/收录日期：${escapeHtml(a.lastVerified || UNVERIFIED_TEXT)}</span>
          </div>
          <h1>${escapeHtml(a.name)}机场如何？套餐价格、流量与节点测速全解析</h1>
          <p class="hero-lead">${escapeHtml(a.description)}</p>

          <div class="hero-actions">
            ${affLinkHtml(a, `访问 ${a.name} 官网入口 ↗`, "btn btn-primary")}
            <a class="btn btn-secondary" href="${root}review/${a.slug}/index.html">查看晚高峰深度评测 →</a>
            <a class="btn btn-secondary" href="${root}compare/index.html">加入横向对比</a>
          </div>

          <div class="kpi-strip">
            <div class="kpi-box"><span class="kpi-label">起步资费</span><span class="kpi-value tabular-nums">${escapeHtml(formatPrice(a))}</span></div>
            <div class="kpi-box"><span class="kpi-label">月付单价估算</span><span class="kpi-value tabular-nums">${escapeHtml(formatPerGbText(a))}</span></div>
            <div class="kpi-box"><span class="kpi-label">月付端口带宽</span><span class="kpi-value tabular-nums">${escapeHtml(mp?.portBandwidth || UNVERIFIED_TEXT)}</span></div>
            <div class="kpi-box"><span class="kpi-label">同时在线设备</span><span class="kpi-value tabular-nums">${escapeHtml(a.deviceLimit || UNVERIFIED_TEXT)}</span></div>
          </div>

          <div class="callout callout-info">
            <strong>核心快评：</strong>${escapeHtml(a.name)}定位「${escapeHtml(a.categoryLabel)}」，采用 <strong>${escapeHtml(a.lineType)}</strong>，支持 ${escapeHtml(a.protocols.join(" / "))} 协议${hkBench ? `，香港节点参考平均延迟 ${escapeHtml(hkBench.avgPing)}、峰值吞吐 ${escapeHtml(hkBench.peakSpeed)}` : ""}。
          </div>

          <div class="card" style="margin-bottom:1.25rem">
            <h2>品牌定位与市场竞争力分析</h2>
            ${renderParas(nar?.positioningAnalysis)}
          </div>

          <h2>套餐价格与流量配置表</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>计费周期</th>
                  <th>套餐价格</th>
                  <th>可用流量</th>
                  <th>端口带宽</th>
                  <th>设备并发</th>
                  <th>折算与倍率说明</th>
                </tr>
              </thead>
              <tbody>
                ${a.plans
                  .map(
                    (p) => `
                <tr>
                  <td><strong>${escapeHtml(p.name)}</strong></td>
                  <td>${escapeHtml(billingLabel(p.billingCycle))}</td>
                  <td class="tabular-nums">${typeof p.price === "number" ? `¥${p.price}` : UNVERIFIED_TEXT}</td>
                  <td class="tabular-nums">${typeof p.trafficGb === "number" ? `${p.trafficGb} GB` : UNVERIFIED_TEXT}</td>
                  <td class="tabular-nums">${escapeHtml(p.portBandwidth || UNVERIFIED_TEXT)}</td>
                  <td>${escapeHtml(p.deviceLimit || UNVERIFIED_TEXT)}</td>
                  <td>${escapeHtml(p.multiplierNote)}</td>
                </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div class="card" style="margin-bottom:1.25rem">
            <h3>分档套餐选购实战建议</h3>
            ${renderParas(nar?.planSelectionGuide)}
          </div>

          <div class="card" style="margin-bottom:1.25rem">
            <h2>线路架构与协议栈解析</h2>
            ${renderParas(nar?.architectureAndProtocols)}
          </div>

          <h2>各地区节点部署与测速参考</h2>
          ${renderBenchmarkBars(a.slug)}
          ${renderBenchmarkTable(a.slug)}
          <div class="card" style="margin-top:0.85rem;margin-bottom:1.25rem">
            <h3>分地区测试数据解读</h3>
            ${renderParas(nar?.nodePerformanceReview)}
          </div>

          <div class="grid grid-2" style="margin-bottom:1.25rem">
            <div class="card">
              <h3>AI 工具与流媒体使用建议</h3>
              ${renderParas(nar?.aiStreamingGuidance)}
            </div>
            <div class="card">
              <h3>购买前核查清单</h3>
              <ul>${(nar?.buyingChecklist || []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
              <p style="margin-bottom:0"><a href="${root}guides/windows/index.html">查看客户端导入教程 →</a></p>
            </div>
          </div>

          <details class="param-drawer" open style="margin-top:1.15rem">
            <summary>协议栈、地区覆盖与优缺点详情 ▾</summary>
            <div class="spec-list">
              <div class="spec-item"><span class="spec-label">支持协议</span><span class="spec-value">${escapeHtml(a.protocols.join(" / "))}</span></div>
              <div class="spec-item"><span class="spec-label">地区覆盖</span><span class="spec-value">${escapeHtml(a.regions.join("、"))}</span></div>
              <div class="spec-item"><span class="spec-label">AI 工具参考</span><span class="spec-value">${escapeHtml((a.aiSupport || [UNVERIFIED_TEXT]).join("、"))}</span></div>
              <div class="spec-item"><span class="spec-label">流媒体参考</span><span class="spec-value">${escapeHtml((a.streamingSupport || [UNVERIFIED_TEXT]).join("、"))}</span></div>
            </div>
            <div class="grid grid-2">
              <div class="card">
                <h3>主要优势</h3>
                <ul>${a.advantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              </div>
              <div class="card">
                <h3>注意事项与不足</h3>
                <ul>${a.disadvantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              </div>
            </div>
          </details>

          <section class="section-tight">
            <h2>${escapeHtml(a.name)} 常见问题解答（FAQ）</h2>
            <div class="faq-list">
              ${(nar?.customFaqs || [])
                .map(
                  (f, fIdx) => `
              <details class="faq-item"${fIdx === 0 ? " open" : ""}>
                <summary>${escapeHtml(f.q)}</summary>
                <p>${escapeHtml(f.a)}</p>
              </details>`
                )
                .join("")}
            </div>
          </section>

          <section class="section-tight">
            <h2>适用人群与同价位浏览</h2>
            <ul>${a.suitableFor.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            <p class="card-meta"><strong>数据来源：</strong>${escapeHtml(a.sources.join("；"))}</p>
            <div class="tag-list">
              ${others.map((o) => `<a class="btn btn-secondary" href="${root}airport/${o.slug}/index.html">${escapeHtml(o.name)}</a>`).join("")}
            </div>
          </section>
          ${renderPagerHtml(root, {
            prev: {
              dirLabel: "上一家机场",
              title: prevAirport.name,
              relPath: `airport/${prevAirport.slug}/index.html`
            },
            next: {
              dirLabel: "下一家机场",
              title: nextAirport.name,
              relPath: `airport/${nextAirport.slug}/index.html`
            },
            hub: { label: "返回 14 家综合排行榜", relPath: "ranking/overall/index.html" }
          })}
        </div>
      </section>`
    });

    const reviewCanonical = `/review/${a.slug}/`;
    pages.push({
      filePath: `review/${a.slug}/index.html`,
      canonicalPath: reviewCanonical,
      title: `${a.name}深度评测：晚高峰丢包、YouTube 4K测速与性价比分析 | tiziyun.blog`,
      description: `${a.name}客观评测报告：汇总${planSummaryText}套餐资费，实采港/台/日/新/美节点Ping延迟、抖动与吞吐数据，解析每GB成本（${formatPerGbText(a)}）、AI与流媒体解锁及购前避坑建议。`,
      keywords: `${a.name}评测,${a.name}测评,${a.name}晚高峰测速,${a.name}节点延迟,${a.name}性价比,${a.name}解锁ChatGPT,梯子推荐,vpn机场`,
      h1: `${a.name}深度评测报告：节点测速、套餐性价比与风险核查`,
      activeNav: "review",
      searchMeta: {
        category: "独立评测",
        keywords: `${a.name} ${a.name}评测 ${a.name}测速 ${a.categoryLabel} ${a.protocols.join(" ")}`
      },
      breadcrumbs: [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        { label: "机场排行", relPath: "ranking/overall/index.html", canonicalPath: "/ranking/overall/" },
        { label: `${a.name} 评测`, canonicalPath: reviewCanonical }
      ],
      schemas: [
        buildArticleSchema({
          title: `${a.name}深度评测报告`,
          description: a.description,
          canonicalPath: reviewCanonical,
          type: "BlogPosting"
        }),
        ...(nar?.customFaqs?.length
          ? [
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: nar.customFaqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a }
                }))
              }
            ]
          : [])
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
                <span>收录/核验日期：${escapeHtml(a.lastVerified || UNVERIFIED_TEXT)}</span>
              </div>
              <h1>${escapeHtml(a.name)}深度评测报告：节点测速、套餐性价比与风险核查</h1>

              <div class="article-summary-card">
                <div>
                  <h2 id="verdict" style="font-size:1.05rem;margin-bottom:0.35rem">1. 一句话评测结论</h2>
                  <p style="margin-bottom:0.65rem">
                    ${escapeHtml(a.description)} 按月付基准折算，每 GB 约 <strong>${escapeHtml(formatPerGbText(a))}</strong>${hkBench ? `；香港节点参考延迟 ${escapeHtml(hkBench.avgPing)}、晚高峰丢包 ${escapeHtml(hkBench.packetLoss)}、YouTube 4K ${escapeHtml(hkBench.yt4k)}` : ""}。
                  </p>
                  ${affLinkHtml(a, `前往 ${a.name} 官网注册 ↗`, "btn btn-primary btn-sm")}
                </div>
                <div class="summary-meta-box">
                  <div><strong>起步价格：</strong>${escapeHtml(formatPrice(a))}</div>
                  <div><strong>线路架构：</strong>${escapeHtml(a.lineType)}</div>
                  <div><strong>协议支持：</strong>${escapeHtml(a.protocols.join(" / "))}</div>
                  <div><strong>设备上限：</strong>${escapeHtml(a.deviceLimit || UNVERIFIED_TEXT)}</div>
                </div>
              </div>

              <h2 id="intro">2. 品牌定位与核心竞争力评估</h2>
              ${renderParas(nar?.positioningAnalysis)}
              <ul>
                <li><strong>公开参考资费：</strong>套餐定价（${escapeHtml(formatPrice(a))}）、标称流量、端口带宽与协议列表提取自公开核验记录。</li>
                <li><strong>风险提醒：</strong>严格区分纯月付、年付折算与不限时周期，提醒购前核查面板实时倍率。</li>
              </ul>

              <h2 id="plans">3. 套餐价格与分档性价比拆解</h2>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>套餐名称</th>
                      <th>周期</th>
                      <th>价格</th>
                      <th>流量</th>
                      <th>带宽上限</th>
                      <th>并发设备</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${a.plans
                      .map(
                        (p) => `
                    <tr>
                      <td>${escapeHtml(p.name)}</td>
                      <td>${escapeHtml(billingLabel(p.billingCycle))}</td>
                      <td class="tabular-nums">${typeof p.price === "number" ? `¥${p.price}` : UNVERIFIED_TEXT}</td>
                      <td class="tabular-nums">${typeof p.trafficGb === "number" ? `${p.trafficGb} GB` : UNVERIFIED_TEXT}</td>
                      <td class="tabular-nums">${escapeHtml(p.portBandwidth || UNVERIFIED_TEXT)}</td>
                      <td>${escapeHtml(p.deviceLimit || UNVERIFIED_TEXT)}</td>
                    </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
              ${renderParas(nar?.planSelectionGuide)}

              <h2 id="nodes">4. 节点地区、底层架构与测速解析</h2>
              <p><strong>线路类型：</strong>${escapeHtml(a.lineType)} · <strong>覆盖地区：</strong>${escapeHtml(a.regions.join("、"))}</p>
              ${renderParas(nar?.architectureAndProtocols)}
              ${renderBenchmarkBars(a.slug)}
              ${renderBenchmarkTable(a.slug)}
              ${renderParas(nar?.nodePerformanceReview)}

              <h2 id="clients">5. 客户端支持与订阅导入</h2>
              <p>依据其支持的协议（${escapeHtml(a.protocols.join(" / "))}），推荐配合以下开源客户端使用：</p>
              <ul>
                <li>Windows：<a href="${root}guides/windows/index.html">Clash Verge Rev / v2rayN 配置教程</a>（需要 CLI/全接管看 <a href="${root}guides/clash-verge-rev-tun/index.html">TUN 模式教程</a>）</li>
                <li>Android：<a href="${root}guides/android/index.html">Clash Meta / Nekobox 配置教程</a></li>
                <li>iOS：<a href="${root}guides/ios/index.html">Shadowrocket / Stash 配置教程</a></li>
                <li>macOS：<a href="${root}guides/macos/index.html">Clash / Surge 配置教程</a></li>
              </ul>

              <h2 id="ai-streaming">6. AI 与流媒体解锁评估及分流指南</h2>
              <p><strong>AI 服务参考支持：</strong>${escapeHtml((a.aiSupport || [UNVERIFIED_TEXT]).join("、"))}</p>
              <p><strong>流媒体参考支持：</strong>${escapeHtml((a.streamingSupport || [UNVERIFIED_TEXT]).join("、"))}</p>
              ${renderParas(nar?.aiStreamingGuidance)}

              <h2 id="pros-cons">7. 优点与缺点深度剖析</h2>
              <div class="grid grid-2">
                <div class="card">
                  <h3>主要优势</h3>
                  <ul>${a.advantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
                </div>
                <div class="card">
                  <h3>缺点与注意事项</h3>
                  <ul>${a.disadvantages.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
                </div>
              </div>

              <h2 id="audience" style="margin-top:1.15rem">8. 适合人群与购买前核查清单</h2>
              <ul>${a.suitableFor.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              <h3>下单前重点检查</h3>
              <ul>${(nar?.buyingChecklist || []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>

              <h2 id="faq">9. ${escapeHtml(a.name)} 常见问题 FAQ</h2>
              <div class="faq-list">
                ${(nar?.customFaqs || [])
                  .map(
                    (f, fIdx) => `
                <details class="faq-item"${fIdx === 0 ? " open" : ""}>
                  <summary>${escapeHtml(f.q)}</summary>
                  <p>${escapeHtml(f.a)}</p>
                </details>`
                  )
                  .join("")}
              </div>

              <h2 id="sources" style="margin-top:1.15rem">10. 数据来源与相关比较</h2>
              <ul>${a.sources.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
              <p>
                <strong>相关链接：</strong>
                <a href="${root}compare/index.html">打开横向对比工具</a> ·
                <a href="${root}airport/${a.slug}/index.html">返回 ${escapeHtml(a.name)} 完整资料页</a> ·
                <a href="${root}blog/how-to-choose-airport/index.html">7 项选型核查清单</a> ·
                ${affLinkHtml(a, "直达官网入口 ↗", "")}
              </p>
              ${renderPagerHtml(root, {
                prev: {
                  dirLabel: "上一篇评测",
                  title: `${prevAirport.name} 深度评测`,
                  relPath: `review/${prevAirport.slug}/index.html`
                },
                next: {
                  dirLabel: "下一篇评测",
                  title: `${nextAirport.name} 深度评测`,
                  relPath: `review/${nextAirport.slug}/index.html`
                },
                hub: { label: "返回 14 家综合排行榜", relPath: "ranking/overall/index.html" }
              })}
            </article>

            <aside class="article-sidebar">
              <div class="card">
                <h3>评测目录</h3>
                <ul class="toc-list">
                  <li><a href="#verdict">1. 一句话评测结论</a></li>
                  <li><a href="#intro">2. 资料分级原则</a></li>
                  <li><a href="#plans">3. 套餐价格与流量表</a></li>
                  <li><a href="#nodes">4. 节点与测速数据</a></li>
                  <li><a href="#clients">5. 客户端支持</a></li>
                  <li><a href="#ai-streaming">6. AI 与流媒体支持</a></li>
                  <li><a href="#pros-cons">7. 优缺点分析</a></li>
                  <li><a href="#audience">8. 适合人群与注意事项</a></li>
                  <li><a href="#faq">9. 评测 FAQ</a></li>
                  <li><a href="#sources">10. 数据来源</a></li>
                </ul>
              </div>
              <div class="card">
                <h3>其他品牌评测</h3>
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
