import { ArticleConfig, buildArticlePage } from "./article-builder.js";
import { PageDef } from "./site-config.js";

export interface BlogMeta {
  slug: string;
  title: string;
  summary: string;
  category: string;
}

interface BlogItem {
  meta: BlogMeta;
  cfg: ArticleConfig;
}

function makeBlog(opts: {
  slug: string;
  category: string;
  h1: string;
  title: string;
  description: string;
  summary: string;
  keywords: string;
  directAnswer: string;
  sections: { id: string; heading: string; html: string }[];
  relatedLinks: { label: string; relPath: string }[];
}): BlogItem {
  return {
    meta: {
      slug: opts.slug,
      title: opts.h1,
      summary: opts.summary,
      category: opts.category
    },
    cfg: {
      filePath: `blog/${opts.slug}/index.html`,
      canonicalPath: `/blog/${opts.slug}/`,
      title: `${opts.title} | tiziyun.blog`,
      description: opts.description,
      h1: opts.h1,
      sectionLabel: "博客文章",
      sectionHubPath: "blog/index.html",
      sectionNav: "blog",
      searchCategory: opts.category,
      searchKeywords: opts.keywords,
      directAnswer: opts.directAnswer,
      toc: opts.sections.map((s) => ({ id: s.id, label: s.heading })),
      relatedLinks: opts.relatedLinks,
      contentHtml: () =>
        opts.sections
          .map((s) => `<h2 id="${s.id}">${s.heading}</h2>\n${s.html}`)
          .join("\n")
    }
  };
}

const PART1_ITEMS: BlogItem[] = [
  // === Category 1: 核心选购与避坑指南 (10篇) ===
  makeBlog({
    slug: "monthly-vs-yearly-airport",
    category: "选购与避坑",
    h1: "机场买月付还是年付？资金风险与折扣临界点精算",
    title: "机场买月付还是年付：资金风险与折扣临界点分析",
    description: "深度分析机场月付试错与年付折算的收益风险比，帮你决定何时坚持月付、何时才适合考虑长期周期。",
    summary: "拆解年付折算诱惑背后的运维变动风险，给出更理性的周期决策准则。",
    keywords: "机场月付 机场年付 年付折算 买梯子风险",
    directAnswer: "首次接触任何机场品牌一律先选月付；只有当你已连续稳定使用 2–3 个月以上、熟悉其晚高峰表现与工单效率，且年付折扣使单月折算足够划算并能承受沉没成本时，再考虑季付或年付。",
    sections: [
      {
        id: "cost-vs-risk",
        heading: "1. 省下的折扣 vs 承担的时间风险",
        html: "<p>部分服务商通过年付将月均单价压低到 ¥7–¥8 档位（如飞猫云、萤火虫的年付折算方案），相比纯月付看似省了一半，但实际上把未来 12 个月的线路波动、政策变化与运维连续性风险提前集中到了第一天。</p>"
      },
      {
        id: "three-step",
        heading: "2. 稳妥的三步升级策略",
        html: "<ol><li>第 1 个月：选择最低可用月付档（如 ¥4.9–¥20）测试电信/联通/移动晚高峰表现。</li><li>第 2–3 个月：观察节假日或网络敏感时期的节点恢复速度。</li><li>第 4 个月起：确认稳定且性价比符合预期，再评估季付或主备搭配。</li></ol>"
      }
    ],
    relatedLinks: [
      { label: "排行：低预算纯月付排行", relPath: "ranking/budget/index.html" },
      { label: "指南：性价比每 GB 计算", relPath: "blog/value-per-gb-guide/index.html" }
    ]
  }),
  makeBlog({
    slug: "pay-as-you-go-vs-monthly",
    category: "选购与避坑",
    h1: "不限时按量流量包适合谁？与包月套餐长期成本对比",
    title: "不限时按量流量包适合谁：与包月套餐成本对比",
    description: "对比不限时流量包（如飞V ¥29/200GB）与常规包月清零套餐的单位成本、资金占用及适用场景。",
    summary: "算清低频用户的流量浪费账，判断按量包什么时候比月付更省钱。",
    keywords: "不限时机场 按量付费 流量不清零 备用梯子",
    directAnswer: "如果你的月均海外流量低于 15–20GB（仅收发邮件、查资料、偶尔登录 AI），购买常规 100GB 月付套餐会有超过 80% 流量月底清零浪费；此时不限时按量包往往更省钱，也是理想的备用订阅。",
    sections: [
      {
        id: "who-needs-payg",
        heading: "1. 三类最适合按量不限时套餐的人群",
        html: "<ul><li><strong>极低频使用者：</strong>每月总消耗 5–15GB，一包 200GB 能用半年以上。</li><li><strong>出差应急备用：</strong>已有主力专线月付，需要第二条永不月清零的热备线路。</li><li><strong>多终端轻度测试：</strong>临时调试接口或验证海外服务连通性。</li></ul>"
      },
      {
        id: "payg-caveat",
        heading: "2. 购买按量包的两条边界提醒",
        html: "<p>第一，「不限时」不等于无期限保障，单次充值金额仍建议控制在 30–50 元以内；第二，在对比性价比时，不要把一次性 200GB 不限时直接和单月 100GB 套餐做简单除法混淆。</p>"
      }
    ],
    relatedLinks: [
      { label: "分析：飞V 不限时包深度解析", relPath: "blog/backup-payg-feiv-analysis/index.html" },
      { label: "教程：Clash 热备故障切换", relPath: "guides/backup-failover-config/index.html" }
    ]
  }),
  makeBlog({
    slug: "dedicated-line-vs-transit",
    category: "选购与避坑",
    h1: "IEPL/IPLC 专线 vs 国内 BGP 中转：普通用户值得加钱上专线吗",
    title: "IEPL/IPLC 专线与国内 BGP 中转差异：普通用户如何选",
    description: "从物理路由、晚高峰抗拥塞、每 GB 成本与延迟抖动对比 IEPL/IPLC 专线和国内 BGP 中转机场。",
    summary: "对比专线与中转的真实体验差距，避免多花冤枉钱或低估高峰波动。",
    keywords: "IEPL专线 IPLC专线 BGP中转 机场线路选择",
    directAnswer: "如果日常只是刷网页、看一般视频、偶发查资料，优质 BGP 中转或入门优化线路已足够流畅且单 GB 成本极低；只有经常进行跨国视频会议、SSH 远程开发或极度厌恶晚高峰卡顿时，加钱上 IEPL/IPLC 专线才体现价值。",
    sections: [
      {
        id: "route-diff",
        heading: "1. 两类线路在晚高峰的本质区别",
        html: "<p>国内公网中转在入口端解决了三网互联互通问题，但出境段仍会经过运营商公网国际出口，在 20:00–23:00 易出现轻度丢包；IEPL/IPLC 专线则通过运营商点对点内网直达海外落地点，抖动明显更低。</p>"
      },
      {
        id: "cost-tradeoff",
        heading: "2. 价格带对照参考",
        html: "<p>参考本站收录数据，纯中转或优化档位常见月付 ¥5–¥20（如飞V、暮光、全球云、灵动云），而主打 IEPL/IPLC 纯专线的常规月付档多落在 ¥20–¥30 以上（如隐形人、闪跃、灵猫、跨界，微风网络入门版则为 ¥8 低门槛体验）。</p>"
      }
    ],
    relatedLinks: [
      { label: "词条：IEPL 与 IPLC 专线原理", relPath: "glossary/iepl-iplc/index.html" },
      { label: "排行：稳定性优先排行榜", relPath: "ranking/stable/index.html" }
    ]
  }),
  makeBlog({
    slug: "shared-vs-dedicated-ip",
    category: "选购与避坑",
    h1: "共享机场 IP 与独享静态住宅 IP 的区别与适用边界",
    title: "共享机场 IP 与独享静态住宅 IP 区别及适用边界",
    description: "科普机场共享节点出口 IP 与跨境电商/银行风控所需的独享静态住宅 IP 有何本质差异。",
    summary: "厘清普通机场与独享住宅代理在价格、匿名度与账号风控上的边界。",
    keywords: "共享IP 独享IP 静态住宅IP 机场风控",
    directAnswer: "普通分流机场的节点出口 IP 属于数百乃至上千名用户共享的数据中心或双 ISP 广播 IP，适合日常浏览、流媒体与开发；涉及 TikTok 本土店铺、PayPal 主力资金号或严格风控后台时，不应依赖廉价共享机场，而需合规独享静态 IP。",
    sections: [
      {
        id: "shared-feature",
        heading: "1. 共享机场 IP 的优势与局限",
        html: "<p>共享架构把昂贵的专线与大带宽成本摊薄到极低单价（¥0.04–¥0.20/GB），但它天然存在「邻居效应」——如果同一节点上有人高频刷验证码或批量并发，该出口 IP 的风控评分就会上升。</p>"
      },
      {
        id: "when-dedicated",
        heading: "2. 哪些业务必须避开共享节点",
        html: "<p>跨境电商店铺后台、海外银行卡高频网银操作、高权重社媒养号，通常要求单一固定 ASN 与家庭宽带归属（住宅 IP），与普通机场分流代理属于完全不同的产品品类。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：TikTok 电商混用机场警示", relPath: "blog/tiktok-ecommerce-ip-risk/index.html" },
      { label: "文章：PayPal 与海外支付风控", relPath: "blog/foreign-payment-paypal-stripe/index.html" }
    ]
  }),
  makeBlog({
    slug: "airport-overselling-signs",
    category: "选购与避坑",
    h1: "如何判断一家机场是否严重超售？看懂晚高峰丢包与限速信号",
    title: "如何判断机场是否严重超售：晚高峰丢包与限速信号",
    description: "总结机场带宽严重超售的 5 个典型表现，教你在月付试用期内识别隐性超售问题。",
    summary: "白天飞快一到晚上 8 点就转圈？掌握判断带宽超售的客观观察指标。",
    keywords: "机场超售 晚高峰卡顿 限速识别 丢包测试",
    directAnswer: "几乎所有共享机场都有合理的复用比，正常复用不影响体验；但当出现「白天百兆、晚 9 点单线程跌破 3Mbps」「全部节点同时延迟暴涨」「YouTube 4K 降到 480P 且反复断流」时，通常意味着出口或中转入口严重超售。",
    sections: [
      {
        id: "five-signs",
        heading: "1. 严重超售的 5 个典型信号",
        html: "<ul><li>白天和深夜速度正常，但 20:30–22:30 全地区节点集体降速 80% 以上。</li><li>单线程下载（如拉取 GitHub Release 大包）波动剧烈甚至频繁归零。</li><li>网页频繁出现 <code>ERR_CONNECTION_RESET</code> 或握手超时。</li><li>工单只回复「请切换其他地区」而长期不扩容。</li></ul>"
      },
      {
        id: "test-method",
        heading: "2. 试用期内的快速验证方法",
        html: "<p>在晚高峰期间分别测试香港、日本与新加坡 3 个核心地区，观察连续播放 1080P60 视频 10 分钟的 Buffer Health（缓冲健康度）及网页首屏加载是否干脆。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：晚高峰正确测速方法", relPath: "blog/evening-peak-congestion-test/index.html" },
      { label: "文章：该更换主力机场的 4 个信号", relPath: "blog/when-to-switch-airport/index.html" }
    ]
  }),
  makeBlog({
    slug: "how-much-traffic-needed",
    category: "选购与避坑",
    h1: "每月需要多少 GB 机场流量？轻度/办公/4K 影音估算模型",
    title: "每月需要多少 GB 机场流量：不同场景用量估算",
    description: "定量拆解日常网页浏览、AI 对话、Git 开发、1080P 与 4K 视频每月真实消耗多少 GB 机场流量，避免买多浪费。",
    summary: "别再盲目追求 500GB 大包，先按自己的真实场景算出合理月用量。",
    keywords: "机场流量估算 每月多少GB 4K视频流量 套餐选择",
    directAnswer: "纯文字办公、查文档与日常用 ChatGPT/Claude 每月通常仅消耗 15–40GB；日常刷 X/Instagram 加适量 1080P 视频约 80–120GB；只有每天高频看 4K 视频或拉取大型镜像/数据集的用户，才需要 200–500GB 套餐。",
    sections: [
      {
        id: "usage-table",
        heading: "1. 分场景月度流量参考表",
        html: "<div class=\"table-wrap\"><table><thead><tr><th>使用场景</th><th>单位小时估算消耗</th><th>建议月付起步配额</th></tr></thead><tbody><tr><td>文档检索 / AI 对话 / Git 代码</td><td>约 20–80 MB/小时</td><td>60–100 GB（或按量包）</td></tr><tr><td>社交图文 + 1080P 视频</td><td>约 1.5–2.5 GB/小时</td><td>100–150 GB</td></tr><tr><td>YouTube / Netflix 4K 影音</td><td>约 7–11 GB/小时</td><td>200–500 GB（注意倍率）</td></tr></tbody></table></div>"
      },
      {
        id: "hidden-burn",
        heading: "2. 警惕后台偷跑流量的元凶",
        html: "<p>系统云盘（iCloud/OneDrive/Google Drive）、Docker 自动拉取与未分流的国内下载任务，往往比看视频更快烧光额度。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：流量一天跑光 50GB 排查", relPath: "blog/monthly-traffic-audit-tips/index.html" },
      { label: "排行：性价比每 GB 计算器", relPath: "ranking/value/index.html" }
    ]
  }),
  makeBlog({
    slug: "multi-device-concurrency",
    category: "选购与避坑",
    h1: "机场设备数限制与 IP 并发检测原理：多设备家庭怎么选不封号",
    title: "机场设备数限制与 IP 并发检测原理：防封号指南",
    description: "解释机场面板限制 3/4/6/8 台设备的真实判定逻辑（在线客户端数 vs 出口同时在线 IP 数），避免多设备误触风控。",
    summary: "手机切蜂窝、电脑开软路由算几台设备？看懂机场并发计数规则。",
    keywords: "机场设备限制 在线IP数 多设备共享 防封号",
    directAnswer: "绝大多数机场并不是按设备 MAC 地址硬件绑定，而是统计「同一时间连入节点的独立公网出口 IP 数量」；出门手机用 5G、家里电脑用宽带会各自占 1 个 IP 名额，多人合租或软路由+多设备时需特别留足余量。",
    sections: [
      {
        id: "ip-counting",
        heading: "1. 机场后台到底怎么数「设备数」？",
        html: "<p>代理服务器只能看到发起请求的来源公网 IP。同一家庭 Wi-Fi 下的手机、电脑与 iPad 共用 1 个家庭出口公网 IP，部分机场对同 IP 多设备较宽容，但若同时挂 4G/5G 外出设备、公司网络或云服务器，则会立刻计为多个并发 IP。</p>"
      },
      {
        id: "choose-slots",
        heading: "2. 结合本站收录品牌并发上限选择",
        html: "<p>轻量入门档（如飞V入门、萤火虫年付折算档）常见 3 台限制；主流标准档多为 4–6 台；而隐形人主力版与浪网 WaveNet 旗舰版支持最高 8 台设备并发。</p>"
      }
    ],
    relatedLinks: [
      { label: "指南：5–8 台多设备选型推荐", relPath: "blog/multi-device-8-slots-guide/index.html" },
      { label: "工具：14 家设备限制对比", relPath: "compare/index.html" }
    ]
  }),
  makeBlog({
    slug: "airport-speedtest-misconceptions",
    category: "选购与避坑",
    h1: "为什么测速网站跑满千兆但看视频仍卡顿？拆解单线程与并发测速误区",
    title: "测速跑满千兆却看视频卡顿：单线程与并发测速误区",
    description: "揭开测速图与实际使用体感脱节的真相：多线程并发测速掩盖丢包与单流限速。",
    summary: "别只盯着 Speedtest 大数字看，真正决定网页秒开与缓冲的是单线程与首字节延迟。",
    keywords: "机场测速误区 单线程测速 多线程Speedtest 卡顿原因",
    directAnswer: "Speedtest 等测速站默认建立 8–16 条并发连接把带宽数字拉满，哪怕每条连接丢包严重也能凑出几百 Mbps；而浏览器加载网页、拉取 API 或播放单路视频主要依赖「单线程吞吐」与低抖动。",
    sections: [
      {
        id: "multi-illusion",
        heading: "1. 多线程跑分是如何美化数据的",
        html: "<p>当线路存在 2% 丢包或单 TCP 流被限速时，单线程速度可能跌到 5Mbps 以下，但开启 16 线程测速仍能叠加出 80–150Mbps 的「好看截图」。</p>"
      },
      {
        id: "real-metric",
        heading: "2. 更靠谱的日常体感觉察方式",
        html: "<p>观察打开陌生海外图文网页是否干脆、YouTube「详细统计信息」中的 Connection Speed 与 Buffer Health 是否平稳，比单看一次多线程测速更具参考价值。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：单线程 vs 多线程测速", relPath: "blog/single-thread-vs-multi-thread/index.html" },
      { label: "文章：Ping 延迟低却打不开网页", relPath: "blog/ping-latency-vs-real-speed/index.html" }
    ]
  }),
  makeBlog({
    slug: "free-vpn-vs-paid-airport",
    category: "选购与避坑",
    h1: "免费梯子、开源公益节点与付费商业机场的安全隐私差异",
    title: "免费梯子与付费商业机场的安全隐私差异分析",
    description: "客观分析来路不明免费 VPN App、公开免费订阅节点与低门槛付费机场在数据安全、稳定性与成本结构上的差别。",
    summary: "天下没有免费的跨境专线带宽，弄清免费代理背后的商业逻辑与风险。",
    keywords: "免费梯子 免费VPN风险 公益节点 付费机场对比",
    directAnswer: "跨国专线与服务器带宽每月都有硬性成本，来路不明的免费梯子 App 往往通过广告弹窗、流量倒卖、劫持网页甚至利用你的设备充当住宅出口代理盈利；与其冒安全风险用免费软件，不如花 ¥4.9–¥8/月用标准开源客户端跑付费月付节点。",
    sections: [
      {
        id: "free-risks",
        heading: "1. 免费闭源 VPN 常见的隐性代价",
        html: "<ul><li>频繁弹出广告、收集应用列表与设备指纹。</li><li>将免费用户的手机/电脑带宽作为付费代理池出口，带来极高法律与合规连带风险。</li><li>在未加密的 HTTP 或弱 TLS 环境下注入跳转脚本。</li></ul>"
      },
      {
        id: "low-cost-alt",
        heading: "2. 低成本合规替代方案",
        html: "<p>配合完全开源透明的 Clash Verge Rev / Shadowrocket 客户端，搭配月付几元起的入门付费节点，安全边界远高于来路不明的「永久免费破解版」。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：闭源一键客户端隐私风险", relPath: "blog/closed-source-client-risks/index.html" },
      { label: "专题：低预算机场选择", relPath: "recommend/budget/index.html" }
    ]
  }),
  makeBlog({
    slug: "two-airport-backup-strategy",
    category: "选购与避坑",
    h1: "重度远程办公如何配置「主力专线 + 不限时备用」双机场方案",
    title: "远程办公双机场热备方案：主力专线搭配不限时备用",
    description: "针对远程工程师、外贸与高频 AI 用户的双订阅容灾思路，防止单家机场维护或故障影响工作进度。",
    summary: "用极低的额外备用成本消除单点断网焦虑，打造高可用跨境工作流。",
    keywords: "双机场热备 远程办公梯子 备用节点 容灾方案",
    directAnswer: "最稳健的方案不是花大价钱寻找「永不故障的神级机场」，而是「1 家月付主力专线（如隐形人/闪跃/微风等）+ 1 家小额不限时按量备用（如飞V ¥29/200GB）」，在客户端用 `fallback` 分组无缝托管。",
    sections: [
      {
        id: "why-dual",
        heading: "1. 为什么任何单家机场都需要热备",
        html: "<p>即便是优质专线机场，也可能遇到海底光缆维护、上游机房割接或订阅域名临时波动。在关键演示或紧急上线时刻，有一条立即可切走的备用订阅能省去大量焦躁。</p>"
      },
      {
        id: "cost-combo",
        heading: "2. 典型预算搭配示例",
        html: "<p>主力选 ¥18–¥25/月的专线或大流量套餐，备用花 ¥29 买一包 200GB 不限时流量（平时几乎不消耗，可备战一年以上），搭配 <a href=\"../../guides/backup-failover-config/index.html\">fallback 自动切换教程</a> 即可无感接管。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Clash fallback 热备配置", relPath: "guides/backup-failover-config/index.html" },
      { label: "专题：稳定优先机场筛选", relPath: "recommend/stable/index.html" }
    ]
  }),

  // === Category 2: 协议、线路与底层网络原理 (15篇) ===
  makeBlog({
    slug: "shadowsocks-2022-explained",
    category: "协议与网络原理",
    h1: "Shadowsocks 2022 相比传统 SS AEAD 改进了什么",
    title: "Shadowsocks 2022 协议原理与传统 AEAD 改进对比",
    description: "解析 Shadowsocks 2022（SIP022）在抗重放攻击、消除明文长度特征、多用户密钥管理与性能上的核心升级。",
    summary: "了解新一代 SS 2022 协议为什么在专线机场与 Mihomo/Sing-box 内核中普及。",
    keywords: "Shadowsocks 2022 SIP022 SS协议 AEAD 代理协议",
    directAnswer: "Shadowsocks 2022（SIP022）通过引入固定长度加密头、客户端时间戳防重放校验以及 BLAKE3 密钥派生，修补了早期传统 SS 在主动探测与重放攻击上的历史弱点，同时保持极高的加解密吞吐性能。",
    sections: [
      {
        id: "sip022-upgrades",
        heading: "1. 三项核心安全与性能升级",
        html: "<ul><li><strong>严格时间戳与防重放：</strong>要求两端系统时间偏差控制在一定范围内，有效抵御主动探测包重放。</li><li><strong>消除首包特征：</strong>使用固定格式加密头替代旧版可变特征，更接近完全随机字节流。</li><li><strong>低 CPU 开销：</strong>配合国内中转或专线时，对路由器与手机电池非常友好。</li></ul>"
      },
      {
        id: "client-note",
        heading: "2. 客户端兼容提醒",
        html: "<p>老旧原版 Shadowsocks 客户端或停止维护的 Clash 原版不支持 SS 2022；请使用 Mihomo（Clash Verge Rev / Clash Meta）或 Sing-box 内核。</p>"
      }
    ],
    relatedLinks: [
      { label: "词条：五大代理协议对比", relPath: "glossary/proxy-protocols/index.html" },
      { label: "教程：系统时间同步排查", relPath: "blog/system-time-sync-tls-error/index.html" }
    ]
  }),
  makeBlog({
    slug: "vless-reality-deep-dive",
    category: "协议与网络原理",
    h1: "VLESS + Reality 协议原理：为什么能减少 TLS 握手特征识别",
    title: "VLESS + Reality 协议原理与指纹伪装机制解析",
    description: "用通俗易懂的方式讲解 VLESS 轻量协议结合 Reality 如何借用真实大站 TLS 证书消除自建特征。",
    summary: "为什么微风、暮光、萤火虫、浪网与全球云都在支持 VLESS？一文看懂原理。",
    keywords: "VLESS Reality TLS指纹 uTLS 代理协议原理",
    directAnswer: "传统 TLS 代理需要服务端自己购买域名并申请证书；而 VLESS + Reality 通过 X25519 密钥交换，让合法客户端握手时完美复现目标真实网站（如主流大厂站点）的 TLS 指纹，并将非法探测流量无缝转发回真实目标站点，极大降低特征暴露面。",
    sections: [
      {
        id: "why-vless",
        heading: "1. 去掉冗余加密层的 VLESS",
        html: "<p>VLESS 本身不负责额外重复加密（把传输加密完全交给外层 TLS 1.3 或专线），从而降低双端 CPU 占用，提高单流传输效率。</p>"
      },
      {
        id: "how-reality",
        heading: "2. Reality 如何应对主动探测",
        html: "<p>当外部探测器向代理端口发起正常 HTTPS 请求时，Reality 会把探测流量原封不动透明回源到伪装目标站点，返回完全真实的证书与响应，外部难以分辨这是代理还是反向代理。</p>"
      }
    ],
    relatedLinks: [
      { label: "盘点：支持 VLESS 协议的机场", relPath: "blog/vless-airports-summary/index.html" },
      { label: "词条：常见代理协议对比", relPath: "glossary/proxy-protocols/index.html" }
    ]
  }),
  makeBlog({
    slug: "trojan-protocol-pros-cons",
    category: "协议与网络原理",
    h1: "Trojan 协议原理与现状：HTTPS 伪装为什么依然是机场主力",
    title: "Trojan 协议原理解析：为何至今仍是机场主力",
    description: "梳理 Trojan 协议借标准 443 端口 HTTPS 流量进行通信的工作方式、优势与部署要求。",
    summary: "稳定成熟、客户端全兼容，Trojan 为什么依然占据大批机场节点列表？",
    keywords: "Trojan协议 HTTPS伪装 代理协议 机场协议",
    directAnswer: "Trojan 协议直接运行在标准 TLS 1.3 + 443 端口之上，在外部观测中与常规浏览器访问加密网站高度一致，且所有主流客户端（Clash、Shadowrocket、v2rayN、Sing-box）已稳定兼容多年，是成熟可靠的基石协议之一。",
    sections: [
      {
        id: "trojan-work",
        heading: "1. Trojan 的核心设计哲学",
        html: "<p>不发明复杂的混淆外壳，而是让代理服务器本身前置或搭配正常 Web 服务：携带正确密码哈希的请求进入代理转发，其余普通 HTTPS 访问直接返回正常网页内容。</p>"
      },
      {
        id: "trojan-pros",
        heading: "2. 优势与局限",
        html: "<p>优势在于协议栈成熟、老客户端兼容无压力且延迟表现稳定；局限是需要规范的域名与 TLS 证书维护，在高丢包公网直连环境下不如基于 QUIC 的协议抗丢包。</p>"
      }
    ],
    relatedLinks: [
      { label: "词条：常见代理协议对比", relPath: "glossary/proxy-protocols/index.html" },
      { label: "指南：如何挑选稳定机场", relPath: "blog/how-to-choose-airport/index.html" }
    ]
  }),
  makeBlog({
    slug: "hysteria2-udp-qos",
    category: "协议与网络原理",
    h1: "Hysteria2 协议深度解析：QUIC 拥塞控制与国内运营商 UDP QoS 博弈",
    title: "Hysteria2 协议解析：QUIC 加速与运营商 UDP QoS 限制",
    description: "解释 Hysteria2 基于 UDP/QUIC 的 Brutal 拥塞控制为什么在丢包直连下跑得极快，以及为什么部分宽带晚高峰会限速 UDP。",
    summary: "既能跑出高带宽又可能撞上 UDP 限速，一文看懂 Hysteria2 的两面性。",
    keywords: "Hysteria2 QUIC UDP QoS 抗丢包协议",
    directAnswer: "Hysteria2 基于 UDP/QUIC 打造并采用激进发包速率控制，在跨洋高丢包普通直连线路上往往能跑出数倍于传统 TCP 协议的速度；但部分国内宽带运营商在晚高峰会对大流量 UDP 实施 QoS 限速或阻断，导致速度骤降。",
    sections: [
      {
        id: "hy2-power",
        heading: "1. 为什么弱网环境下 Hysteria2 极快",
        html: "<p>传统 TCP 协议一旦检测到少量丢包就会主动将发送窗口减半；Hysteria2 通过用户设定的带宽预期结合 Brutal 算法维持稳定发送节奏，不会因为轻微丢包而瘫痪。</p>"
      },
      {
        id: "udp-qos",
        heading: "2. 遇到运营商 UDP QoS 怎么办",
        html: "<p>如果发现晚上用 Hysteria2 节点突然降到几百 KB/s 或频繁断流，切回同机场的 Trojan / Shadowsocks / VLESS TCP 节点通常就能立刻恢复。</p>"
      }
    ],
    relatedLinks: [
      { label: "对比：TUIC v5 vs Hysteria2", relPath: "blog/tuic-vs-hysteria2/index.html" },
      { label: "教程：Nekobox 多协议使用", relPath: "guides/nekobox-android/index.html" }
    ]
  }),
  makeBlog({
    slug: "tuic-vs-hysteria2",
    category: "协议与网络原理",
    h1: "TUIC v5 与 Hysteria2 有何区别？两大 UDP 协议特性对照",
    title: "TUIC v5 与 Hysteria2 协议特性对照分析",
    description: "对比同为基于 QUIC 的新一代代理协议 TUIC v5 与 Hysteria2 在拥塞算法、多路复用、0-RTT 握手与客户端支持上的差异。",
    summary: "同样走 QUIC/UDP，TUIC 与 Hysteria2 分别适合怎样的网络条件？",
    keywords: "TUIC v5 Hysteria2 QUIC 协议对比",
    directAnswer: "TUIC v5 与 Hysteria2 均底层运行于 QUIC，支持 0-RTT 快速连接与独立 UDP 转发；区别在于 TUIC 通常使用标准 BBR 拥塞控制更加温和公平，而 Hysteria2 主打激进抗丢包速率控制且生态普及度更高。",
    sections: [
      {
        id: "diff-table",
        heading: "1. 核心机制差异对比",
        html: "<ul><li><strong>拥塞控制：</strong>TUIC 偏标准 BBR，对共享服务器更友好；Hysteria2（Brutal）针对高丢包恶劣直连更具穿透力。</li><li><strong>机场普及度：</strong>目前商业机场支持 Hysteria2 的比例显著高于 TUIC（如隐形人已接入 Hysteria2）。</li></ul>"
      },
      {
        id: "usage-tip",
        heading: "2. 使用建议",
        html: "<p>两类协议都高度依赖本地 UDP 畅通，若身处对 UDP 严格限制的校园网或公司内网，应首选 TCP 承载的 Trojan / VLESS。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：Hysteria2 与 UDP QoS", relPath: "blog/hysteria2-udp-qos/index.html" },
      { label: "文章：公司内网端口限制排查", relPath: "blog/corporate-network-restrictions/index.html" }
    ]
  }),
  makeBlog({
    slug: "vmess-ws-tls-legacy",
    category: "协议与网络原理",
    h1: "VMess + WS + TLS 为什么在部分场景仍保留使用",
    title: "VMess + WS + TLS 协议原理与留存原因解析",
    description: "探讨早期经典架构 VMess over WebSocket + TLS 为什么在 CDN 中转与兼容老旧设备场景中仍有一席之地。",
    summary: "虽然新协议层出不穷，但套 CDN 复活与全端兼容性让 VMess WS TLS 依然存在。",
    keywords: "VMess WS TLS CDN代理 V2Ray协议",
    directAnswer: "VMess + WebSocket + TLS 最大的工程价值在于能够穿过 Cloudflare 等标准 CDN 边缘节点进行流量回源，并且兼容几乎所有老旧客户端版本；代价是双重加密与 WS 握手开销略高于 VLESS/Trojan。",
    sections: [
      {
        id: "cdn-compat",
        heading: "1. 穿越标准 Web CDN 的能力",
        html: "<p>由于 WebSocket 是标准的 HTTP 升级协议，当节点 IP 在复杂网络下直连受限时，前置 CDN 转发 WebSocket + TLS 往往可以作为高可靠应急通道使用。</p>"
      },
      {
        id: "time-sync",
        heading: "2. 使用 VMess 必须注意时间同步",
        html: "<p>VMess 协议校验强依赖客户端与服务端 UTC 时间同步，电脑或手机系统时间若偏差超过 90 秒将直接全节点报错无响应。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：系统时间差导致 TLS 报错", relPath: "blog/system-time-sync-tls-error/index.html" },
      { label: "词条：常见代理协议对比", relPath: "glossary/proxy-protocols/index.html" }
    ]
  }),
  makeBlog({
    slug: "anycast-bgp-entry",
    category: "协议与网络原理",
    h1: "国内 BGP 多线入口与三网优化：电信/联通/移动如何选入口",
    title: "国内 BGP 多线入口与三网优化原理科普",
    description: "解释机场节点名里常见的「深圳移动」「广州电信」「上海 BGP」是什么意思，以及不同宽带用户的选择方法。",
    summary: "同一家机场给了一堆不同省市前缀的节点，选错入口速度差几倍。",
    keywords: "BGP多线入口 三网优化 移动入口 电信入口 联通入口",
    directAnswer: "如果机场提供了带运营商名称的中转入口，最简单的加速原则是「同运营商就近接入」——移动宽带优先选带移动/BGP 前缀的入口，电信联通同理；而优质多线 BGP 入口则自动向三网广播最优路径。",
    sections: [
      {
        id: "single-vs-bgp",
        heading: "1. 单线入口 vs 多线 BGP 入口",
        html: "<p>单线移动或联通入口采购成本较低，本网用户直连延迟极低，但跨网（比如电信用户连纯移动入口）可能遇到跨省结算限速；多线 BGP 机房则同时接入三网，通用体验更稳。</p>"
      },
      {
        id: "pick-entry",
        heading: "2. 看懂节点命名快速筛选",
        html: "<p>在 Clash 代理面板测试延迟时，优先选择物理省份离你较近、且入口运营商与你当前宽带匹配的线路，往往比盲目选第一个节点更稳。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：机场节点地区解析", relPath: "blog/airport-nodes-explained/index.html" },
      { label: "文章：三网晚高峰路由差异", relPath: "blog/isp-routing-hk-jp-us/index.html" }
    ]
  }),
  makeBlog({
    slug: "chinanet-163-vs-cn2-gia",
    category: "协议与网络原理",
    h1: "电信 163、CN2 GT、CN2 GIA 与 CMIN2/9929 线路科普",
    title: "163、CN2 GIA、CMIN2 与 AS9929 高端优化线路科普",
    description: "梳理国内三大运营商出境骨干网分类：普通民用骨干与政企精品优化线路在绕路、跳数与晚高峰表现上的区别。",
    summary: "经常听到 CN2 GIA、9929、CMIN2 这些名词？一文讲清楚它们分别对应哪家运营商。",
    keywords: "CN2 GIA 联通9929 移动CMIN2 电信163 线路科普",
    directAnswer: "普通民用出口（电信 163、联通 4837、移动 CMI）在晚高峰常因承载巨量民用流量而拥塞；而电信 CN2 GIA（AS4809）、联通精品网 AS9929、移动高端专线 CMIN2 属于高优先级独立承载网，丢包率极低但带宽昂贵。",
    sections: [
      {
        id: "carrier-map",
        heading: "1. 三大运营商精品出境路由对照",
        html: "<ul><li><strong>中国电信：</strong>普通民用 163（202.97 路由） &lt; 半程优化 CN2 GT &lt; 双向优化 CN2 GIA（59.43 路由）。</li><li><strong>中国联通：</strong>普通 4837 &lt; 联通 A 网高端精品 AS9929。</li><li><strong>中国移动：</strong>普通 CMI &lt; 移动精品骨干 CMIN2。</li></ul>"
      },
      {
        id: "airport-context",
        heading: "2. 机场为何多采用国内中转或专线而非海外直连",
        html: "<p>海外直连高优先级线路（如 CN2 GIA）单价极高，因此多数商业机场改为购买国内入口机器配合专线或大带宽跨境转发，以更高复用率提供流畅体验。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：IEPL/IPLC 专线 vs 中转", relPath: "blog/dedicated-line-vs-transit/index.html" },
      { label: "词条：IEPL 与 IPLC 专线", relPath: "glossary/iepl-iplc/index.html" }
    ]
  }),
  makeBlog({
    slug: "isp-routing-hk-jp-us",
    category: "协议与网络原理",
    h1: "三网晚高峰跨国路由变化规律：香港、日本、新加坡与美西表现差异",
    title: "三网晚高峰路由规律：港/日/新/美节点表现差异",
    description: "分析 20:00–23:00 晚高峰时段不同地域节点的常见拥塞特征及应急切换策略。",
    summary: "晚上香港卡了换日本还是新加坡？理解不同海缆方向的拥塞规律。",
    keywords: "晚高峰路由 香港节点拥塞 日本节点 新加坡节点",
    directAnswer: "晚高峰（20:00–23:00）全网民用出境带宽达到峰值：公网直连或普通中转的香港节点最容易最先出现排队，其次是热门日本；提前在客户端策略组保留新加坡、韩国或冷门美西节点作为备选，能迅速绕开单方向海缆拥堵。",
    sections: [
      {
        id: "peak-behavior",
        heading: "1. 为什么白天极快、晚上突然绕路或丢包",
        html: "<p>部分机房在主干路由满载时会触发动态 QoS 降级或临时路由调整（如原本直连的路径被调度绕道日本或欧美再回香港），表现为延迟瞬间暴涨 100ms 以上。</p>"
      },
      {
        id: "switch-tip",
        heading: "2. 实用的晚高峰应急选节点技巧",
        html: "<p>优先切往同机场标明 IEPL/IPLC 专线的节点；若均为中转节点，可依次尝试「台湾 → 新加坡 → 日本 → 韩国」寻找当前负载较低的出口。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：机场节点地区全解析", relPath: "blog/airport-nodes-explained/index.html" },
      { label: "文章：晚高峰正确测速法", relPath: "blog/evening-peak-congestion-test/index.html" }
    ]
  }),
  makeBlog({
    slug: "tcp-bbr-congestion",
    category: "协议与网络原理",
    h1: "BBR 拥塞控制对机场单线程下载速度的实际影响",
    title: "TCP BBR 拥塞控制算法如何影响机场传输速度",
    description: "科普 Google BBR 拥塞控制算法相比传统 Cubic 如何在跨境高延迟链路下显著提升吞吐利用率。",
    summary: "同样是百兆跨洋链路，为什么开启 BBR 的服务器单线程下载速度快几倍？",
    keywords: "TCP BBR 拥塞控制 单线程速度 跨洋高延迟",
    directAnswer: "跨洋链路物理延迟高（例如美西 140ms）且伴随少量随机丢包；传统 Cubic 算法一见丢包就大幅缩减发送窗口导致速度跌入谷底，而 BBR 通过持续估算链路瓶颈带宽与最小往返时间发包，在长肥管道下吞吐提升极为明显。",
    sections: [
      {
        id: "bbr-vs-cubic",
        heading: "1. 丢包不等于必须降速一半",
        html: "<p>在长距离跨洋链路中，1% 的轻度物理丢包下传统算法可能跑不到 5Mbps；而服务端内核启用 BBR（包括 BBRv1/v3）后，只要实际物理带宽未满，仍能维持数十至上百 Mbps 的平稳填充。</p>"
      },
      {
        id: "user-side",
        heading: "2. 用户端需要自己调吗？",
        html: "<p>BBR 主要取决于服务端（入口中转机与海外落地机）的 Linux 内核设置；普通机场用户无需在本地 Windows/手机上折腾改注册表，选择部署了现代内核调优的服务商即可受益。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：单线程 vs 多线程测速", relPath: "blog/single-thread-vs-multi-thread/index.html" },
      { label: "文章：Hysteria2 抗丢包原理", relPath: "blog/hysteria2-udp-qos/index.html" }
    ]
  }),
  makeBlog({
    slug: "mtu-mss-fragmentation",
    category: "协议与网络原理",
    h1: "代理连接网页打不开但延迟很低？排查 MTU 分片与路径发现问题",
    title: "MTU 分片导致延迟低却打不开网页的排查方法",
    description: "解释隧道封装叠加导致数据包超过链路 MTU 引发的「能 Ping 通却卡死 TLS 握手」故障现象及处理方法。",
    summary: "测速延迟 20ms 一切正常，却总是半加载卡死？可能是 MTU 分片黑洞。",
    keywords: "MTU分片 隧道封装 黑洞路由 TUN模式卡顿",
    directAnswer: "开启 TUN 虚拟网卡或叠层隧道封装时，外层协议头会占用额外字节；如果本地宽带拨号（PPPoE 1492）或路由器路径存在 ICMP 黑洞导致分片失败，就会出现小包延迟正常、加载大网页 TLS 握手直接卡死的现象。",
    sections: [
      {
        id: "mtu-symptom",
        heading: "1. 典型症状识别",
        html: "<p>打开纯文本小页面正常，但访问图片较多的站点、大文件上传或特定加密应用时进度条停在半路不动。</p>"
      },
      {
        id: "mtu-fix",
        heading: "2. 快速排查与缓解",
        html: "<p>在 Clash TUN 配置中尝试将 <code>mtu</code> 从默认 9000 下调至 <code>1400</code> 或 <code>1360</code>，或者先关闭 TUN 改用系统代理测试对比是否立刻恢复顺畅。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Clash Verge TUN 配置", relPath: "guides/clash-verge-rev-tun/index.html" },
      { label: "文章：延迟低却打不开网页", relPath: "blog/ping-latency-vs-real-speed/index.html" }
    ]
  }),
  makeBlog({
    slug: "ipv6-proxy-leaks",
    category: "协议与网络原理",
    h1: "开启代理后 IPv6 流量旁路泄漏原理与客户端屏蔽建议",
    title: "IPv6 流量旁路泄漏原理与代理客户端屏蔽设置",
    description: "国内家庭宽带与校园网普遍分配了公网 IPv6 地址，解释开启代理后为什么可能引发 IPv6 旁路泄漏或连接缓慢。",
    summary: "很多国内宽带已默认启用 IPv6，开代理时不管它容易导致分流失效或延迟。",
    keywords: "IPv6泄漏 代理屏蔽IPv6 Clash ipv6设置",
    directAnswer: "很多国内宽带已开启原生 IPv6，但不少机场节点本身仅支持 IPv4 出口；若客户端开启了 IPv6 解析却未正确接管或节点不支持，轻则导致网站尝试连 IPv6 超时卡顿 10 秒，重则旁路直连暴露真实位置。",
    sections: [
      {
        id: "v6-issue",
        heading: "1. 双栈宽带下常见的两类冲突",
        html: "<ul><li>本地 DNS 返回了目标站点的 AAAA（IPv6）记录，客户端却走不出 IPv6 代理通道，引发明显加载停顿。</li><li>部分应用绕过代理直接用本地公网 IPv6 请求目标，暴露真实网络归属地。</li></ul>"
      },
      {
        id: "v6-setting",
        heading: "2. 通用稳妥配置建议",
        html: "<p>除非明确确认你的机场全节点完整支持双栈 IPv6 转发，否则日常在客户端配置中将 <code>ipv6: false</code> 往往兼容性最好、加载最干脆。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：节点不支持 IPv6 导致卡顿", relPath: "blog/ipv4-only-vs-dual-stack/index.html" },
      { label: "教程：DNS 泄漏排查教程", relPath: "guides/dns-leak-check/index.html" }
    ]
  }),
  makeBlog({
    slug: "webrtc-ip-leak",
    category: "协议与网络原理",
    h1: "浏览器 WebRTC 真实 IP 暴露原理与检测防范方法",
    title: "浏览器 WebRTC 真实 IP 泄漏原理与防范方法",
    description: "为什么明明开了全局代理，某些风控网站依然能识别出你的本地网络？科普 WebRTC STUN 探测与禁用方法。",
    summary: "开了代理还是被检测出本地环境？检查一下浏览器的 WebRTC。",
    keywords: "WebRTC泄漏 真实IP暴露 浏览器隐私 代理检测",
    directAnswer: "浏览器内置的 WebRTC 音视频通信接口会直接向 STUN 服务器发起 UDP 探测，在部分仅使用 HTTP 系统代理而非全盘 TUN 接管的环境下，可能绕过代理暴露本地网卡或真实出口 IP。",
    sections: [
      {
        id: "how-webrtc",
        heading: "1. 为什么系统代理拦不住部分 WebRTC",
        html: "<p>浏览器系统代理主要接管 HTTP/HTTPS 请求，而 WebRTC 底层使用 UDP ICE 候选探测；当未开启 TUN 全局/UDP 转发时，请求会直接走物理网卡出去。</p>"
      },
      {
        id: "prevent-webrtc",
        heading: "2. 有效防范手段",
        html: "<ul><li>高敏感场景开启支持 UDP 转发的 TUN 虚拟网卡模式。</li><li>在 Chrome/Edge/Firefox 安装可信开源隐私设置或开启浏览器「禁用非代理 UDP」实验/隐私策略。</li></ul>"
      }
    ],
    relatedLinks: [
      { label: "教程：DNS 泄漏检测教程", relPath: "guides/dns-leak-check/index.html" },
      { label: "词条：TUN 模式原理", relPath: "glossary/tun-mode/index.html" }
    ]
  }),
  makeBlog({
    slug: "ech-tls13-privacy",
    category: "协议与网络原理",
    h1: "TLS 1.3 与 ECH（Encrypted Client Hello）对代理隐蔽性的影响",
    title: "TLS 1.3 与 ECH 加密握手对网络隐私的影响",
    description: "科普传统 TLS SNI 明文暴露问题，以及 ECH（Encrypted Client Hello）如何进一步加密握手阶段目标域名信息。",
    summary: "看懂 HTTPS 握手中的 SNI 与新一代 ECH 技术演进。",
    keywords: "TLS 1.3 ECH Encrypted Client Hello SNI隐私",
    directAnswer: "在传统 HTTPS 连接中，尽管网页正文全加密，但建立连接瞬间的 Client Hello 报文里仍包含明文目标域名（SNI）；新一代 TLS 1.3 + ECH 扩展把 SNI 也纳入公钥加密，显著增强访问隐私性。",
    sections: [
      {
        id: "sni-leak",
        heading: "1. 什么是 SNI 明文阶段",
        html: "<p>没有代理或没有 ECH 时，任何中间网络设备都能从 TLS 握手第一包看见你正在访问哪个网站域名（即使看不到具体页面路径）。</p>"
      },
      {
        id: "proxy-role",
        heading: "2. 代理协议与 ECH 的关系",
        html: "<p>成熟的 Trojan 与 VLESS 节点在本地至机场入口段保护了内部请求域名，而服务端到目标网站段结合 TLS 1.3 / ECH 则进一步完善端到端生态隐私。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：VLESS + Reality 原理", relPath: "blog/vless-reality-deep-dive/index.html" },
      { label: "文章：机场出口能看到什么数据", relPath: "blog/airport-exit-node-privacy/index.html" }
    ]
  }),
  makeBlog({
    slug: "clash-mihomo-vs-singbox",
    category: "协议与网络原理",
    h1: "Mihomo（Clash Meta）与 Sing-box 两大开源代理内核架构对比",
    title: "Mihomo（Clash Meta）与 Sing-box 内核对比",
    description: "从配置文件格式、协议支持广度、内存占用、移动端适配与机场生态支持度对比当前两大主流开源内核。",
    summary: "Clash Verge Rev、Nekobox、Stash 底层分别靠谁驱动？两大主流内核全面对比。",
    keywords: "Mihomo Clash Meta Sing-box 开源内核对比",
    directAnswer: "Mihomo（原 Clash.Meta）完全延续机场生态最普及的 YAML 规则体系，开箱即用几乎兼容 100% 现有机场订阅；Sing-box 采用全新模块化 JSON 架构，内存极低、跨端统一性强，更受硬核极客与安卓轻量客户端青睐。",
    sections: [
      {
        id: "compare-kernels",
        heading: "1. 两大内核定位对照",
        html: "<ul><li><strong>生态兼容性：</strong>Mihomo 对机场原版 Clash YAML 托管订阅几乎无缝兼容；Sing-box 常需原生 JSON 订阅或订阅转换。</li><li><strong>资源占用：</strong>Sing-box 在低配软路由与后台常驻移动端上内存表现更克制。</li><li><strong>新协议支持：</strong>双方均已完整支持 VLESS Reality、Shadowsocks 2022、Hysteria2 与 TUIC。</li></ul>"
      },
      {
        id: "how-pick",
        heading: "2. 普通用户如何选择前端",
        html: "<p>桌面端入门首选基于 Mihomo 的 Clash Verge Rev 或 Mihomo Party；安卓弱网或偏好 sing-box 生态可尝试 Nekobox / SFA。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Sing-box 入门教程", relPath: "guides/sing-box-client/index.html" },
      { label: "教程：Mihomo Party 教程", relPath: "guides/mihomo-party/index.html" }
    ]
  }),

  // === Category 3: AI 服务与开发者跨境工作流 (15篇) ===
  makeBlog({
    slug: "chatgpt-node-selection",
    category: "AI 与开发工作流",
    h1: "ChatGPT 稳定使用选什么节点？地区限制、降智与 IP 风控详解",
    title: "ChatGPT 稳定使用选节点指南：地区限制与 IP 风控",
    description: "解决 ChatGPT 提示地区不支持、频繁跳人机验证或出现回答质量异常时的节点地区筛选与分流方法。",
    summary: "用 ChatGPT 别选香港节点，美日新节点怎么配才最稳？",
    keywords: "ChatGPT节点 OpenAI地区限制 机场AI节点 风控",
    directAnswer: "使用 ChatGPT 必须避开香港节点，优选美国、日本或新加坡等受 OpenAI 明确支持的地区；同时在客户端将 ChatGPT 策略组设为固定单节点而非高频自动切换，降低被风控系统标记的风险。",
    sections: [
      {
        id: "region-rule",
        heading: "1. 首选与禁用地区清单",
        html: "<ul><li><strong>禁用：</strong>中国香港（HK）及部分冷门未开放区域。</li><li><strong>推荐：</strong>美国西海岸、日本东京、新加坡（结合具体机场原生/洁净出口标注，如微风、隐形人、浪网、飞猫云等均标注支持常见 AI 工具）。</li></ul>"
      },
      {
        id: "stability-tip",
        heading: "2. 减少频繁验证的两大习惯",
        html: "<p>关闭浏览器多插件代理叠加，固定同一地区节点使用，不要 10 分钟内先后从日本跳美国再跳英国。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：ChatGPT 专用分组规则", relPath: "guides/chatgpt-app-routing/index.html" },
      { label: "专题：AI 服务节点专题", relPath: "recommend/ai/index.html" }
    ]
  }),
  makeBlog({
    slug: "chatgpt-403-cloudflare-fix",
    category: "AI 与开发工作流",
    h1: "ChatGPT 频繁弹出 Cloudflare 验证或 403 错误的节点排查清单",
    title: "ChatGPT 弹出 Cloudflare 验证或 403 排查清单",
    description: "逐项排查引发 ChatGPT 网页端与 App 报 Access Denied / 403 或无限人机验证的网络原因。",
    summary: "一发对话就转圈报错或要求无限点验证？按这 5 步快速定位。",
    keywords: "ChatGPT 403 Cloudflare验证 节点报错排查",
    directAnswer: "90% 的 403 或无限人机验证源自三类原因：当前节点出口 IP 复用过高被 Cloudflare 拉高风险分、浏览器残留了此前香港节点的会话 Cookie、或 WebRTC/DNS 泄漏了不一致的地区特征。",
    sections: [
      {
        id: "five-checks",
        heading: "1. 五步快速排障清单",
        html: "<ol><li>确认分流规则命中了美/日/新节点，未误走香港。</li><li>切换同地区另一个冷门编号节点（比如从美国 01 切到美国 04）。</li><li>清除浏览器 <code>chatgpt.com</code> 与 <code>openai.com</code> Cookie 后在无痕窗口重登验证。</li><li>关闭 IPv6 或排查 DNS 是否泄漏（参考 DNS 教程）。</li></ol>"
      },
      {
        id: "app-note",
        heading: "2. 手机端 App 报错额外注意",
        html: "<p>iOS/Android 客户端若提示出错，先检查是否因为本地网络切换触发了按需重连，重启 App 并确保使用全局/配置规则下的 AI 分组。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：DNS 泄漏排查教程", relPath: "guides/dns-leak-check/index.html" },
      { label: "文章：WebRTC 真实 IP 排查", relPath: "blog/webrtc-ip-leak/index.html" }
    ]
  }),
  makeBlog({
    slug: "claude-account-safety",
    category: "AI 与开发工作流",
    h1: "Claude（Anthropic）对机场 IP 敏感度极高？账号防封与固定节点建议",
    title: "Claude 账号防封与固定机场节点配置建议",
    description: "针对 Anthropic Claude 注册与日常使用过程中风控严格的现状，总结节点地区固定、浏览器环境隔离等实用建议。",
    summary: "相比其他 AI 平台，Claude 对共享 IP 变动极其敏感，怎么用更稳？",
    keywords: "Claude账号防封 Anthropic节点 Claude地区分流",
    directAnswer: "Anthropic 对非开放地区与高并发共享数据中心 IP 容忍度较低；建议在策略组中为 Claude 绑定独立的美国或日本优质专线节点（不混用自动测速跳转），并避免同一浏览器同时登录多个异常环境。",
    sections: [
      {
        id: "claude-risk",
        heading: "1. 触发风控的常见行为",
        html: "<ul><li>多次用香港或未开放地区 IP 访问登录页。</li><li>短时间内切换 3 个以上国家节点刷新会话。</li><li>使用的节点 IP 段恰好被大量自动化脚本滥用。</li></ul>"
      },
      {
        id: "claude-best",
        heading: "2. 实操稳妥建议",
        html: "<p>配合 <a href=\"../../guides/claude-region-routing/index.html\">Claude 分流教程</a> 固定美日单节点；如果是高频生产依赖，尽量选择用户质量较高、标明双 ISP 或专线落地的正规节点。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Claude 地区分流配置", relPath: "guides/claude-region-routing/index.html" },
      { label: "专题：AI 服务机场专题", relPath: "recommend/ai/index.html" }
    ]
  }),
  makeBlog({
    slug: "gemini-region-availability",
    category: "AI 与开发工作流",
    h1: "Google Gemini 各地区可用性说明与分流避坑",
    title: "Google Gemini 地区可用性说明与代理分流避坑",
    description: "解答为什么打开 Gemini 提示「所在国家/地区暂不支持」，以及如何把 gemini.google.com 与谷歌常规搜索分流优化。",
    summary: "谷歌搜索能打开，为什么 Gemini 却报错地区不可用？",
    keywords: "Google Gemini 地区限制 分流规则 机场节点",
    directAnswer: "虽然 Google 搜索在香港可访问，但 Gemini（及部分 AI Studio 功能）对香港 IP 存在限制；同时注意部分机场把 `google.com` 统一分流给了香港节点，导致即使有美日节点也因规则命中香港而打不开 Gemini。",
    sections: [
      {
        id: "gemini-trap",
        heading: "1. 常见分流规则覆盖陷阱",
        html: "<p>许多老旧 Clash 规则把所有 Google 域名打包放到默认 <code>Proxy</code> 组；如果你默认选中了香港节点，就会导致 Gemini 报错地区不支持。</p>"
      },
      {
        id: "gemini-fix",
        heading: "2. 独立补充规则",
        html: "<p>将 <code>gemini.google.com</code>、<code>aistudio.google.com</code> 与 <code>generativelanguage.googleapis.com</code> 置顶指向美国、日本或新加坡策略组即可解决。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：ChatGPT/AI 分流写法", relPath: "guides/chatgpt-app-routing/index.html" },
      { label: "专题：AI 节点推荐", relPath: "recommend/ai/index.html" }
    ]
  }),
  makeBlog({
    slug: "midjourney-discord-proxy",
    category: "AI 与开发工作流",
    h1: "Midjourney 与 Discord 语音/图片加载卡顿的代理优化方法",
    title: "Midjourney 与 Discord 语音图片卡顿代理优化",
    description: "解决 Discord 桌面端不听系统代理、图片出图预览转圈及语音频道 UDP 掉线问题。",
    summary: "浏览器能用 Discord，桌面客户端却一直转圈进不去？",
    keywords: "Discord代理 Midjourney卡顿 TUN模式 UDP语音",
    directAnswer: "Discord 桌面客户端（Electron）与语音频道对系统代理兼容不佳，且语音频道依赖 UDP 传输；最有效的方法是开启支持 UDP 转发的 TUN 虚拟网卡模式，并确保 <code>discord.com</code> 与 <code>discordapp.com</code> 图片 CDN 走同一低延迟节点。",
    sections: [
      {
        id: "dc-tun",
        heading: "1. 桌面端连不上的首要原因",
        html: "<p>未开启 TUN 模式时，Discord 启动器更新往往卡在 Checking for updates；开启 Clash Verge Rev 的服务模式 + TUN 后即可一步到位接管。</p>"
      },
      {
        id: "dc-udp",
        heading: "2. 语音卡顿与节点 UDP 检查",
        html: "<p>如果进入语音频道一直显示 RTC Connecting，需确认所选机场节点本身支持 UDP Relay 转发，否则只能听文字消息无法实时语音。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Clash Verge TUN 模式", relPath: "guides/clash-verge-rev-tun/index.html" },
      { label: "文章：浏览器能上 App 连不上排查", relPath: "blog/browser-can-open-app-cant/index.html" }
    ]
  }),
  makeBlog({
    slug: "perplexity-copilot-routing",
    category: "AI 与开发工作流",
    h1: "Perplexity 与 GitHub Copilot 对节点延迟与地区的要求",
    title: "Perplexity 与 GitHub Copilot 节点延迟与地区要求",
    description: "分析开发者日常高频使用的 AI 搜索 Perplexity 与编码助手 GitHub Copilot 的网络稳定性及区域需求。",
    summary: "代码补全高频短连接请求不断，如何选低抖动节点不掉线？",
    keywords: "Perplexity代理 GitHub Copilot延迟 开发者节点",
    directAnswer: "GitHub Copilot 在写代码时每秒都可能触发多次轻量补全预测请求，极度敏感的不是百兆下载峰值，而是低往返延迟（Ping）与低抖动（Jitter）；亚太区日本、新加坡或香港低抖动节点（若 Copilot 合规允许）配合专线体验最佳。",
    sections: [
      {
        id: "copilot-net",
        heading: "1. 编码补全与聊天工具的网络差异",
        html: "<p>聊天网页可以忍受 200ms 延迟，但行内代码补全每多 100ms 就会明显感到「不跟手」；因此优先选择亚太近距离节点（如日本、新加坡）更利于流式补全。</p>"
      },
      {
        id: "ide-proxy",
        heading: "2. 配合 IDE 代理配置",
        html: "<p>确保 VS Code / JetBrains / Cursor 已正确读取代理配置（详见 <a href=\"../../guides/cursor-vscode-proxy/index.html\">IDE 代理教程</a>）。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Cursor 与 VS Code 代理", relPath: "guides/cursor-vscode-proxy/index.html" },
      { label: "文章：为什么远程开发看重抖动", relPath: "blog/remote-work-zoom-teams/index.html" }
    ]
  }),
  makeBlog({
    slug: "github-clone-slow-fix",
    category: "AI 与开发工作流",
    h1: "GitHub git clone、Release 下载慢与终端代理排查全方案",
    title: "GitHub Clone 与 Release 下载慢排查全方案",
    description: "汇总解决 GitHub 网页打不开、git clone 几十 KB/s 及 Release 资产（objects.githubusercontent.com）下载失败的规范方法。",
    summary: "网页能开但 git clone 卡死？一文理清 GitHub 各域名的代理链路。",
    keywords: "GitHub加速 git clone慢 Release下载 终端代理",
    directAnswer: "GitHub 网页主站与下载文件的 `objects.githubusercontent.com`、Git 仓库拉取走的是不同域名与协议端口；除了在终端正确配置 HTTP/HTTPS 与 SSH 代理外，分流规则还应确保 `githubusercontent.com` 与 `githubassets.com` 均走代理。",
    sections: [
      {
        id: "three-paths",
        heading: "1. GitHub 三条独立流量通道",
        html: "<ul><li><strong>网页与 API：</strong><code>github.com</code> / <code>api.github.com</code>。</li><li><strong>文件与 Release 下载：</strong><code>objects.githubusercontent.com</code> / <code>raw.githubusercontent.com</code>。</li><li><strong>命令行拉取：</strong>HTTPS 或 SSH（22/443 端口）。</li></ul>"
      },
      {
        id: "git-fix",
        heading: "2. 一步到位解决",
        html: "<p>按 <a href=\"../../guides/git-ssh-proxy/index.html\">Git 与 SSH 代理教程</a> 单独为 GitHub 配置端口，或开启 Clash TUN 模式配合标准规则集。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Git 与 SSH 代理配置", relPath: "guides/git-ssh-proxy/index.html" },
      { label: "教程：macOS 终端代理配置", relPath: "guides/macos/index.html" }
    ]
  }),
  makeBlog({
    slug: "homebrew-npm-pypi-mirrors",
    category: "AI 与开发工作流",
    h1: "国内镜像源 vs 代理直连：开发者工具链如何搭配最快",
    title: "国内镜像源与机场代理如何搭配最快",
    description: "对比清华/阿里/腾讯镜像源与走机场代理拉取 npm、PyPI、Homebrew、Cargo 依赖的速度、同步延迟与流量成本。",
    summary: "开发装包要不要全走代理？合理分流能省下大量机场流量且更快。",
    keywords: "npm镜像 PyPI镜像 Homebrew代理 开发者工具链",
    directAnswer: "大体积通用依赖（Python 科学计算库、Homebrew 二进制 Bottle、常规 npm 包）优先走国内高校或云厂商镜像源，速度跑满本地千兆且零消耗机场流量；仅在拉取刚发布几分钟的新包或海外私有源时临时切到代理通道。",
    sections: [
      {
        id: "when-mirror",
        heading: "1. 优先用国内镜像的场景",
        html: "<p>PyTorch/CUDA 等动辄数 GB 的 Python 轮子包，如果忘记切镜像直接走机场，一次环境重建就能消耗掉 10GB 以上配额；国内镜像直连不仅免费还能跑满本地下载带宽。</p>"
      },
      {
        id: "when-proxy",
        heading: "2. 必须走代理的场景",
        html: "<p><code>raw.githubusercontent.com</code> 脚本安装、官方刚合并的 GitHub 源码依赖、海外私有 Registry 以及 AI 模型官方 SDK 最新版本。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Docker 与 npm 代理", relPath: "guides/docker-npm-proxy/index.html" },
      { label: "文章：每月需要多少 GB 流量", relPath: "blog/how-much-traffic-needed/index.html" }
    ]
  }),
  makeBlog({
    slug: "aws-gcp-console-proxy",
    category: "AI 与开发工作流",
    h1: "访问 AWS / Google Cloud / Cloudflare 控制台的节点稳定性要求",
    title: "AWS/GCP/Cloudflare 云控制台节点稳定性要求",
    description: "云厂商控制台常因复杂 SPA 脚本与安全会话校验在劣质代理下白屏或掉登录，分析其对线路与 IP 的要求。",
    summary: "登云控制台老是无限刷新或验证码弹个不停？看懂背后的会话风控。",
    keywords: "AWS控制台 Cloudflare代理 GCP稳定性 云运维节点",
    directAnswer: "操作 AWS、Google Cloud 或 Cloudflare 控制台属于高价值生产行为，最忌讳频繁跳 IP 导致会话失效或触发安全锁定；建议固定使用专线型节点（如 IEPL/IPLC 专线），并在操作期间保持单一地区不切换。",
    sections: [
      {
        id: "console-pain",
        heading: "1. 云控制台对网络的特殊敏感点",
        html: "<p>控制台页面会加载大量微前端 JS 块并建立实时状态轮询，一旦节点发生高丢包或中间切 IP，就会出现「点保存无响应」或强制退回登录页。</p>"
      },
      {
        id: "ops-advice",
        heading: "2. 运维与开发实践建议",
        html: "<p>为 <code>console.aws.amazon.com</code>、<code>dash.cloudflare.com</code> 与 <code>console.cloud.google.com</code> 绑定固定的日本/新加坡/美西专线策略组。</p>"
      }
    ],
    relatedLinks: [
      { label: "专题：高端专线机场推荐", relPath: "recommend/premium/index.html" },
      { label: "文章：专线 vs 中转对比", relPath: "blog/dedicated-line-vs-transit/index.html" }
    ]
  }),
  makeBlog({
    slug: "cursor-ai-ide-network",
    category: "AI 与开发工作流",
    h1: "Cursor 编辑器代码补全与 Agent 模式对长连接 WebSocket 的要求",
    title: "Cursor AI IDE 网络要求：长连接与流式响应优化",
    description: "分析 Cursor 编辑器在长代码文件生成、Agent 工具调用过程中断连报错的网络底层原因。",
    summary: "Cursor 写代码写到一半断开连接？排查 HTTP/2、超时与长连接稳定性。",
    keywords: "Cursor网络报错 WebSocket长连接 AI编程代理",
    directAnswer: "Cursor 的 Agent 与长上下文对话依赖稳定的流式连接（SSE / HTTP/2 / gRPC）；任何短暂的节点切换或晚高峰丢包都可能导致长任务中途中断。固定低抖动美/日/新节点并开启 TUN 模式是最稳妥的配置。",
    sections: [
      {
        id: "stream-drop",
        heading: "1. 为什么网页能打开，Cursor Agent 却断连",
        html: "<p>普通网页请求 1–2 秒就结束了，而 AI Agent 连续生成与工具调用可能持续 30–120 秒不断流，对代理链路的连接保持与丢包恢复要求高出一个量级。</p>"
      },
      {
        id: "cursor-fix",
        heading: "2. 稳定使用配置要点",
        html: "<p>不要在编码时使用每 5 分钟自动测速切换节点的策略组；同时参考 <a href=\"../../guides/cursor-vscode-proxy/index.html\">Cursor 代理设置教程</a> 调整兼容参数。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Cursor 与 VS Code 代理", relPath: "guides/cursor-vscode-proxy/index.html" },
      { label: "文章：Perplexity 与 Copilot 要求", relPath: "blog/perplexity-copilot-routing/index.html" }
    ]
  }),
  makeBlog({
    slug: "docker-hub-pull-proxy",
    category: "AI 与开发工作流",
    h1: "Docker Hub 镜像拉取超时排查与守护进程代理配置思路",
    title: "Docker Hub 镜像拉取超时排查与代理设置",
    description: "解释为什么配置了终端代理依然拉不动 docker pull，并梳理合规镜像缓存与代理守护进程配置方案。",
    summary: "彻底弄懂 dockerd 后台进程代理机制，不再为 pull 超时发愁。",
    keywords: "Docker Hub超时 docker pull代理 dockerd配置",
    directAnswer: "执行 `docker pull` 时真正连网的是后台 `dockerd` 服务进程而非当前命令行终端；必须为 `dockerd` 单独配置代理或通过全局软路由接管，同时留意基础大镜像对机场流量的消耗。",
    sections: [
      {
        id: "daemon-vs-cli",
        heading: "1. CLI 与 Daemon 的代理隔离",
        html: "<p>终端里的 <code>export https_proxy</code> 只影响客户端指令本身，不影响后台守护进程向外发起 TLS 连接拉取 Layer。</p>"
      },
      {
        id: "traffic-warn",
        heading: "2. 流量控制建议",
        html: "<p>拉取动辄数 GB 的 AI/CUDA 基础镜像时，优先使用高额度套餐（如微风 500GB 档、飞猫云 350GB 档或梯子云大流量方案）并避开 2x 以上高倍率节点。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Docker 与 npm 代理教程", relPath: "guides/docker-npm-proxy/index.html" },
      { label: "对比：大流量机场套餐横评", relPath: "blog/large-traffic-plans-compare/index.html" }
    ]
  }),
  makeBlog({
    slug: "hugging-face-model-download",
    category: "AI 与开发工作流",
    h1: "Hugging Face 大模型权重断点续传与高流量机场套餐选择",
    title: "Hugging Face 大模型下载与高流量套餐选择",
    description: "分享下载数十 GB 开源大模型权重时的流量预算估算、断点续传工具与低单价大流量机场搭配方法。",
    summary: "下一次模型动辄 15–40GB，用错高倍率节点可能瞬间掏空整月额度。",
    keywords: "Hugging Face下载 大模型流量 大流量机场",
    directAnswer: "下载 Hugging Face 大型权重文件前，务必先确认所用节点的「流量倍率」为 1x 或更低，并优先选择月付单 GB 成本较低的大流量档位（如微风网络 ¥18/500GB 或飞猫云 ¥16/350GB），同时使用支持断点续传的官方 CLI。",
    sections: [
      {
        id: "hf-traffic",
        heading: "1. 算清模型体积与倍率乘数",
        html: "<p>一个 14GB 的模型文件若误走 3x 倍率节点，面板会直接扣除 42GB 流量；因此在大文件下载前应在客户端先切到明确 1x 倍率且带宽充足的节点。</p>"
      },
      {
        id: "hf-resume",
        heading: "2. 断点续传防重下",
        html: "<p>使用官方 <code>huggingface-cli download</code> 或支持 <code>-C -</code> 断点续传的下载器，防止网络抖动导致前功尽弃重复耗流。</p>"
      }
    ],
    relatedLinks: [
      { label: "排行：性价比每 GB 排行榜", relPath: "ranking/value/index.html" },
      { label: "文章：大流量套餐品牌横评", relPath: "blog/large-traffic-plans-compare/index.html" }
    ]
  }),
  makeBlog({
    slug: "ssh-remote-stability",
    category: "AI 与开发工作流",
    h1: "通过代理连接海外服务器 SSH 频繁断连（Broken Pipe）的保活设置",
    title: "通过代理连接 SSH 频繁断连与保活优化设置",
    description: "解决使用机场代理登录海外 VPS 执行 SSH 操作时静置几分钟就卡死或报 Broken pipe 的问题。",
    summary: "敲命令刚停一会儿终端就卡死？配置 ClientAlive 与 KeepAlive 解决。",
    keywords: "SSH断连 Broken pipe 代理SSH ServerAliveInterval",
    directAnswer: "SSH 静置断连大多是因为中间 NAT 网关或代理节点在几十秒无数据包传输后主动回收空闲 TCP 连接；只需在本地 `~/.ssh/config` 加入 `ServerAliveInterval 30` 心跳保活即可大幅改善。",
    sections: [
      {
        id: "ssh-keepalive",
        heading: "1. 客户端无痛心跳配置",
        html: "<p>在本地 <code>~/.ssh/config</code> 全局块加入：</p><pre><code>Host *\n  ServerAliveInterval 30\n  ServerAliveCountMax 5</code></pre>"
      },
      {
        id: "ssh-line",
        heading: "2. 为什么 SSH 比看视频更怕丢包",
        html: "<p>看视频有几秒缓冲缓存，而交互式 SSH 每一次按键都需要即时回显；有高频运维需求时，优先选用专线节点或稳定的 TCP 协议（Shadowsocks/Trojan）。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Git 与 SSH 代理配置", relPath: "guides/git-ssh-proxy/index.html" },
      { label: "专题：稳定性优先机场", relPath: "recommend/stable/index.html" }
    ]
  }),
  makeBlog({
    slug: "remote-work-zoom-teams",
    category: "AI 与开发工作流",
    h1: "跨国视频会议（Zoom/Teams/Meet）为什么优先看抖动 Jitter 而非下载带宽",
    title: "跨国视频会议网络指标：抖动 Jitter 与丢包率分析",
    description: "解释跨国实时音视频会议卡顿、声音机器人化的网络根源，指导远程工作者挑选真正适合开会的线路。",
    summary: "开视频会议其实只需要几 Mbps 带宽，真正让你掉线卡声的是 Jitter 抖动。",
    keywords: "远程办公视频会议 Jitter抖动 Zoom代理 Teams稳定性",
    directAnswer: "1080P 双向视频会议通常只需 3–5 Mbps 稳定带宽，决定语音是否卡成电音的核心指标是「网络抖动（Jitter）与丢包率」；追求开会稳定应首选 IEPL/IPLC 专线，并避免在开会期间同网下载大文件。",
    sections: [
      {
        id: "jitter-explain",
        heading: "1. 什么是抖动（Jitter）",
        html: "<p>如果数据包一会儿 20ms 到、一会儿 180ms 到，实时语音缓冲器就会不断丢弃迟到帧造成声音断续。</p>"
      },
      {
        id: "meeting-rule",
        heading: "2. 开会前的 1 分钟网络检查",
        html: "<p>开会前将客户端从自动切换组切为固定专线节点（如香港/日本/新加坡低抖动专线），同时关闭后台 BT、网盘或镜像拉取任务。</p>"
      }
    ],
    relatedLinks: [
      { label: "专题：高端专线机场专题", relPath: "recommend/premium/index.html" },
      { label: "排行：稳定性优先排行榜", relPath: "ranking/stable/index.html" }
    ]
  }),
  makeBlog({
    slug: "academic-research-scholar",
    category: "AI 与开发工作流",
    h1: "科研人员检索 Google Scholar、IEEE 与 arXiv 的合规低延迟节点建议",
    title: "科研人员学术文献检索节点选择与防验证码指南",
    description: "面向高校师生与科研工作者整理检索海外学术数据库时的 IP 验证避免、学校内网兼容与低成本套餐选择建议。",
    summary: "查几篇文献老是弹出人机验证？科研党如何低成本稳定查阅资料。",
    keywords: "Google Scholar代理 学术检索节点 校园网代理 科研梯子",
    directAnswer: "检索 Google Scholar 最令人头疼的是共享节点 IP 频繁触发谷歌人机验证；科研用户通常月流量消耗极低（10–30GB），可优先选择支持小流量低月付且节点分散度较好的服务，或配合固定地区避免频繁换出口。",
    sections: [
      {
        id: "scholar-tip",
        heading: "1. 避开学校内网端口冲突与高风控 IP",
        html: "<p>高校校园网常带有内置 IPv6 与特定认证网关，建议按 <a href=\"../../blog/ipv6-proxy-leaks/index.html\">IPv6 屏蔽建议</a> 简化解析链路，且若遇到高频验证时切至日本、台湾或欧洲学术节点往往更清净。</p>"
      },
      {
        id: "budget-fit",
        heading: "2. 科研党高性价比方案参考",
        html: "<p>轻度文献 PDF 下载每月用量不大，微风网络 ¥8 档、飞V ¥4.9 档（或 ¥29 不限时包）均能覆盖基本文献检索需求。</p>"
      }
    ],
    relatedLinks: [
      { label: "专题：低预算机场选择", relPath: "recommend/budget/index.html" },
      { label: "文章：公司/校园网限制排查", relPath: "blog/corporate-network-restrictions/index.html" }
    ]
  }),

  // === Category 4 (Part 1 - 8篇): 流媒体、游戏与出海电商场景 ===
  makeBlog({
    slug: "netflix-originals-vs-full",
    category: "流媒体与出海场景",
    h1: "Netflix「只看自制剧」与「全量解锁」的区别：如何识别原生 IP",
    title: "Netflix 自制剧 vs 全量解锁：如何识别原生 IP",
    description: "科普 Netflix 对非原生机房 IP 仅放行自制内容（Originals）的版权策略，以及双 ISP/原生落地节点识别要点。",
    summary: "明明能打开 Netflix 却搜不到别人推荐的热门版权剧？一文看懂原因。",
    keywords: "Netflix全量解锁 原生IP 自制剧 流媒体机场",
    directAnswer: "当 Netflix 检测到出口属于普通机房广播 IP 时，并不会直接封锁，而是悄悄隐藏大量第三方版权剧集（只显示 Netflix 自制剧）；只有通过原生住宅或平台白名单认可的落地 IP，才能看到所在区域的完整片库。",
    sections: [
      {
        id: "check-full",
        heading: "1. 不依赖第三方测速工具的简单自检法",
        html: "<p>连上节点登录 Netflix 后，搜索仅在特定区非自制版权库才有的经典剧集或查看首页是否出现完整地区 Top 10 榜单，即可直观判断是否已全量解锁。</p>"
      },
      {
        id: "region-pick",
        heading: "2. 常用解锁区域特征",
        html: "<p>新加坡与美国片库较全、中文字幕丰富；台湾与香港则偏重华语与日韩同步字幕。具体流媒体状态会随平台风控波动，请保持月付灵活性。</p>"
      }
    ],
    relatedLinks: [
      { label: "专题：流媒体解锁节点专题", relPath: "recommend/streaming/index.html" },
      { label: "教程：Netflix 与 Disney+ 策略组", relPath: "guides/netflix-disney-routing/index.html" }
    ]
  }),
  makeBlog({
    slug: "disney-plus-hbo-regions",
    category: "流媒体与出海场景",
    h1: "Disney+、HBO Max 与 Hulu 对美日新地区节点的版权差异",
    title: "Disney+、HBO Max 与 Hulu 节点地区匹配指南",
    description: "汇总 Disney+、HBO Max、Hulu 等海外流媒体平台对代理地区与 IP 类型的严格限制与切换注意点。",
    summary: "Disney+ 和 HBO Max 经常报错 Error 83？地区选错是常见原因。",
    keywords: "Disney+解锁 HBO Max节点 Hulu地区 流媒体分流",
    directAnswer: "相比 Netflix，Disney+、Hulu 与 Max 对代理 IP 检测更严格，且 Hulu 几乎仅限美国本土 IP、Max 也对部分亚太地区尚未完全覆盖；观看多平台流媒体时需在客户端按平台建立对应的国家分组。",
    sections: [
      {
        id: "platform-map",
        heading: "1. 平台开放地区速查",
        html: "<ul><li><strong>Disney+：</strong>香港、台湾、日本、新加坡、美国均有独立片库（日本含 Star 丰富日漫）。</li><li><strong>Hulu：</strong>主要面向美国原生 IP，非美区出口直接无法播放。</li><li><strong>Max (HBO)：</strong>美区及部分已开放亚太/拉美地区支持。</li></ul>"
      },
      {
        id: "rule-tip",
        heading: "2. 避免误切换引发错误",
        html: "<p>不要在同一个策略组里混放香港和美国节点并开自动测速，否则看剧看到一半 IP 跨区会导致播放器立即中断报区域错误。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：流媒体独立策略组", relPath: "guides/netflix-disney-routing/index.html" },
      { label: "教程：Apple TV 4K 配置", relPath: "guides/apple-tv-proxy/index.html" }
    ]
  }),
  makeBlog({
    slug: "youtube-4k-bitrate-traffic",
    category: "流媒体与出海场景",
    h1: "YouTube 1080P / 4K / 8K 真实码率与每小时流量消耗实测换算表",
    title: "YouTube 1080P/4K/8K 码率与每小时流量消耗表",
    description: "定量换算不同清晰度视频（1080P、1080P60、4K HDR、8K）实际占用的网络带宽与机场流量消耗。",
    summary: "开着 4K 自动清晰度挂一晚上，到底会花掉多少 GB 机场流量？",
    keywords: "YouTube 4K流量 码率换算 机场省流",
    directAnswer: "观看普通 YouTube 1080P 视频每小时大约消耗 1.5–2.5 GB 流量；开启 4K 60fps 视频时码率跃升至 15–25 Mbps，每小时消耗约 7–11 GB；若不注意节点倍率（如 2x），看两小时 4K 电影即可消耗超过 40GB 套餐额度。",
    sections: [
      {
        id: "bitrate-table",
        heading: "1. 清晰度与每小时消耗对照",
        html: "<div class=\"table-wrap\"><table><thead><tr><th>画质档位</th><th>常见视频码率</th><th>1x 节点每小时耗流</th></tr></thead><tbody><tr><td>720P 标清</td><td>2.5–4 Mbps</td><td>约 1.1–1.8 GB</td></tr><tr><td>1080P / 1080P60</td><td>4–8 Mbps</td><td>约 1.8–3.6 GB</td></tr><tr><td>4K (2160P)</td><td>15–25 Mbps</td><td>约 6.8–11.2 GB</td></tr><tr><td>8K (4320P)</td><td>40–80 Mbps</td><td>约 18–36 GB</td></tr></tbody></table></div>"
      },
      {
        id: "save-tip",
        heading: "2. 兼顾画质与省流的技巧",
        html: "<p>在手机与笔记本 14 寸屏幕上，1080P Enhanced Bitrate 清晰度观感已极好，流量却仅为 4K 的三分之一；真正大屏电视投屏再切 4K 配合 1x 大流量节点（如微风 500GB、飞猫云 350GB 档）。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：大流量品牌套餐对比", relPath: "blog/large-traffic-plans-compare/index.html" },
      { label: "词条：流量倍率计算", relPath: "glossary/traffic-multiplier/index.html" }
    ]
  }),
  makeBlog({
    slug: "youtube-premium-family-region",
    category: "流媒体与出海场景",
    h1: "YouTube Premium 跨区账号与日常节点地区绑定注意事项",
    title: "YouTube Premium 账号日常节点地区绑定注意事项",
    description: "说明使用 YouTube Premium 会员时后台去广告、离线缓存及避免跨区支付/家庭组地域冲突的网络习惯。",
    summary: "使用海外会员服务时，IP 地区的连续性与节点稳定同样重要。",
    keywords: "YouTube Premium 跨区 家庭组 地区绑定",
    directAnswer: "日常观看 YouTube 时尽量保持在常用稳定的亚太或美区节点，避免在结算续费或验证周期内频繁在十几个冷门国家间来回跳跃；同时注意香港节点通常不支持 YouTube Premium 的部分 AI/特定功能。",
    sections: [
      {
        id: "yt-rule",
        heading: "1. 常见功能地区差异",
        html: "<p>例如音乐后台缓存、特定地区频道会员或创作者功能在不同司法区策略各异，固定使用支持完整的地区节点可减少异常弹窗。</p>"
      },
      {
        id: "yt-traffic",
        heading: "2. 离线下载与流量提醒",
        html: "<p>手机端如果打开了「在 Wi-Fi 下自动智能下载推荐视频」，连着机场代理时也会消耗对应套餐流量，建议在 App 设置中关闭自动智能下载。</p>"
      }
    ],
    relatedLinks: [
      { label: "专题：流媒体节点推荐", relPath: "recommend/streaming/index.html" },
      { label: "文章：防止流量一夜跑光", relPath: "blog/monthly-traffic-audit-tips/index.html" }
    ]
  }),
  makeBlog({
    slug: "bilibili-hk-tw-unlock",
    category: "流媒体与出海场景",
    h1: "Bilibili 港澳台番剧与巴哈姆特动画疯需要什么地区节点",
    title: "Bilibili 港澳台与巴哈姆特动画疯节点配置",
    description: "讲解使用香港与台湾节点观看 Bilibili 港澳台限定内容及巴哈姆特动画疯时的分流写法（避免影响国内普通 B 站）。",
    summary: "既想看港澳台限定番剧，又不想普通 B 站视频绕道海外浪费流量？",
    keywords: "Bilibili港澳台 动画疯 台湾节点 分流规则",
    directAnswer: "普通 B 站国内区务必保持 DIRECT 直连；只有港澳台限定番剧接口与巴哈姆特动画疯（`gamer.com.tw`）需要单独分流至台湾或香港节点，使用精细规则集即可兼顾两者互不浪费流量。",
    sections: [
      {
        id: "bili-split",
        heading: "1. 为什么不能把整个 B 站放进代理",
        html: "<p>如果把 <code>bilibili.com</code> 整体走海外节点，不仅国内海量普通 UP 主视频会白白消耗机场流量，还会因跨区加载缓慢；主流规则集已将海外番剧鉴权接口单独拆出。</p>"
      },
      {
        id: "tw-node",
        heading: "2. 动画疯对台湾节点的严格要求",
        html: "<p>巴哈姆特动画疯严格校验台湾本土 IP，常规香港/日本节点无法播放，选择包含台湾原生节点的品牌（如本站收录的 14 家均覆盖台湾地区）并在策略组选中台湾节点即可。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：微信与国内应用直连", relPath: "guides/wechat-domestic-bypass/index.html" },
      { label: "文章：机场节点地区解析", relPath: "blog/airport-nodes-explained/index.html" }
    ]
  }),
  makeBlog({
    slug: "tiktok-ecommerce-ip-risk",
    category: "流媒体与出海场景",
    h1: "TikTok 跨境电商与普通机场节点混用的风控警示",
    title: "TikTok 电商与普通共享机场混用的风控警示",
    description: "客观剖析为什么普通共享机场适合日常刷视频娱乐，却不适合直接用于高权重 TikTok 跨境电商带货养号与店铺运营。",
    summary: "普通机场几十块钱能刷 TikTok，为什么跨境商家却不建议直接拿来养主号？",
    keywords: "TikTok风控 跨境电商IP 共享机场风险",
    directAnswer: "普通机场采用多用户共享数据中心或双 ISP 出口，虽然许多节点可解锁日常观看 TikTok 短视频（如微风网络等标注支持），但一旦用于跨境电商直播、高权重商业带货或店铺矩阵，同一 IP 被多人共用极易触发限流或风控审核。",
    sections: [
      {
        id: "watch-vs-biz",
        heading: "1. 日常浏览娱乐 vs 商业运营边界",
        html: "<ul><li><strong>个人刷视频看内容：</strong>共享机场解锁节点完全胜任、性价比高。</li><li><strong>跨境店铺与矩阵养号：</strong>建议采购独立的静态住宅 IP 配合指纹浏览器隔离，切勿用普通低价共享机场冒风险。</li></ul>"
      },
      {
        id: "dns-time",
        heading: "2. 环境一致性检查",
        html: "<p>无论日常访问还是测试内容，确保手机系统时区、语言设置及 DNS 出口与目标节点地区一致，可减少异常验证。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：共享 IP 与独享住宅 IP", relPath: "blog/shared-vs-dedicated-ip/index.html" },
      { label: "文章：PayPal 与海外支付风控", relPath: "blog/foreign-payment-paypal-stripe/index.html" }
    ]
  }),
  makeBlog({
    slug: "spotify-apple-music-region",
    category: "流媒体与出海场景",
    h1: "Spotify 与 Apple Music 跨区曲库同步与代理分流设置",
    title: "Spotify 与 Apple Music 代理分流与省流技巧",
    description: "解答使用外区 Spotify 账号时 14 天旅行限制提示、以及 Apple Music 苹果音乐到底需不需要走代理。",
    summary: "听歌老是切节点会不会掉曲库？分清哪些请求才需要走代理。",
    keywords: "Spotify代理 Apple Music分流 14天地区限制",
    directAnswer: "Apple Music 国内直连 CDN 速度极快且无需代理即可播放已订阅外区曲库；而外区 Spotify 免费版每 14 天会校验一次账号所属地区 IP（付费会员通常不受限制），规则分流时注意保留对应地区稳定性即可。",
    sections: [
      {
        id: "am-direct",
        heading: "1. Apple Music 建议保持 CDN 直连",
        html: "<p>无损音质（Lossless / Hi-Res）单曲体积高达几十 MB，苹果在亚太及国内有优质边缘节点，常规分流规则会让音频流走直连，只让鉴权走对应出口，既快又省流量。</p>"
      },
      {
        id: "spotify-check",
        heading: "2. Spotify 地区验证提示处理",
        html: "<p>若使用免费版提示只能在国外使用 14 天，切换到与注册账号一致的国家节点登录一次即可重置时间窗口。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：iOS 客户端规则管理", relPath: "guides/ios/index.html" },
      { label: "教程：Android 分应用代理", relPath: "guides/android/index.html" }
    ]
  }),
  makeBlog({
    slug: "twitch-live-low-latency",
    category: "流媒体与出海场景",
    h1: "Twitch 海外直播卡顿缓冲？看懂直连延迟与节点带宽分配",
    title: "Twitch 海外直播卡顿缓冲原因与节点选择",
    description: "剖析 Twitch 直播流媒体相比点播视频更容易卡顿的网络机理，给出挑选节点与降低缓冲的实用方案。",
    summary: "YouTube 4K 能秒开，为什么看 Twitch 1080P60 直播却一直转圈？",
    keywords: "Twitch卡顿 直播缓冲 机场带宽",
    directAnswer: "YouTube 等点播平台可以提前预缓冲未来几十秒视频，而 Twitch 低延迟直播几乎没有预缓冲余地，一旦代理链路出现 1–2 秒微抖动或单线程突发拥塞，画面就会立刻停顿转圈；选节点应优先考虑亚太近距离专线（如日本/新加坡/香港）并关闭低延迟模式测试。",
    sections: [
      {
        id: "live-vs-vod",
        heading: "1. 直播与点播的抗抖动差距",
        html: "<p>点播可以靠客户端缓存对抗短暂波动；实时直播数据刚生成就发出，任何重传延迟超过 1 秒都会直接卡在观众屏幕上。</p>"
      },
      {
        id: "twitch-fix",
        heading: "2. 实操缓解办法",
        html: "<ul><li>在 Twitch 播放器齿轮设置关闭「低延迟模式（Low Latency）」，换取稍大缓冲窗口。</li><li>优先使用带宽充裕且晚高峰丢包极低的 IPLC/IEPL 专线节点。</li></ul>"
      }
    ],
    relatedLinks: [
      { label: "专题：高端专线机场推荐", relPath: "recommend/premium/index.html" },
      { label: "文章：单线程 vs 多线程测速", relPath: "blog/single-thread-vs-multi-thread/index.html" }
    ]
  })
];

export function getBlogPart1Configs(): { configs: ArticleConfig[]; metas: BlogMeta[] } {
  return {
    configs: PART1_ITEMS.map((item) => item.cfg),
    metas: PART1_ITEMS.map((item) => item.meta)
  };
}

export function getBlogPart1Pages(): { pages: PageDef[]; metas: BlogMeta[] } {
  return {
    pages: PART1_ITEMS.map((item) => buildArticlePage(item.cfg)),
    metas: PART1_ITEMS.map((item) => item.meta)
  };
}
