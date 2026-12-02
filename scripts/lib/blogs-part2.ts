import { ArticleConfig, buildArticlePage } from "./article-builder.js";
import { BlogMeta } from "./blogs-part1.js";
import { PageDef, UPDATED_DATE, escapeHtml, renderBreadcrumbHtml } from "./site-config.js";

export const EXISTING_5_BLOGS_META: BlogMeta[] = [
  {
    slug: "how-to-choose-airport",
    title: "VPN 机场选择全指南：购买前必查的 7 项客观指标",
    summary: "从月付试错、线路架构、协议兼容到售后渠道的完整核查清单。",
    category: "选购与避坑"
  },
  {
    slug: "airport-nodes-explained",
    title: "机场节点地区与线路类型全解析：如何匹配延迟与用途",
    summary: "香港、日本、新加坡、台湾、美国与欧洲节点的延迟和用途差异。",
    category: "协议与网络原理"
  },
  {
    slug: "value-per-gb-guide",
    title: "如何计算机场真实性价比：每 GB 单价与倍率折算公式",
    summary: "拆解流量倍率、月付年付折算与不限时流量包的真实单价计算。",
    category: "选购与避坑"
  },
  {
    slug: "vpn-vs-airport",
    title: "VPN 与机场分流代理的核心差异与选择建议",
    summary: "传统商业 VPN 与分流订阅机场在协议栈、分流灵活度与延迟上的本质对比。",
    category: "选购与避坑"
  },
  {
    slug: "avoid-airport-scams",
    title: "机场避坑指南：购前核查清单与低风险付费策略",
    summary: "识别永久套餐噱头、高风险促销信号并做好账号与订阅隔离。",
    category: "选购与避坑"
  }
];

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

const PART2_ITEMS: BlogItem[] = [
  // === Category 4 (Part 2 - 7篇) ===
  makeBlog({
    slug: "foreign-payment-paypal-stripe",
    category: "流媒体与出海场景",
    h1: "登录 PayPal、Wise 或海外银行时切忌频繁跳 IP 的风控常识",
    title: "PayPal、Wise 与海外银行登录防风控节点注意",
    description: "解释金融支付类网站在代理环境下的风控逻辑：为什么不要开着自动切换节点登录海外银行与 PayPal。",
    summary: "刚切完节点就登录 PayPal 或 Wise，极易触发冻结验证。",
    keywords: "PayPal风控 Wise代理 海外银行 防跳IP",
    directAnswer: "金融与支付类网站（PayPal、Wise、Stripe、海外网银）对 IP 地理跳变极度敏感；登录前务必将策略组切为与账号注册地区一致的固定单节点（优先高质量美国/新加坡/香港节点），切勿开启自动测速频繁换线。",
    sections: [
      {
        id: "fin-risk",
        heading: "1. 触发金融账号临时风控的三大误区",
        html: "<ul><li>同一小时内从香港节点切到美国节点再切到英国节点操作转账。</li><li>使用高复用低价共享出口重复错误密码登录。</li><li>WebRTC 或浏览器时区与出口所在地差距过大。</li></ul>"
      },
      {
        id: "fin-safe",
        heading: "2. 稳妥操作建议",
        html: "<p>如非必须走代理的国际卡账单查询，优先使用本地原生网络（直连）；必须走代理访问海外金融后台时，固定单节点并关闭多标签频繁切换。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：共享 IP 与独享住宅 IP", relPath: "blog/shared-vs-dedicated-ip/index.html" },
      { label: "文章：WebRTC 真实 IP 排查", relPath: "blog/webrtc-ip-leak/index.html" }
    ]
  }),
  makeBlog({
    slug: "apple-id-us-region-tips",
    category: "流媒体与出海场景",
    h1: "注册与维护美区 Apple ID 时的节点地区与支付环境注意要点",
    title: "美区 Apple ID 注册与长期维护网络环境注意",
    description: "说明获取正版 Shadowrocket/Stash 所需外区 Apple ID 在注册、验证与日常登录时的网络合规注意。",
    summary: "用美区 Apple ID 下载正版 iOS 工具时，节点稳定比什么都重要。",
    keywords: "美区Apple ID Shadowrocket下载 节点环境",
    directAnswer: "注册与购买 App 时，确保代理已固定在美国节点（避开香港），使用本人真实独立邮箱与手机号（支持中国大陆手机号绑定双重验证），切勿购买来源不明的成品黑号或登录他人共享 iCloud。",
    sections: [
      {
        id: "reg-clean",
        heading: "1. 严禁把他人账号登录到系统 iCloud",
        html: "<p>如果仅需下载已购正版代理客户端，只应在「App Store」商店内切换个人注册的外区账号，手机「设置」最顶部的个人 iCloud 务必始终保留你自己的主力账号。</p>"
      },
      {
        id: "us-node-tip",
        heading: "2. 美区节点选择建议",
        html: "<p>美国节点优先选择延迟稳定、风控较低的常规西海岸落地，注册期间避免中途断线换节点。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：iOS 客户端完整入门", relPath: "guides/ios/index.html" },
      { label: "文章：PayPal 与海外支付风控", relPath: "blog/foreign-payment-paypal-stripe/index.html" }
    ]
  }),
  makeBlog({
    slug: "steam-epic-store-routing",
    category: "流媒体与出海场景",
    h1: "Steam 社区访问 vs 游戏本体下载：避免游戏更新跑光机场流量",
    title: "Steam 社区代理与游戏大文件下载分流教程思路",
    description: "教你区分 Steam 商店/社区页面与 Steam 内容下载 CDN，防止几十 GB 游戏更新瞬间掏空月付套餐。",
    summary: "只是想逛 Steam 创意工坊和社区，千万别把游戏本体下载也塞进机场！",
    keywords: "Steam社区代理 Steam下载分流 防止耗光流量",
    directAnswer: "标准 Clash / Sing-box 规则集已将 Steam 商店/社区（`steamcommunity.com`）设为代理，而把实际下载游戏安装包的国内缓存节点（`steamcontent.com` / `dl.steam.clngaa.com`）设为 `DIRECT` 直连，既能流畅看评论区又能跑满本地千兆下游戏。",
    sections: [
      {
        id: "steam-split",
        heading: "1. 误把下载走代理的后果",
        html: "<p>如今一款主流 3A 游戏动辄 80–120GB，一旦全局模式开启状态下点了 Steam 更新，一个晚上就能直接清零 100GB 月付套餐。</p>"
      },
      {
        id: "steam-check",
        heading: "2. 下载前 5 秒自检",
        html: "<p>在开始大型游戏更新前，确认代理处于 Rule 模式且查看 Clash「连接」列表里 `steamcontent` 命中的是 `DIRECT`。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：主机与 Steam 共享代理", relPath: "guides/steam-console-proxy/index.html" },
      { label: "文章：流量一天跑光 50GB 排查", relPath: "blog/monthly-traffic-audit-tips/index.html" }
    ]
  }),
  makeBlog({
    slug: "switch-ps5-nat-type",
    category: "流媒体与出海场景",
    h1: "主机联机加速与机场代理的本质区别：NAT 类型与 UDP 转发说明",
    title: "主机游戏联机加速与普通机场代理的区别（NAT/UDP）",
    description: "解答为什么 Switch/PS5/Xbox 下载更新与打 PVP 联机用传统机场效果有限，科普游戏加速器与普通机场的架构区别。",
    summary: "机场能帮你打开 eShop，但为什么打动作网游还是选专业游戏加速器更稳？",
    keywords: "Switch联机 PS5 NAT类型 UDP转发 机场打游戏",
    directAnswer: "常规机场专为 HTTP/HTTPS 网页与 TCP 视频吞吐优化，部分节点对 NAT 类型（Full Cone NAT1）与高频小包 UDP 路由未做专门游戏映射；浏览商店和轻度联机可用机场局域网共享或专线，但硬核动作/FPS 联机仍建议搭配专用游戏加速器。",
    sections: [
      {
        id: "nat-diff",
        heading: "1. NAT A/B 与 UDP 对联机的重要性",
        html: "<p>主机 P2P 联机需要严格的 Full Cone NAT 穿透，若代理出口只支持受限 NAT 或丢弃部分 UDP 端口，联机房间就会提示 NAT D/F 匹配失败。</p>"
      },
      {
        id: "hybrid-way",
        heading: "2. 兼顾成本的混合用法",
        html: "<p>下载商店或验证跨区账号用机场代理临时辅助；高频联机对战再开单月游戏加速器。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：主机共享电脑代理", relPath: "guides/steam-console-proxy/index.html" },
      { label: "文章：Hysteria2 UDP 协议解析", relPath: "blog/hysteria2-udp-qos/index.html" }
    ]
  }),
  makeBlog({
    slug: "telegram-mtproto-vs-proxy",
    category: "流媒体与出海场景",
    h1: "Telegram 收发媒体图片加载慢？客户端内置代理与规则分流对比",
    title: "Telegram 图片加载慢优化：内置代理与分流对比",
    description: "解决 Telegram 电脑端和手机端文字秒发但图片、语音、视频文件转圈加载极慢的问题。",
    summary: "文字消息毫秒到达，下载一个 5MB 视频却转圈半天？排查 DC 节点与本地端口。",
    keywords: "Telegram加载慢 TG内置代理 DC数据中心 Clash规则",
    directAnswer: "Telegram 不同地区账号与群组媒体文件存放在全球 5 个独立 DC（如新加坡 DC5、阿姆斯特丹 DC4、迈阿密 DC1）；同时确保桌面端开启系统代理/TUN（或填入本地 SOCKS5 端口），并挑选大带宽亚太/欧美均衡节点即可提速。",
    sections: [
      {
        id: "tg-dc",
        heading: "1. 为什么不同群组下载速度差别很大",
        html: "<p>亚洲用户新建号多在新加坡 DC5，若你连了美国节点去拉新加坡 DC5 媒体就会绕地球两圈；而连香港/新加坡低延迟节点访问欧美群组（DC1/DC4）则需要看机场国际出海带宽。</p>"
      },
      {
        id: "tg-port",
        heading: "2. 桌面端直接绑定本地端口",
        html: "<p>在 Telegram 设置 → 高级 → 连接类型中填入 <code>127.0.0.1</code> 与本地代理端口（SOCKS5 或 HTTP），比仅靠系统全局代理更稳定。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：浏览器能上 App 连不上", relPath: "blog/browser-can-open-app-cant/index.html" },
      { label: "教程：Clash Verge TUN 模式", relPath: "guides/clash-verge-rev-tun/index.html" }
    ]
  }),
  makeBlog({
    slug: "x-twitter-media-loading",
    category: "流媒体与出海场景",
    h1: "X（Twitter）视频加载缓慢与 CDN 节点匹配排查",
    title: "X（Twitter）图片视频加载慢的 CDN 分流排查",
    description: "排查 X（原 Twitter）时间线文字刷新正常但图片与短视频一直模糊或转圈的规则分流遗漏问题。",
    summary: "文字刷出来了图片却半天不加载？检查 twimg.com CDN 规则是否同步。",
    keywords: "Twitter视频慢 X图片加载慢 twimg分流",
    directAnswer: "X 主站域名 `x.com` 与图片视频媒体资源 `pbs.twimg.com` / `video.twimg.com` 属于不同 CDN 域；确保规则集包含完整的 `GEOSITE,twitter` 并使用香港/日本/新加坡等高带宽低延迟节点即可流畅加载。",
    sections: [
      {
        id: "x-cdn",
        heading: "1. 漏掉媒体 CDN 域名的症状",
        html: "<p>如果仅手动加了 <code>x.com</code> 而未匹配 <code>twimg.com</code>，媒体资源就会尝试直连超时。</p>"
      },
      {
        id: "x-quic",
        heading: "2. 浏览器 QUIC 冲突补充排查",
        html: "<p>Chrome/Edge 访问部分 CDN 时若遇偶发重置，可尝试禁用浏览器实验性 QUIC（详见 <a href=\"../../blog/chrome-quic-disable-fix/index.html\">Chrome QUIC 排查</a>）。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：Chrome QUIC 冲突排查", relPath: "blog/chrome-quic-disable-fix/index.html" },
      { label: "教程：规则集更新维护", relPath: "blog/clash-rule-providers-update/index.html" }
    ]
  }),
  makeBlog({
    slug: "reddit-quora-forum-browsing",
    category: "流媒体与出海场景",
    h1: "轻度图文资讯浏览（Reddit/Quora/Medium）如何用最低预算满足",
    title: "轻度图文资讯浏览的最低预算机场搭配指南",
    description: "面向仅浏览技术论坛、Reddit、Medium 与维基百科的用户，推荐如何用极低月付预算或不限时包获得流畅体验。",
    summary: "每天只刷几十分钟技术博客和论坛，根本不需要买高价大流量套餐。",
    keywords: "轻度机场推荐 低预算梯子 Reddit代理 便宜机场",
    directAnswer: "纯图文论坛与技术文档浏览每小时仅消耗 20–50MB，一个月通常不到 15GB；只需选择纯月付 ¥4.9–¥8 档（如飞V ¥4.9/100GB、微风网络 ¥8/200GB）或飞V ¥29 不限时包即可轻松覆盖全月使用。",
    sections: [
      {
        id: "light-math",
        heading: "1. 算算图文党真实月消耗",
        html: "<p>按每天浏览 1 小时图文资讯（约 40MB）计算，30 天累计才 1.2GB 左右；哪怕加上偶尔看几段嵌入短视频，每月也极少超过 15GB。</p>"
      },
      {
        id: "reddit-tip",
        heading: "2. 访问 Reddit 偶发拦截提醒",
        html: "<p>Reddit 未登录状态下对部分数据中心 IP 会弹出限流提示，注册登录一个普通账号后再浏览通常会顺畅许多。</p>"
      }
    ],
    relatedLinks: [
      { label: "对比：飞V vs 微风网络入门档", relPath: "blog/entry-tier-breezenet-vs-feiv/index.html" },
      { label: "专题：低预算机场选择", relPath: "recommend/budget/index.html" }
    ]
  }),

  // === Category 5: 14 家收录品牌选型与场景深度对照 (15篇) ===
  makeBlog({
    slug: "entry-tier-breezenet-vs-feiv",
    category: "品牌对比与选型",
    h1: "10 元以内纯月付对比：微风网络 Breezenet（¥8/200GB）与飞V（¥4.9/100GB）怎么选",
    title: "10元以内纯月付横评：微风网络 vs 飞V",
    description: "对比微风网络 Breezenet 与飞V两款 10 元以内纯月付入门方案在价格、流量、线路定位、协议与并发设备上的具体差异。",
    summary: "预算严格控制在 10 元/月以内，微风网络 ¥8 档和飞V ¥4.9 档该选哪一个？",
    keywords: "微风网络 Breezenet 飞V 便宜月付机场对比",
    directAnswer: "微风网络 Breezenet 月付 ¥8 起提供 200GB 流量并标注 IEPL/IPLC 专线及 VLESS 协议（4 台设备），适合兼顾流媒体与低单价的用户；飞V 月付仅 ¥4.9 起提供 100GB（3 台设备）且另设 ¥29/200GB 不限时包，更适合极低预算尝鲜或应急备用。",
    sections: [
      {
        id: "side-by-side",
        heading: "1. 核心提取参数对照",
        html: "<ul><li><strong>微风网络 Breezenet：</strong>月付 ¥8/200GB（约 ¥0.040/GB），500Mbps 端口，4 台并发，支持 VLESS / SS / Trojan，覆盖英美日新港台。</li><li><strong>飞V：</strong>月付 ¥4.9/100GB（约 ¥0.049/GB），300Mbps 端口，3 台并发，支持 Trojan / V2Ray，覆盖美日新港台，另有 ¥29/200GB 不限时档。</li></ul>"
      },
      {
        id: "verdict-pick",
        heading: "2. 选购建议",
        html: "<p>看重更高月流量、需要 VLESS 与欧洲（英国）节点的选 <a href=\"../../airport/breezenet/index.html\">微风网络 Breezenet</a>；仅需最低试错门槛或购买不限时备用流量的选 <a href=\"../../airport/feiv/index.html\">飞V</a>。</p>"
      }
    ],
    relatedLinks: [
      { label: "档案：微风网络 Breezenet", relPath: "airport/breezenet/index.html" },
      { label: "档案：飞V", relPath: "airport/feiv/index.html" }
    ]
  }),
  makeBlog({
    slug: "annual-value-feimaoyun-vs-firefly",
    category: "品牌对比与选型",
    h1: "年付折算低门槛对比：飞猫云与萤火虫（Firefly）月付及年付结构分析",
    title: "飞猫云 vs 萤火虫（Firefly）：月付及年付折算对比",
    description: "深入对比飞猫云与萤火虫两家同时提供「低价年付折算」与「¥16 标准月付」的品牌在流量、协议与适用场景上的差别。",
    summary: "同样标榜年付折算 7–8 元/月、纯月付都是 ¥16，飞猫云和萤火虫差在哪里？",
    keywords: "飞猫云 萤火虫 Firefly 年付折算机场对比",
    directAnswer: "按月付基准来看，飞猫云 ¥16/月提供 350GB（约 ¥0.046/GB，含韩国节点与 SS/V2Ray/Trojan），流量额度是萤火虫同价月付（¥16/160GB，VLESS/Trojan）的两倍以上；但若偏好 VLESS 协议且仅轻中度使用，萤火虫仍结构清晰。",
    sections: [
      {
        id: "cycle-clarity",
        heading: "1. 务必先分清年付折算与纯月付",
        html: "<p>飞猫云的 ¥7/月（150GB）与萤火虫的 ¥8/月（60GB）均属于<strong>年付折算月均价</strong>；首次试用均建议先购两者的 ¥16 月付版验证当地宽带稳定性。</p>"
      },
      {
        id: "diff-points",
        heading: "2. 协议与地区差异",
        html: "<p>飞猫云额外覆盖韩国节点且主打 IEPL/IPLC 与优质中转混合调度；萤火虫主打 VLESS/Trojan 轻量稳定传输，设备上限为 3–5 台。</p>"
      }
    ],
    relatedLinks: [
      { label: "档案：飞猫云", relPath: "airport/feimaoyun/index.html" },
      { label: "档案：萤火虫（Firefly）", relPath: "airport/firefly/index.html" }
    ]
  }),
  makeBlog({
    slug: "20-yuan-tier-comparison",
    category: "品牌对比与选型",
    h1: "¥20/月主力档横评：暮光网络、跨界、全球云、灵动云与无忧（¥19）差异解析",
    title: "20元月付档机场横评：暮光/跨界/全球云/灵动云/无忧",
    description: "对比 5 家集中在 ¥19–¥20/月价位的品牌：从线路架构（IPLC vs 专线 vs 优化中转）、流量（100GB vs 120GB）到协议支持。",
    summary: "同样花 20 块左右买一个月付套餐，这 5 个品牌在流量与协议上差在哪？",
    keywords: "暮光网络 跨界 全球云 灵动云 无忧 20元机场对比",
    directAnswer: "在 ¥19–¥20 经典月付区间中：暮光网络（VLESS/SS）、跨界（全专线 SS/Trojan）与全球云（中转优化 VLESS/Trojan）均给到 120GB/月；无忧以 ¥19/100GB 主打纯 IPLC 内网专线；灵动云以 ¥20/100GB 主打简单均衡的 Trojan/SS。",
    sections: [
      {
        id: "tier-table",
        heading: "1. 五家 ¥19–¥20 入门档参数速览",
        html: "<div class=\"table-wrap\"><table><thead><tr><th>品牌</th><th>月付起步</th><th>流量</th><th>定位与协议</th></tr></thead><tbody><tr><td>无忧</td><td>¥19</td><td>100 GB</td><td>IPLC 内网专线（SS / V2Ray）</td></tr><tr><td>暮光网络</td><td>¥20</td><td>120 GB</td><td>专线节点（VLESS / SS，含德国）</td></tr><tr><td>跨界</td><td>¥20</td><td>120 GB</td><td>全专线架构（SS / Trojan，含英国）</td></tr><tr><td>全球云</td><td>¥20</td><td>120 GB</td><td>深度优化中转（VLESS / Trojan）</td></tr><tr><td>灵动云</td><td>¥20</td><td>100 GB</td><td>优化节点（Trojan / SS）</td></tr></tbody></table></div>"
      },
      {
        id: "how-decide",
        heading: "2. 一句话筛选思路",
        html: "<p>需要 VLESS 可优先看暮光网络或全球云；需要欧洲（英/德）节点看跨界或暮光；看重 IPLC 标签低门槛体验可看无忧。</p>"
      }
    ],
    relatedLinks: [
      { label: "工具：把这几家加入横向对比", relPath: "compare/index.html" },
      { label: "排行：综合排行榜", relPath: "ranking/overall/index.html" }
    ]
  }),
  makeBlog({
    slug: "iepl-iplc-24-25-tier",
    category: "品牌对比与选型",
    h1: "¥24–¥25 专线档横评：隐形人、闪跃 FlashLeap、灵猫与梯子云 LadderCloud 对比",
    title: "24-25元专线机场横评：隐形人/闪跃/灵猫/梯子云",
    description: "全面对比四款定价在 ¥24–¥25/月的中坚专线档品牌：流量（125–150GB）、并发数（4–8 台）与协议差异。",
    summary: "月预算 25 元左右想上车专线主力机场，这四家怎么挑最合适？",
    keywords: "隐形人 闪跃 FlashLeap 灵猫 梯子云 LadderCloud",
    directAnswer: "四家入门月付极为接近但侧重点不同：隐形人（¥24/144GB）支持 5–8 台设备并引入 Hysteria2 及韩国节点；闪跃 FlashLeap（¥24/150GB）主打 IPLC 纯专线与 SS/Trojan/V2Ray；灵猫（¥25/150GB）同样主打 IPLC 专线并覆盖英国；梯子云 LadderCloud（¥25/125GB）高阶档最高可达 500GB 弹性流量。",
    sections: [
      {
        id: "compare-4",
        heading: "1. 四家核心差异点",
        html: "<ul><li><strong>并发上限：</strong>隐形人基础 5 台、主力档高达 8 台设备，其余三家为 4–6 台。</li><li><strong>地区覆盖：</strong>隐形人含韩国与英国；灵猫、梯子云含英国；闪跃聚焦港台日新美五大核心区。</li><li><strong>协议栈：</strong>隐形人额外支持 Hysteria2，梯子云与闪跃支持 Shadowsocks/Trojan/V2Ray。</li></ul>"
      },
      {
        id: "pick-advice",
        heading: "2. 推荐匹配场景",
        html: "<p>多设备或需要韩区 AI/流媒体的可重点看隐形人；专攻港台日新美纯专线的看闪跃 FlashLeap 或灵猫；后续可能升级 350–500GB 大流量的看梯子云。</p>"
      }
    ],
    relatedLinks: [
      { label: "档案：隐形人", relPath: "airport/yinxingren/index.html" },
      { label: "档案：闪跃 FlashLeap", relPath: "airport/flashleap/index.html" }
    ]
  }),
  makeBlog({
    slug: "high-end-wavenet-vs-yinxingren",
    category: "品牌对比与选型",
    h1: "多设备与进阶专线对比：浪网 WaveNet（8 台）与隐形人（8 台）适用人群",
    title: "浪网 WaveNet vs 隐形人：8 台多设备专线对比",
    description: "对比收录品牌中均支持高达 5–8 台设备并发的两家专线/优化产品——浪网 WaveNet 与隐形人的价格、协议与地区差别。",
    summary: "手机、电脑、平板加软路由设备多，隐形人和浪网 WaveNet 怎么选？",
    keywords: "浪网 WaveNet 隐形人 8台设备专线机场",
    directAnswer: "隐形人起步更亲民（¥24/144GB，主力版 ¥48/350GB），支持 SS/Trojan/Hysteria2 并含韩国节点；浪网 WaveNet（¥30/150GB，旗舰版 ¥58/360GB）主打自研客户端优化线路与 VLESS/Trojan 并覆盖德国节点，均适合高并发中高端用户。",
    sections: [
      {
        id: "device-need",
        heading: "1. 5–8 台并发设备的实际价值",
        html: "<p>当你同时拥有主力电脑、备用笔电、工作手机、私人手机与平板时，4 台上限经常在切网时触发提醒；5–8 台宽松并发能减少日常管理麻烦。</p>"
      },
      {
        id: "proto-region",
        heading: "2. 协议与欧亚地区取舍",
        html: "<p>需要德国节点或偏爱 VLESS 协议的可选 <a href=\"../../airport/wavenet/index.html\">浪网 WaveNet</a>；需要韩国节点或预算更看重每 GB 成本的可选 <a href=\"../../airport/yinxingren/index.html\">隐形人</a>。</p>"
      }
    ],
    relatedLinks: [
      { label: "档案：浪网 WaveNet", relPath: "airport/wavenet/index.html" },
      { label: "档案：隐形人", relPath: "airport/yinxingren/index.html" }
    ]
  }),
  makeBlog({
    slug: "large-traffic-plans-compare",
    category: "品牌对比与选型",
    h1: "大流量追剧与下载对比：微风 500GB、闪跃/浪网 360GB、飞猫云/隐形人/灵猫/梯子云 350GB",
    title: "大流量机场套餐横评：350GB–500GB 月付方案对比",
    description: "盘点 14 家品牌中月度流量达到 300GB–500GB 的高阶月付套餐，按价格、端口带宽与每 GB 单价进行汇总对比。",
    summary: "4K 追剧或大模型权重下载消耗大？盘点 300GB 以上月付大包性价比。",
    keywords: "大流量机场 500GB套餐 350GB月付 4K追剧机场",
    directAnswer: "大流量月付中，微风网络进阶版以 ¥18/500GB 保持极低单价（1000Mbps 端口）；飞猫云畅享月付版 ¥16/350GB 同样价格极低；若明确追求 IPLC/IEPL 纯专线或自研优化大流量，可选择闪跃（¥46/360GB）、隐形人（¥48/350GB）、灵猫（¥48/350GB）、梯子云（¥48/350GB–500GB）或浪网（¥58/360GB）。",
    sections: [
      {
        id: "high-vol-table",
        heading: "1. 300GB 以上大流量档位对比",
        html: "<div class=\"table-wrap\"><table><thead><tr><th>品牌套餐</th><th>月付价格</th><th>月度流量</th><th>端口上限</th></tr></thead><tbody><tr><td>飞猫云 · 畅享月付版</td><td>¥16</td><td>350 GB</td><td>800 Mbps</td></tr><tr><td>微风网络 · 进阶版</td><td>¥18</td><td>500 GB</td><td>1000 Mbps</td></tr><tr><td>暮光/全球云 · 进阶版</td><td>¥38</td><td>300 GB</td><td>800 Mbps</td></tr><tr><td>跨界 · 旗舰版</td><td>¥42</td><td>320 GB</td><td>1000 Mbps</td></tr><tr><td>闪跃 · 纯专线进阶版</td><td>¥46</td><td>360 GB</td><td>1000 Mbps</td></tr><tr><td>隐形人/灵猫/梯子云高阶档</td><td>¥48</td><td>350 GB</td><td>1000 Mbps</td></tr><tr><td>浪网 WaveNet · 旗舰版</td><td>¥58</td><td>360 GB</td><td>1000 Mbps</td></tr></tbody></table></div>"
      },
      {
        id: "note-mult",
        heading: "2. 大流量下单提醒",
        html: "<p>大流量档位若搭配高倍率节点仍会打折消耗，使用前记得核查常用地区节点倍率是否为 1x。</p>"
      }
    ],
    relatedLinks: [
      { label: "排行：性价比每 GB 排行", relPath: "ranking/value/index.html" },
      { label: "文章：YouTube 4K 流量换算", relPath: "blog/youtube-4k-bitrate-traffic/index.html" }
    ]
  }),
  makeBlog({
    slug: "vless-airports-summary",
    category: "品牌对比与选型",
    h1: "支持 VLESS 协议的机场盘点：微风、暮光、萤火虫、浪网、全球云对比",
    title: "支持 VLESS 协议机场盘点：5 家品牌参数对比",
    description: "专门梳理 14 家收录品牌中明确支持 VLESS 现代轻量协议的 5 家产品，对比各自价格、流量与配搭协议。",
    summary: "习惯用 Xray / Mihomo / Sing-box 跑 VLESS 协议？这 5 家品牌明确支持。",
    keywords: "VLESS机场 微风网络 暮光网络 萤火虫 浪网 全球云",
    directAnswer: "在已收录的 14 个品牌中，微风网络 Breezenet、暮光网络、萤火虫（Firefly）、浪网 WaveNet 与全球云共 5 家明确支持 VLESS 协议，价格覆盖 ¥8–¥30 起步区间，导入订阅前需确认使用较新版 Mihomo/Sing-box/Shadowrocket 内核。",
    sections: [
      {
        id: "vless-list",
        heading: "1. 5 家支持 VLESS 品牌速查",
        html: "<ul><li><strong>微风网络 Breezenet：</strong>¥8/月起（200GB），VLESS + SS + Trojan。</li><li><strong>萤火虫（Firefly）：</strong>月付 ¥16/160GB（年付折算 ¥8/60GB），VLESS + Trojan。</li><li><strong>暮光网络：</strong>¥20/月起（120GB），VLESS + SS。</li><li><strong>全球云：</strong>¥20/月起（120GB），VLESS + Trojan。</li><li><strong>浪网 WaveNet：</strong>¥30/月起（150GB），VLESS + Trojan。</li></ul>"
      },
      {
        id: "vless-client",
        heading: "2. 老旧客户端兼容性注意",
        html: "<p>如果你还在使用几年前停止更新的原版 Clash for Windows，无法解析 VLESS 节点，请按教程更换 Clash Verge Rev 或 Mihomo Party。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：VLESS + Reality 原理", relPath: "blog/vless-reality-deep-dive/index.html" },
      { label: "教程：Windows 客户端更新", relPath: "guides/windows/index.html" }
    ]
  }),
  makeBlog({
    slug: "hysteria2-and-multi-protocol",
    category: "品牌对比与选型",
    h1: "兼顾多种抗干扰协议的机场怎么选：从 Shadowsocks/Trojan 到 Hysteria2",
    title: "多协议容灾机场怎么选：SS/Trojan/VLESS/Hysteria2 搭配",
    description: "说明为什么同时提供 2–3 种以上传输协议的机场在复杂网络波动下更具容错弹性。",
    summary: "单协议节点一旦遇地区临时阻断容易全军覆没，多协议混用更稳妥。",
    keywords: "多协议机场 Hysteria2 隐形人 微风网络 闪跃 梯子云",
    directAnswer: "同时提供 TCP 类协议（Shadowsocks / Trojan / VLESS）与 UDP 类协议（如 Hysteria2）的服务，能在运营商针对某一协议特征限速时迅速切到另一种协议。例如隐形人同时提供 SS/Trojan/Hysteria2，微风提供 VLESS/SS/Trojan，飞猫云/闪跃/梯子云提供 SS/V2Ray/Trojan。",
    sections: [
      {
        id: "why-multi",
        heading: "1. 协议多样性的容灾价值",
        html: "<p>不同省份宽带、校园网与公司内网对 TCP TLS 与 UDP QUIC 的友好度差异很大，多协议节点组相当于多了一层通信通道保险。</p>"
      },
      {
        id: "client-tip",
        heading: "2. 推荐兼容全协议的客户端",
        html: "<p>Windows/macOS 使用 Clash Verge Rev 或 Mihomo Party，Android 使用 Clash Meta 或 Nekobox，iOS 使用 Shadowrocket 或 Stash。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：Hysteria2 与 UDP QoS", relPath: "blog/hysteria2-udp-qos/index.html" },
      { label: "词条：常见代理协议对比", relPath: "glossary/proxy-protocols/index.html" }
    ]
  }),
  makeBlog({
    slug: "korea-node-airports",
    category: "品牌对比与选型",
    h1: "需要韩国节点的场景：飞猫云、隐形人等含韩区覆盖品牌参数说明",
    title: "含韩国节点的机场对比：飞猫云与隐形人参数解析",
    description: "聚焦需要韩国首尔节点（韩服游戏、韩区流媒体或特定业务）的用户，对比收录品牌中覆盖韩国地区的选项。",
    summary: "不是所有机场都配韩国节点，盘点明确包含韩国地区的收录品牌。",
    keywords: "韩国节点机场 飞猫云 隐形人 韩区流媒体",
    directAnswer: "在 14 个收录品牌中，明确标注覆盖韩国地区的是**飞猫云**（月付 ¥16/350GB，年付折算 ¥7/月·150GB）与**隐形人**（月付 ¥24/144GB，IEPL 纯专线）。低预算看飞猫云，追求纯专线多并发看隐形人。",
    sections: [
      {
        id: "kr-use",
        heading: "1. 韩国节点的典型用途",
        html: "<p>包括韩国本土流媒体（Wavve/TVING/Netflix 韩区）、部分日韩服游戏登录以及特定东北亚低延迟中继需求。</p>"
      },
      {
        id: "kr-choice",
        heading: "2. 两家含韩区品牌定位差异",
        html: "<p>飞猫云适合需要较低月付成本和大流量的用户；隐形人适合需要纯 IEPL 专线及更高设备并发（5–8 台）的用户。</p>"
      }
    ],
    relatedLinks: [
      { label: "档案：飞猫云", relPath: "airport/feimaoyun/index.html" },
      { label: "档案：隐形人", relPath: "airport/yinxingren/index.html" }
    ]
  }),
  makeBlog({
    slug: "europe-node-airports",
    category: "品牌对比与选型",
    h1: "需要英国/德国节点的场景：微风、暮光、灵猫、跨界、隐形人、梯子云、浪网对比",
    title: "含英国与德国欧洲节点的机场品牌对比指南",
    description: "梳理 14 家品牌中覆盖英国或德国节点的 7 家服务，面向科研学术、欧洲跨境电商与英区流媒体需求。",
    summary: "查欧洲科研库、看 BBC iPlayer 或处理欧洲本地业务，哪些品牌有英/德节点？",
    keywords: "英国节点 德国节点 欧洲机场 微风 暮光 隐形人 浪网",
    directAnswer: "需要欧洲落地时，**暮光网络**覆盖德国，**微风网络、灵猫、跨界、梯子云**覆盖英国，而**隐形人**覆盖英国与韩国等多区，**浪网 WaveNet** 同时覆盖英国与德国双欧洲主力节点。",
    sections: [
      {
        id: "eu-list",
        heading: "1. 欧洲节点覆盖分布",
        html: "<ul><li><strong>同时含英国与德国：</strong>浪网 WaveNet（¥30/150GB 起）。</li><li><strong>含德国：</strong>暮光网络（¥20/120GB 起）。</li><li><strong>含英国：</strong>微风网络（¥8/200GB 起）、跨界（¥20/120GB 起）、隐形人（¥24/144GB 起）、灵猫（¥25/150GB 起）、梯子云（¥25/125GB 起）。</li></ul>"
      },
      {
        id: "eu-latency",
        heading: "2. 欧洲节点延迟预期管理",
        html: "<p>受限于亚欧物理光缆距离，国内访问英/德节点的常规延迟通常在 130–180ms 区间，属于正常物理规律，只要抖动平稳即可流畅打开网页与科研数据库。</p>"
      }
    ],
    relatedLinks: [
      { label: "工具：横向对比欧洲覆盖品牌", relPath: "compare/index.html" },
      { label: "文章：科研学术文献检索建议", relPath: "blog/academic-research-scholar/index.html" }
    ]
  }),
  makeBlog({
    slug: "budget-under-10-guide",
    category: "品牌对比与选型",
    h1: "月预算 10 元以下机场选购建议：低价下的期望管理与风险边界",
    title: "月预算10元以下机场选购建议与期望管理",
    description: "理性探讨月付 10 元以内的机场服务在高峰稳定、并发设备与售后上的现实边界，并给出可行选型建议。",
    summary: "10 块钱以下能买到靠谱机场吗？建立理性预期，选对月付入口。",
    keywords: "10元以下机场 便宜机场推荐 低预算梯子",
    directAnswer: "月付 10 元以内完全能买到满足日常查资料、轻度影音与 AI 检索的可用月付方案（如微风网络 ¥8/200GB、飞V ¥4.9/100GB）；但需要合理管理预期——避免指望它像高价专线那样在极端晚高峰全节点零波动且带无限并发。",
    sections: [
      {
        id: "realistic-exp",
        heading: "1. 低价月付应该看重什么",
        html: "<p>看重的是「单月可承受的极低试错成本」和「基本通用协议兼容性」。哪怕遇到晚高峰小幅波动，切换到日本或新加坡备用节点通常依然够用。</p>"
      },
      {
        id: "avoid-annual-trap",
        heading: "2. 预算少更不要轻易买陌生年付",
        html: "<p>预算本就紧张时，宁愿花 ¥4.9–¥8 按月买纯月付，也不要一次性掏出百元买未知商家多年套餐。</p>"
      }
    ],
    relatedLinks: [
      { label: "排行：低预算机场排行榜", relPath: "ranking/budget/index.html" },
      { label: "专题：低预算专题", relPath: "recommend/budget/index.html" }
    ]
  }),
  makeBlog({
    slug: "budget-20-to-30-guide",
    category: "品牌对比与选型",
    h1: "月预算 20–30 元区间机场选购：中转与入门 IPLC 专线如何取舍",
    title: "月预算20-30元机场选购：中转与入门专线取舍",
    description: "分析 20–30 元作为中文机场最主流价格带的产品分布，如何在 100GB–150GB 之间权衡线路等级与流量。",
    summary: "20 到 30 元是最核心的主力价位段，究竟该选大流量中转还是入门专线？",
    keywords: "20元机场 30元机场 主力机场选择 IPLC专线",
    directAnswer: "¥20–¥30 是体验跃迁最明显的区间：如果月用量在 100–150GB 内且重视办公/开发稳定，优先选标注 IEPL/IPLC 纯专线定位的品牌（如隐形人 ¥24/144GB、闪跃 ¥24/150GB、灵猫 ¥25/150GB、跨界 ¥20/120GB、无忧 ¥19/100GB）；如果偶有欧美日综合办公及 5–8 台设备需求，可考察浪网（¥30/150GB）。",
    sections: [
      {
        id: "tradeoff",
        heading: "1. 流量容量 vs 线路质量的平衡点",
        html: "<p>对于多数上班族和开发者来说，120–150GB/月已绰绰有余，把多余预算留在更稳的专线或中转架构上，日常体感的提升远大于白白多出 200GB 用不完的额度。</p>"
      },
      {
        id: "test-step",
        heading: "2. 下单验证顺序",
        html: "<p>先买 1 个月基础档测试你常用的 3 个地区（如港/日/美），跑顺了再决定是否升级高阶档位。</p>"
      }
    ],
    relatedLinks: [
      { label: "对比：20元档五家横评", relPath: "blog/20-yuan-tier-comparison/index.html" },
      { label: "对比：24-25元专线四家横评", relPath: "blog/iepl-iplc-24-25-tier/index.html" }
    ]
  }),
  makeBlog({
    slug: "multi-device-8-slots-guide",
    category: "品牌对比与选型",
    h1: "5–8 台多设备家庭与工作室选机场指南（隐形人、浪网及 6 台档位对比）",
    title: "多设备家庭与工作室选机场指南（5–8 台并发）",
    description: "梳理 14 家品牌在多设备并发上的档位分布，指导拥有多部手机、电脑、平板与电视的家庭选出不会误封号的方案。",
    summary: "家里设备加起来超过 5 台？别买仅限 3 台设备的入门档。",
    keywords: "多设备机场 8台设备 家庭共享机场 隐形人 浪网",
    directAnswer: "多设备用户若希望单账号同时挂电脑、手机、平板与外网办公，建议直接关注并发上限达 5–8 台的方案（隐形人 ¥24 起 5 台/主力 8 台、浪网 WaveNet ¥30 起 5 台/旗舰 8 台），或选用支持 6 台并发的进阶/旗舰档位。",
    sections: [
      {
        id: "count-devices",
        heading: "1. 盘点你真正会同时在线的公网 IP 数",
        html: "<p>家里同一路由器 Wi-Fi 下的设备共享同一个出口 IP；但出门在外的 5G 手机、公司电脑与家里的电视如果同时挂代理，就会产生 3 个并发 IP 记录。</p>"
      },
      {
        id: "slots-map",
        heading: "2. 并发档位推荐参考",
        html: "<p>4 台以内看各大品牌入门月付；6 台常用看微风进阶版、飞猫云畅享版、无忧进阶版、闪跃进阶版等；5–8 台重度多端重点看 <a href=\"../../airport/yinxingren/index.html\">隐形人</a> 与 <a href=\"../../airport/wavenet/index.html\">浪网 WaveNet</a>。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：设备限制与 IP 检测原理", relPath: "blog/multi-device-concurrency/index.html" },
      { label: "对比：浪网 vs 隐形人", relPath: "blog/high-end-wavenet-vs-yinxingren/index.html" }
    ]
  }),
  makeBlog({
    slug: "backup-payg-feiv-analysis",
    category: "品牌对比与选型",
    h1: "飞V ¥29/200GB 不限时流量包深度分析：作为第二备用线路值不值",
    title: "飞V 29元/200GB 不限时包分析：备用线路值不值",
    description: "评估飞V 提供的不限时海量版（¥29 / 200GB 永不清零）在单位成本、应急容灾场景下的实际性价比与注意事项。",
    summary: "主力专线万一维护怎么办？29 元买 200GB 不限时备用包划算吗？",
    keywords: "飞V 不限时流量包 备用机场 流量不清零",
    directAnswer: "折算单价仅约 ¥0.145/GB 且不按月清零，飞V 这款 ¥29/200GB 不限时流量包非常适合作为主力机场之外的第二条热备订阅——平时主力正常时不怎么耗费它，关键时刻能立即顶上救急。",
    sections: [
      {
        id: "payg-calc",
        heading: "1. 备用成本精细拆解",
        html: "<p>即便一年只遇到 5 次主力临时维护、累计应急消耗了 40GB，剩下的 160GB 依然留在账户里可用，摊薄到每个月仅需两三块钱备用成本。</p>"
      },
      {
        id: "payg-remind",
        heading: "2. 理性使用提醒",
        html: "<p>不要在客户端用 <code>url-test</code> 自动测速组把按量包和包月主力混在一起，应使用 <code>fallback</code> 严格把备用排在主力失效后才启用；同时定期检查商家订阅域名是否有效。</p>"
      }
    ],
    relatedLinks: [
      { label: "档案：飞V 详细参数", relPath: "airport/feiv/index.html" },
      { label: "教程：Clash fallback 热备设置", relPath: "guides/backup-failover-config/index.html" }
    ]
  }),
  makeBlog({
    slug: "how-to-verify-extracted-plans",
    category: "品牌对比与选型",
    h1: "拿到机场官网链接后，下单前如何亲自复核套餐倍率与带宽限制",
    title: "下单前如何亲自复核机场面板倍率与带宽条款",
    description: "教你在通过官网入口注册进入机场面板后，付款前必看的 4 个后台字段，确认无误再下单月付。",
    summary: "攻略看再多，不如进到官网后台花 2 分钟亲手核对最新套餐条款。",
    keywords: "机场面板核查 下单前检查 流量倍率确认 端口带宽",
    directAnswer: "任何评测与汇总资料都可能滞后于商家最新调价；进入机场注册后台后，付款前务必亲自确认商店卡片上的「实际计费周期、节点倍率说明、设备并发限制及重置周期」，核对无误后先下最小月付单。",
    sections: [
      {
        id: "panel-4",
        heading: "1. 后台商店必核对的 4 行小字",
        html: "<ol><li><strong>流量重置方式：</strong>是购买日起算每 30 天重置，还是固定每月 1 号重置。</li><li><strong>节点倍率标注：</strong>在说明或文档中确认主力地区是 1x 还是存在 1.5x/2x 高倍率。</li><li><strong>设备/IP 限制：</strong>明确写的限速 Mbps 与在线设备上限。</li><li><strong>支付渠道与退款规则：</strong>核对是否支持常用便捷付款，明确售后工单入口。</li></ol>"
      },
      {
        id: "calc-check",
        heading: "2. 用工具复算真实单价",
        html: "<p>看到最新价格与流量后，顺手填进本站 <a href=\"../../ranking/value/index.html\">每 GB 成本计算器</a> 验证一次，心里更有数。</p>"
      }
    ],
    relatedLinks: [
      { label: "计算器：每 GB 实际成本核算", relPath: "ranking/value/index.html" },
      { label: "文章：购前避坑 8 项清单", relPath: "blog/avoid-airport-scams/index.html" }
    ]
  }),

  // === Category 6: 客户端安全、隐私与风险防范 (15篇) ===
  makeBlog({
    slug: "verify-client-github-release",
    category: "安全与隐私防范",
    h1: "下载代理客户端如何核对 GitHub 官方仓库与 SHA256 校验值",
    title: "下载代理客户端如何核对 GitHub 官方仓库与校验值",
    description: "手把手教你在 Windows/macOS 下载 Clash Verge Rev、v2rayN、Mihomo Party 等开源软件时验证官方仓库与文件哈希值。",
    summary: "装错带木马的假客户端比连错节点危险一百倍，学会两步安全验真。",
    keywords: "GitHub校验 SHA256 开源客户端安全 Clash下载安全",
    directAnswer: "只从开源软件作者的 GitHub Releases 官方页面下载安装包，下载完成后使用 Windows `Get-FileHash` 或 macOS `shasum -a 256` 比对官方公布的 SHA256 校验码，确保安装包未被第三方二次打包篡改。",
    sections: [
      {
        id: "check-repo",
        heading: "1. 识别官方仓库的 3 个特征",
        html: "<ul><li>高 Star 数量、持续长期的 Commit 提交历史与清晰的 Issue 讨论区。</li><li>官网或机场帮助文档给出的仓库链接拼写完全一致（警惕一字之差的仿冒域）。</li></ul>"
      },
      {
        id: "hash-cmd",
        heading: "2. 本地快速校验 SHA256 命令",
        html: "<pre><code># Windows PowerShell\nGet-FileHash .\\Clash.Verge_setup.exe -Algorithm SHA256\n\n# macOS / Linux Terminal\nshasum -a 256 Clash.Verge.dmg</code></pre>"
      }
    ],
    relatedLinks: [
      { label: "文章：谨防李鬼客户端下载站", relPath: "blog/avoid-fake-clash-websites/index.html" },
      { label: "教程：Windows 客户端安装", relPath: "guides/windows/index.html" }
    ]
  }),
  makeBlog({
    slug: "avoid-fake-clash-websites",
    category: "安全与隐私防范",
    h1: "谨防搜索引擎李鬼客户端下载站：常见劫持特征识别",
    title: "警惕搜索引擎李鬼代理客户端下载站：识别指南",
    description: "揭露中文搜索「Clash 下载」「v2rayN 官网」时常见的高仿假官网套路，避免下载到捆绑木马或窃密软件。",
    summary: "搜索引擎排在前几位的所谓「中文官网」往往是投毒广告站！",
    keywords: "假Clash官网 李鬼下载站 客户端木马 防止劫持",
    directAnswer: "Clash Verge Rev、v2rayN、Mihomo Party 等主流开源代理工具均依托 GitHub 发布，极少设立商业化的中文「极速下载站」；凡是域名带 `clash-xxx-cn.com`、要求关注公众号回复密码或诱导下载「高速下载器」的网站，一律不要点击下载。",
    sections: [
      {
        id: "fake-signs",
        heading: "1. 李鬼下载站的 4 个共同特征",
        html: "<ul><li>网页标题堆砌「官方正版高速下载」，带有明显广告角标。</li><li>页面底部没有指向真实 GitHub 源代码仓库的链接。</li><li>下载到的压缩包体积异常，或自带需要关闭杀毒软件的 `.exe` 引导程序。</li></ul>"
      },
      {
        id: "safe-habit",
        heading: "2. 安全获取途径",
        html: "<p>第一次在未翻墙环境下无法直连 GitHub 下载时，宁愿先通过正规机场内置的官方帮助文档镜像或可靠开发者朋友传官方校验包，也不要随便在百度/广告区盲搜下载。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：核对 GitHub 与 SHA256", relPath: "blog/verify-client-github-release/index.html" },
      { label: "文章：闭源客户端风险分析", relPath: "blog/closed-source-client-risks/index.html" }
    ]
  }),
  makeBlog({
    slug: "subscription-token-hygiene",
    category: "安全与隐私防范",
    h1: "订阅链接就是你的流量钥匙：泄露后如何第一时间止损重置",
    title: "机场订阅链接泄露后的危害与止损重置教程",
    description: "说明机场订阅 URL 里的鉴权参数为什么等同于明文密码，以及一旦泄露或分享截图后的正确处置流程。",
    summary: "千万别把完整订阅地址发给别人或贴到公共贴吧，别人能直接白嫖你的流量。",
    keywords: "订阅链接泄露 重置订阅 Token安全 流量被盗",
    directAnswer: "机场订阅链接 URL 结尾通常带有专属身份 Token（如 `?token=xxxx`）；任何拿到这条链接的人无需你的面板密码即可导入全套节点消耗你的流量。若怀疑泄露，应立刻登录官网用户面板点击「重置订阅链接」。",
    sections: [
      {
        id: "leak-ways",
        heading: "1. 订阅链接常见意外泄露场景",
        html: "<ul><li>排障截图或复制日志发到开源社区 Issue 或公开聊天群时忘记打码。</li><li>把订阅 URL 粘贴进了来历不明的第三方公共在线转换网页。</li></ul>"
      },
      {
        id: "reset-steps",
        heading: "2. 止损重置 3 步走",
        html: "<ol><li>登录机场面板找到「重置订阅信息 / Reset Subscription」并确认。</li><li>旧链接会立刻作废，他人客户端下次刷新或连接即被拒绝。</li><li>将新生成的订阅链接重新导入你自己的各台设备。</li></ol>"
      }
    ],
    relatedLinks: [
      { label: "教程：本地安全转换订阅", relPath: "guides/subscription-converter/index.html" },
      { label: "词条：什么是订阅链接", relPath: "glossary/subscription-url/index.html" }
    ]
  }),
  makeBlog({
    slug: "airport-panel-password-isolation",
    category: "安全与隐私防范",
    h1: "注册机场面板的账号密码隔离准则：别用主力邮箱和常用密码",
    title: "注册机场面板的账号密码隔离准则",
    description: "从密码学与网络安全基本素养出发，解释为什么注册第三方代理服务面板必须做到邮箱与密码完全独立隔离。",
    summary: "一条最简单却常被忽略的安全铁律：永远别用银行或工作密码注册机场。",
    keywords: "账号密码隔离 撞库风险 机场安全隐私",
    directAnswer: "任何中小型第三方网站的数据库安全性都不可能达到大型金融或云厂商级别；注册任何机场面板时，应使用专门用于注册普通外部服务的独立邮箱，并由密码管理器生成完全不重复的随机高强度密码，彻底杜绝撞库风险。",
    sections: [
      {
        id: "credential-stuffing",
        heading: "1. 什么是「撞库」连带风险",
        html: "<p>如果你在某小型面板用了和自己 Gmail、苹果账号或国内支付账号相同的邮箱+密码组合，一旦小站数据发生泄漏，攻击者就能拿着这套凭据去批量尝试登录你的高价值主力账号。</p>"
      },
      {
        id: "isolation-setup",
        heading: "2. 推荐三件套习惯",
        html: "<p>独立副邮箱 + 随机 16 位密码（KeePass / Bitwarden 生成） + 不在机场面板保存多余个人真实身份信息。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：机场出口能看到什么数据", relPath: "blog/airport-exit-node-privacy/index.html" },
      { label: "政策：本站隐私保护声明", relPath: "privacy-policy/index.html" }
    ]
  }),
  makeBlog({
    slug: "closed-source-client-risks",
    category: "安全与隐私防范",
    h1: "一键直连闭源客户端 vs 开源 Clash/Sing-box：隐私权限差异分析",
    title: "一键直连闭源客户端与开源代理工具隐私差异",
    description: "分析强制安装商家私有闭源客户端与使用开源通用代理工具在代码审计、权限管控和跨品牌迁移上的差别。",
    summary: "为什么本站建议优先挑选支持通用 Clash/Shadowrocket 订阅的机场？",
    keywords: "闭源客户端风险 开源代理软件 Clash Verge 隐私安全",
    directAnswer: "要求安装管理员权限且无法审计源码的私有闭源「一键客户端」不仅把你锁死在单一商家，还可能存在后台静默扫描、广告推送或难以彻底卸载的问题；而通用开源客户端（Clash Verge Rev / Mihomo Party / Nekobox）源码公开、社区监督且随时可换机场。",
    sections: [
      {
        id: "open-benefits",
        heading: "1. 通用开源客户端的三大优势",
        html: "<ul><li><strong>代码透明：</strong>核心转发与分流逻辑公开受全球开发者社区监督。</li><li><strong>自由切换：</strong>同一个客户端可随时添加、对比或替换多条不同机场订阅。</li><li><strong>规则自主：</strong>可自由导入公开防泄漏 DNS 与直连规则，不被厂商暗改路由。</li></ul>"
      },
      {
        id: "when-custom",
        heading: "2. 若商家提供自研客户端怎么办",
        html: "<p>先确认后台是否同时保留了标准 Clash / Sing-box / Shadowrocket 通用订阅导出入口；能用标准通用开源客户端导入的，优先用开源端。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：核对 GitHub 官方仓库", relPath: "blog/verify-client-github-release/index.html" },
      { label: "教程：全平台客户端目录", relPath: "guides/index.html" }
    ]
  }),
  makeBlog({
    slug: "public-wifi-plus-proxy",
    category: "安全与隐私防范",
    h1: "在酒店或咖啡厅公共 Wi-Fi 下使用代理节点的额外安全建议",
    title: "酒店与咖啡厅公共 Wi-Fi 使用代理节点安全建议",
    description: "说明公共不加密 Wi-Fi 环境下本地局域网嗅探、ARP 欺骗风险，以及开启代理加密隧道如何提升公共网络安全性。",
    summary: "出差住酒店连公共 Wi-Fi 时，开启加密代理其实还附带一道本地加密防线。",
    keywords: "公共Wi-Fi安全 酒店网络代理 ARP欺骗 加密隧道",
    directAnswer: "公共 Wi-Fi 下最大的威胁来自同局域网内的恶意流量嗅探与 DNS 劫持；出行连接公共热点时，除了优先确认目标网站使用 HTTPS，开启基于 Trojan/VLESS/SS 的代理并在重要操作时临时开启 TUN/全局隧道，能将本机到海外入口之间的全部数据加密封装。",
    sections: [
      {
        id: "wifi-portal",
        heading: "1. 先完成 Captive Portal 认证再开代理",
        html: "<p>连接酒店或机场 Wi-Fi 后，若一直弹不出登录认证页，先暂时关闭代理（或切为 Direct 直连模式），等打开浏览器完成短信/房间号认证联网后再启动代理。</p>"
      },
      {
        id: "lan-off",
        heading: "2. 外出时关闭「允许局域网连接」",
        html: "<p>在咖啡厅、高铁或酒店网络下，务必关闭桌面客户端的「Allow LAN（允许局域网连接）」开关，防止同一 Wi-Fi 下的陌生人扫描并蹭用你的本地代理端口。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：机场出口能看到什么", relPath: "blog/airport-exit-node-privacy/index.html" },
      { label: "教程：DNS 防污染设置", relPath: "guides/dns-leak-check/index.html" }
    ]
  }),
  makeBlog({
    slug: "dns-hijacking-and-pollution",
    category: "安全与隐私防范",
    h1: "国内宽带 DNS 污染与运营商劫持原理及日常识别方法",
    title: "DNS 污染与运营商劫持原理及识别方法",
    description: "通俗解释明文 DNS UDP 53 查询为什么容易被篡改返回假 IP，以及使用加密 DoH 与代理端解析如何化解。",
    summary: "很多网站「打不开」其实连数据包都没发出去，在第一步 DNS 解析就被拦截了。",
    keywords: "DNS污染 DNS劫持 DoH加密解析 域名解析原理",
    directAnswer: "传统 DNS 请求走明文 UDP 53 端口，沿途任何路由节点都能抢答伪造 IP 导致访问失败或跳转广告；解决办法是在代理客户端内启用内置 DNS 模块，让国内域名走可信国内 DoH、海外域名交由远端代理节点或加密通道解析。",
    sections: [
      {
        id: "how-spot",
        heading: "1. 快速判断是不是 DNS 出了问题",
        html: "<p>如果某域名解析返回明显不相干的保留 IP、或者关掉代理再重开立刻提示证书域名不匹配，大概率是本地残留了被污染的 DNS 缓存。</p>"
      },
      {
        id: "flush-dns",
        heading: "2. 清理本地 DNS 缓存命令",
        html: "<p>Windows 执行 <code>ipconfig /flushdns</code>，macOS 执行 <code>sudo killall -HUP mDNSResponder</code> 后再重开浏览器测试，并参考 <a href=\"../../guides/dns-leak-check/index.html\">DNS 防污染教程</a> 加固。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：DNS 泄漏排查与配置", relPath: "guides/dns-leak-check/index.html" },
      { label: "教程：Fake-IP 模式原理", relPath: "guides/fake-ip-vs-redir-host/index.html" }
    ]
  }),
  makeBlog({
    slug: "airport-exit-node-privacy",
    category: "安全与隐私防范",
    h1: "机场节点运营商能看到你访问的哪些信息？HTTPS 端到端加密边界科普",
    title: "机场服务商能看到用户什么数据？HTTPS 加密边界科普",
    description: "客观透明地科普代理链路中「本地—入口—落地—目标网站」每一跳能看到什么信息、看不到什么信息。",
    summary: "用机场安不安全？搞清传输代理加密与目标网站 HTTPS 加密的两层边界。",
    keywords: "机场隐私 安全边界 HTTPS端到端加密 节点运营商",
    directAnswer: "当你访问任何标准 `https://` 加密网站时，机场落地服务器最多只能知道你连向了哪个目标域名/IP 及连接时间与字节数，**绝对看不到**你在网页里输入的密码、聊天正文、银行卡号或具体浏览子页面路径——因为这部分内容由浏览器与目标网站之间的 TLS 端到端加密保护。",
    sections: [
      {
        id: "two-layers",
        heading: "1. 两层独立加密的分工",
        html: "<ul><li><strong>第一层（客户端 ↔ 机场节点）：</strong>Shadowsocks/Trojan/VLESS 加密隧道，保护本地宽带运营商看不到你在访问哪个海外站。</li><li><strong>第二层（你的浏览器 ↔ 目标网站）：</strong>HTTPS/TLS 端到端加密，保护中间任何代理服务器看不到你的表单密码与正文内容。</li></ul>"
      },
      {
        id: "http-warn",
        heading: "2. 真正需要警惕的行为",
        html: "<p>切勿在明文 <code>http://</code>（无锁图标）网页传输密码，也不要在电脑上安装任何未知第三方强制签发的「根证书（Root CA）」，因为恶意根证书才有可能拆解 HTTPS 内容。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：账号密码隔离准则", relPath: "blog/airport-panel-password-isolation/index.html" },
      { label: "文章：TLS 1.3 与 ECH 演进", relPath: "blog/ech-tls13-privacy/index.html" }
    ]
  }),
  makeBlog({
    slug: "fake-unlimited-traffic-scam",
    category: "安全与隐私防范",
    h1: "揭秘「永久无限流量 9.9 元」营销套路背后的带宽成本账",
    title: "揭秘永久无限流量低价营销背后的带宽成本账",
    description: "从亚太国际带宽与专线服务器实际采购成本出发，解释为什么违背经济规律的「永久无限流量」往往伴随跑路或极度限速。",
    summary: "一条专线带宽每个月都要真金白银续费，永久买断怎么可能不亏钱？",
    keywords: "永久无限流量骗局 带宽成本 机场防骗",
    directAnswer: "亚太优质中转与跨境专线带宽每月都是持续发生的硬性采购支出，不存在「一次收费终身无限免费供给」的商业模型；所谓 ¥9.9 永久无限，最终往往只有三种结局：超售卡成 PPT、暗中限制极低带宽或短期收割后失联。",
    sections: [
      {
        id: "cost-reality",
        heading: "1. 算一笔基础硬件与带宽账",
        html: "<p>合法商业运营需要持续支付海外落地服务器租用、国内入口机房流量费、专线通道月租与客服运维成本，因此正规可持续的套餐必然有明确的流量梯度与周期定价。</p>"
      },
      {
        id: "rational-choice",
        heading: "2. 合理的低价应该长什么样",
        html: "<p>透明标明限额与设备数的低价月付（如 ¥4.9/100GB 或 ¥8/200GB）是完全合理的入门引流档位，与虚假「永久无限」有本质区别。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：购前避坑 8 项清单", relPath: "blog/avoid-airport-scams/index.html" },
      { label: "文章：月预算 10 元以下建议", relPath: "blog/budget-under-10-guide/index.html" }
    ]
  }),
  makeBlog({
    slug: "refund-policy-reality",
    category: "安全与隐私防范",
    h1: "买完机场不好用能退款吗？常见机场退款条款与防踩坑策略",
    title: "机场退款政策现实与降低试错损失策略",
    description: "如实介绍商业代理订阅行业的常见退款现实（多数虚拟流量产品不支持无理由全额退），教你在付款前把风险降到最低。",
    summary: "虚拟数字流量商品普遍缺乏无理由退款保障，最好的保护方式是先买小额月付。",
    keywords: "机场退款政策 买错套餐 试错成本控制",
    directAnswer: "由于订阅链路一经下发即产生账号配额与带宽占用，绝大多数机场在服务条款中会注明「不支持购买后任意退款」或仅在全节点长期彻底不可用时按比例退回站内余额；因此最有效的保护机制就是「首次仅下最低单月订单」。",
    sections: [
      {
        id: "before-pay",
        heading: "1. 付款前默认按「不可退」做决策",
        html: "<p>无论页面写得多诱人，下单前心理预期应设为「这笔钱就是花出去买 1 个月试用权」，只要金额在 ¥5–¥25 月付范围内，即便不合心意也不会造成心理负担。</p>"
      },
      {
        id: "ticket-way",
        heading: "2. 遇到异常先发工单核实",
        html: "<p>刚买完发现全部节点连不上时，先核对系统时间与客户端版本，再提交后台工单附带报错日志截图沟通解决。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：月付 vs 年付风险精算", relPath: "blog/monthly-vs-yearly-airport/index.html" },
      { label: "文章：下单前复核面板条款", relPath: "blog/how-to-verify-extracted-plans/index.html" }
    ]
  }),
  makeBlog({
    slug: "airport-domain-blocked-fix",
    category: "安全与隐私防范",
    h1: "机场官网打不开或订阅更新失败怎么办？常见原因与排查步骤",
    title: "机场官网打不开与订阅更新失败排查步骤",
    description: "总结机场官方发布页域名变动、DNS 污染或客户端拉取订阅超时 403/Timeout 的标准解决思路。",
    summary: "老收藏的官网突然打不开了、客户端更新订阅报错？按这几步排查。",
    keywords: "机场官网打不开 订阅更新失败 更新订阅超时",
    directAnswer: "机场官网主域与订阅域名经常面临波动或污染；当面板或订阅更新失败时，先检查本地是否还存有该机场的备用发布页域名或邮箱通知，在客户端尝试开启「通过现有代理更新订阅」往往能立刻拉取成功。",
    sections: [
      {
        id: "sub-via-proxy",
        heading: "1. 打开「使用代理更新订阅」",
        html: "<p>只要你当前至少还有一个可用节点能连上，在 Clash Verge Rev 订阅条目设置里勾选「使用代理更新（Use Proxy）」，就能绕过本地阻断顺利拿到最新节点列表。</p>"
      },
      {
        id: "bookmark-backup",
        heading: "2. 日常好习惯",
        html: "<p>注册成功后，顺手把官网提供的「永久发布页」或官方公告渠道存好，避免主域更换后找不到入口。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：双机场热备容灾方案", relPath: "blog/two-airport-backup-strategy/index.html" },
      { label: "词条：订阅链接工作机制", relPath: "glossary/subscription-url/index.html" }
    ]
  }),
  makeBlog({
    slug: "router-proxy-vs-device-proxy",
    category: "安全与隐私防范",
    h1: "软路由全局接管 vs 单设备客户端代理：优缺点与故障排查难度对比",
    title: "软路由全局代理与单设备客户端代理优缺点对比",
    description: "对比在 OpenWrt 软路由上集中跑代理，与在手机电脑各自安装独立客户端方案在稳定性、设备并发与排障难度上的差异。",
    summary: "折腾家庭旁路由透明代理到底香不香？先看看排障成本与设备限制。",
    keywords: "软路由代理 单设备客户端 OpenWrt对比 旁路由优缺点",
    directAnswer: "单设备各自装开源客户端（Clash Verge / Shadowrocket）故障面最小、切换节点灵活且不影响家人刷国内短视频；只有家里有大量智能电视/游戏机无法装 App 时才需要部署 OpenWrt 软路由，且软路由一旦故障可能影响全家断网。",
    sections: [
      {
        id: "device-pros",
        heading: "1. 单设备代理的明显优势",
        html: "<p>某台设备需要切到美国看流媒体、另一台工作电脑固定日本写代码，互不打架；外出带着笔记本脱离家庭 Wi-Fi 也能无缝继续使用。</p>"
      },
      {
        id: "router-pros",
        heading: "2. 软路由的适用与风险",
        html: "<p>可为电视盒子、主机统一供网并节省设备并发计数；但需要一定网络排障基础，建议保留主路由独立拨号，旁路由仅作可选网关。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：OpenWrt PassWall 配置", relPath: "guides/openwrt-passwall/index.html" },
      { label: "教程：OpenClash 模式对比", relPath: "guides/openwrt-openclash/index.html" }
    ]
  }),
  makeBlog({
    slug: "mobile-battery-drain-fix",
    category: "安全与隐私防范",
    h1: "安卓与 iPhone 长期挂梯子耗电快？协议与分流优化省电指南",
    title: "安卓与 iPhone 长期挂代理耗电快原因与省电优化",
    description: "分析移动端代理客户端后台耗电高的原因（频繁测速唤醒、全应用代理、协议加解密开销），给出有效省电配置。",
    summary: "手机挂了一天代理掉了 20% 电？改掉这 3 个设置立即降温省电。",
    keywords: "手机梯子耗电 Android省电 iOS按需连接",
    directAnswer: "手机挂代理耗电大主要来自三点：所有国产 App 流量都在过本地 TUN 隧道（加解密开销大）、开启了高频率 `url-test` 自动测速唤醒射频芯片、以及选择了高 CPU 占用的加密组合；做好分应用绕过、调大测速间隔或用轻量 Shadowsocks 即可大幅改善。",
    sections: [
      {
        id: "mobile-3-tips",
        heading: "1. 移动端立竿见影的 3 个省电设置",
        html: "<ol><li><strong>Android 启用分应用绕过：</strong>把微信、抖音、外卖等高频国产 App 排除在代理隧道外。</li><li><strong>关闭无意义的每分钟自动测速：</strong>手动固定一个稳定节点，或将测试间隔拉长。</li><li><strong>优先轻量协议：</strong>日常看文字和图文用 Shadowsocks / Trojan 比复杂混淆更省 CPU。</li></ol>"
      },
      {
        id: "ios-demand",
        heading: "2. iPhone 按需连接",
        html: "<p>参考 <a href=\"../../guides/shadowrocket-rules/index.html\">Shadowrocket 进阶教程</a> 合理配置 Wi-Fi 自动化规则，在稳定可信内网减少无效重连。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Android 电池优化设置", relPath: "guides/android/index.html" },
      { label: "教程：Shadowrocket 规则与按需", relPath: "guides/shadowrocket-rules/index.html" }
    ]
  }),
  makeBlog({
    slug: "corporate-network-restrictions",
    category: "安全与隐私防范",
    h1: "公司内网与校园网屏蔽常见代理端口时的合规与技术排查",
    title: "公司内网与校园网环境代理连接异常排查思路",
    description: "分析企业内网防火墙封锁非 80/443 端口、阻断 UDP 或启用强制 HTTP 内网代理环境下常见的连接异常原因。",
    summary: "在家里明明一切秒开，一到公司或学校就全部超时？排查这几个端口策略。",
    keywords: "公司内网代理 校园网阻断 443端口 UDP封锁",
    directAnswer: "许多企业与高校内网防火墙会直接丢弃非 80/443 端口的外部出站流量并封锁外部 UDP；在此类网络下，优先选择运行在标准 `443` 端口上的 TCP 协议节点（如 Trojan / VLESS），而避开非常规随机高位端口与 Hysteria2。",
    sections: [
      {
        id: "corp-compliance",
        heading: "1. 首先遵守所在机构的 IT 安全规定",
        html: "<p>使用公司受控设备与内网前，务必遵守企业 IT 管理政策，避免在涉密或内控电脑上擅自安装非授权网络工具，并将公司内网域名加入 <code>DIRECT</code> 直连避免打不开 OA。</p>"
      },
      {
        id: "port-443",
        heading: "2. 个人设备走手机热点对比测试",
        html: "<p>最快的排查方式是用手机开热点让笔记本临时连接 1 分钟：若热点秒通、公司 Wi-Fi 超时，即可 100% 确定是内网防火墙策略阻断了相应端口或 UDP。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：Trojan 443 端口原理", relPath: "blog/trojan-protocol-pros-cons/index.html" },
      { label: "教程：微信与内网直连规则", relPath: "guides/wechat-domestic-bypass/index.html" }
    ]
  }),
  makeBlog({
    slug: "when-to-switch-airport",
    category: "安全与隐私防范",
    h1: "出现哪 4 个信号说明你该更换主力机场了？",
    title: "出现哪4个信号说明你该更换主力机场",
    description: "总结主力机场服务质量不可逆下滑的 4 个客观判断信号，帮你果断止损切换而不在卡顿中消耗时间成本。",
    summary: "不要对一个越来越慢的旧套餐念旧，发现这 4 个信号果断准备替换。",
    keywords: "更换机场 机场不好用 机场停服前兆",
    directAnswer: "当你连续两周发现：① 核心地区（港/日/新）晚高峰全部超售丢包无法正常工作、② 订阅节点数量持续缩水且长期只剩 2–3 个、③ 工单超 72 小时无人响应、④ 官网突发高额充值返现却取消月付选项时，就应该准备迁移主力机场了。",
    sections: [
      {
        id: "four-signals",
        heading: "1. 四个需要果断切换的预警信号",
        html: "<ol><li><strong>连续两周晚高峰不可用：</strong>排除本地宽带故障后仍长期降速卡死。</li><li><strong>节点大量离线无人维护：</strong>列表大面积显示 Timeout 超过一周无公告。</li><li><strong>客服工单失联：</strong>技术故障长期处于无人回复状态。</li><li><strong>异常促销取消月付：</strong>只鼓励大额充返或强制年付。</li></ol>"
      },
      {
        id: "smooth-move",
        heading: "2. 平滑迁移步骤",
        html: "<p>先利用本站 <a href=\"../../ranking/overall/index.html\">综合排行</a> 或 <a href=\"../../compare/index.html\">横向对比工具</a> 挑选一家月付新品行测试 1 个月，确认稳定后再停止旧机场续费。</p>"
      }
    ],
    relatedLinks: [
      { label: "排行：14 家品牌综合排行", relPath: "ranking/overall/index.html" },
      { label: "文章：购前避坑 8 项清单", relPath: "blog/avoid-airport-scams/index.html" }
    ]
  }),

  // === Category 7: 日常使用排障与测速方法论 (10篇) ===
  makeBlog({
    slug: "ping-latency-vs-real-speed",
    category: "日常排障与测速",
    h1: "节点延迟（Ping）只有 20ms 但网页打不开？TCP 握手与 TLS 阻断排查",
    title: "节点延迟20ms却打不开网页？TCP与TLS阻断排查",
    description: "解释为什么客户端列表测速显示绿色 20ms，实际打开浏览器却一直在转圈报错，提供从本地代理端口到 DNS 的系统排查路径。",
    summary: "测速绿油油一片，浏览却打不开任何网页？教你快速揪出卡在哪一环。",
    keywords: "延迟低打不开网页 Ping正常无法上网 代理排障",
    directAnswer: "列表测速仅代表「客户端成功连上中转入口并跑通 204 探测包」；若实际网页仍打不开，问题通常出在四处：浏览器/系统未实际走代理端口、本地 DNS 污染、系统时间偏差导致 TLS 失败、或中转入口与海外落地之间的链路临时中断。",
    sections: [
      {
        id: "four-checks",
        heading: "1. 60 秒四步定位法",
        html: "<ol><li>检查浏览器是否开了其他代理插件（如 SwitchyOmega 冲突）或未打开系统代理/TUN。</li><li>在客户端切一个完全不同国家的节点（如从香港 01 切到日本 02）对比。</li><li>核对电脑/手机系统时间与北京时间是否同步。</li><li>打开客户端「日志（Logs）」页面观察报错关键词（如 <code>i/o timeout</code> 或 <code>EOF</code>）。</li></ol>"
      },
      {
        id: "log-clue",
        heading: "2. 看懂日志报错直接锁定问题",
        html: "<p>日志出现 <code>connectex: An attempt was made</code> 通常是入口被墙或服务未启动；出现 <code>context deadline exceeded</code> 多为远端落地超时或 DNS 解析阻塞。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：系统时间差导致 TLS 报错", relPath: "blog/system-time-sync-tls-error/index.html" },
      { label: "教程：DNS 泄漏排查教程", relPath: "guides/dns-leak-check/index.html" }
    ]
  }),
  makeBlog({
    slug: "evening-peak-congestion-test",
    category: "日常排障与测速",
    h1: "如何在 20:00–23:00 晚高峰正确测试机场节点是否丢包降速",
    title: "晚高峰（20:00-23:00）科学测试机场节点方法",
    description: "指导用户在月付试错期内，如何在真正的用网高峰期测试节点稳定性，避免被白天极快的假象误导。",
    summary: "白天测机场几乎都很快，真正拉开差距的永远是晚上八点半到十一点。",
    keywords: "晚高峰测速 丢包率测试 机场评测方法",
    directAnswer: "不要在凌晨或工作日上午测出高分就急着买年付；科学的试用测试必须在周五、周六或工作日晚间 20:30–22:30 进行，重点观察网页首开反应、单线程大文件稳定度以及连续 10 分钟高清视频播放是否出现缓冲降画质。",
    sections: [
      {
        id: "peak-steps",
        heading: "1. 三项晚高峰必测动作",
        html: "<ul><li><strong>网页连续点击：</strong>连续打开 5 个海外技术文档或图文网站，感受首字节响应是否干脆。</li><li><strong>单流稳定性：</strong>下载一个 100MB 左右的测试文件，看曲线是否平稳而非锯齿状归零。</li><li><strong>视频缓冲观察：</strong>播放 1080P60/4K 视频，观察进度条预加载余量是否稳定增长。</li></ul>"
      },
      {
        id: "avoid-spam-test",
        heading: "2. 切勿高频全节点跑测速插件",
        html: "<p>同时并发对 50 个节点跑大流量测速不仅白白消耗你自己的套餐额度，还容易被风控误判为异常扫描。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：测速跑满千兆却卡顿误区", relPath: "blog/airport-speedtest-misconceptions/index.html" },
      { label: "文章：如何识别严重超售", relPath: "blog/airport-overselling-signs/index.html" }
    ]
  }),
  makeBlog({
    slug: "single-thread-vs-multi-thread",
    category: "日常排障与测速",
    h1: "为什么单线程下载测速比多线程 Speedtest 更贴近日常看视频体验",
    title: "单线程下载 vs 多线程 Speedtest：哪个更真实",
    description: "深入浅出对比单线程（1 Thread）与多线程（8/16 Threads）测速在跨境链路下的表现差异。",
    summary: "学会看单线程速度，一眼识破「多线程跑分好看但刷网页卡」的假象。",
    keywords: "单线程测速 多线程测速 Speedtest 真实体验",
    directAnswer: "浏览网页、调用 AI 接口以及大多数视频播放器缓冲区拉流本质上主要依赖 1–2 条并发连接（单线程）；在存在轻微丢包的跨境长距离线路上，单线程测速结果直接决定你的真实流畅度，而 16 线程测速往往能掩盖严重的单流限速与丢包。",
    sections: [
      {
        id: "why-1-thread",
        heading: "1. 什么时候选择 Single（单连接）模式测速",
        html: "<p>打开常规测速页面时，把 Connections 从 <code>Multi</code> 切换为 <code>Single</code> 跑一次对比：如果 Multi 有 300Mbps 而 Single 只有 8Mbps，说明链路抖动或单连接受限明显；如果 Single 也能稳跑 50–150Mbps，日常体验就会极佳。</p>"
      },
      {
        id: "bbr-help",
        heading: "2. 改善单线程速度的关键因素",
        html: "<p>物理低延迟（如香港/日本）、IEPL/IPLC 专线低丢包以及服务端内核 BBR 调优是决定单线程吞吐的三大硬件基石。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：TCP BBR 对单线程影响", relPath: "blog/tcp-bbr-congestion/index.html" },
      { label: "文章：Speedtest 测速误区", relPath: "blog/airport-speedtest-misconceptions/index.html" }
    ]
  }),
  makeBlog({
    slug: "browser-can-open-app-cant",
    category: "日常排障与测速",
    h1: "浏览器能科学上网但桌面 App（Discord/Telegram/终端）连不上怎么办",
    title: "浏览器能上但桌面 App 和终端连不上排查指南",
    description: "彻底解决只开系统代理时 Chrome/Edge 正常、而 CLI 终端、Discord、Telegram、Steam 或商店 App 全部无网络的常见困惑。",
    summary: "网页一切正常，桌面客户端和命令行却报连接超时？因为它们压根没走系统代理！",
    keywords: "桌面App连不上 终端不走代理 系统代理局限 TUN模式",
    directAnswer: "操作系统里的「系统代理」只是一条给浏览器读取的 HTTP 建议配置，大量原生桌面软件、命令行工具与 UWP 应用会直接忽略它直连网络；最彻底的一劳永逸办法是在客户端开启「服务模式 + TUN 虚拟网卡模式」。",
    sections: [
      {
        id: "three-solutions",
        heading: "1. 三种场景的精准对应方案",
        html: "<ul><li><strong>懒人全接管方案：</strong>开启 Clash Verge Rev / Mihomo Party 的 TUN 模式（推荐日常使用）。</li><li><strong>局部客户端方案：</strong>在 Telegram、Discord 或 Git 设置里手动填入本地代理端口（如 <code>127.0.0.1:7897</code>）。</li><li><strong>Windows 商店应用：</strong>额外执行一次 UWP 回环代理放行。</li></ul>"
      },
      {
        id: "port-check",
        heading: "2. 检查端口是否被占用",
        html: "<p>确保电脑没有同时打开两个代理软件抢占同一端口（例如同时开着 v2rayN 和 Clash），否则后启动的客户端监听失败也会导致 App 断网。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Clash Verge TUN 模式", relPath: "guides/clash-verge-rev-tun/index.html" },
      { label: "教程：Windows UWP 回环解除", relPath: "guides/windows-uwp-loopback/index.html" }
    ]
  }),
  makeBlog({
    slug: "system-time-sync-tls-error",
    category: "日常排障与测速",
    h1: "系统时间差 2 分钟导致全部节点 Timeout？TLS 时间戳校验排查",
    title: "系统时间偏差导致全部机场节点超时排查指南",
    description: "解释为什么双系统（Windows + Linux）切换后主板时间差几小时或几分钟会导致 VMess/Trojan/TLS 节点全部无法连接。",
    summary: "昨天还好好的，重装或切了个系统后全节点都连不上？先看一眼右下角时钟！",
    keywords: "系统时间同步 TLS报错 VMess超时 双系统时间差",
    directAnswer: "现代加密协议（VMess、Shadowsocks 2022 及标准 TLS 证书校验）强依赖客户端与服务端 UTC 时间一致；只要本地系统时钟偏差超过 90 秒（常见于 Windows/Linux 双系统或虚拟机唤醒后），所有节点都会立刻鉴权失败或超时，点击系统「立即同步时间」即可瞬间恢复。",
    sections: [
      {
        id: "why-time",
        heading: "1. 哪些情况最容易悄悄改歪系统时间",
        html: "<ul><li>电脑同时安装了 Windows 与 Ubuntu/macOS 黑苹果双系统（RTC 硬件时钟时区解读不一致）。</li><li>长期休眠唤醒的虚拟机或主板纽扣电池没电。</li></ul>"
      },
      {
        id: "sync-now",
        heading: "2. 一键校准方法",
        html: "<p>Windows 右键任务栏时钟 → 调整日期和时间 → 点击「立即同步」；确认误差在 1 秒以内后重启代理客户端测速即可。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：SS 2022 防重放时间机制", relPath: "blog/shadowsocks-2022-explained/index.html" },
      { label: "教程：Windows 客户端基础", relPath: "guides/windows/index.html" }
    ]
  }),
  makeBlog({
    slug: "chrome-quic-disable-fix",
    category: "日常排障与测速",
    h1: "Chrome/Edge 访问海外网站偶发 ERR_CONNECTION_RESET 与 QUIC 冲突排查",
    title: "Chrome/Edge 偶发连接重置与实验性 QUIC 冲突排查",
    description: "解决浏览器在走传统 TCP 代理时，由于 Chrome 默认启用 HTTP/3 (QUIC) 引发的偶发图片加载残缺或 ERR_CONNECTION_RESET 问题。",
    summary: "浏览器刷海外网站时好时坏、图片刷一半裂开？关掉浏览器 QUIC 试试。",
    keywords: "Chrome QUIC关闭 ERR_CONNECTION_RESET Edge代理报错",
    directAnswer: "现代 Chrome 与 Edge 默认优先尝试通过 UDP（HTTP/3 QUIC）建立网页连接；当本地仅开了普通系统 HTTP 代理、或所选节点不支持稳定 UDP 转发时，浏览器 QUIC 降级回退就容易出现短暂卡顿或 `ERR_CONNECTION_RESET`，关闭 `chrome://flags/#enable-quic` 常可明显改善。",
    sections: [
      {
        id: "disable-quic",
        heading: "1. 浏览器关闭实验性 QUIC 操作步骤",
        html: "<ol><li>Chrome 地址栏输入 <code>chrome://flags/#enable-quic</code>（Edge 输入 <code>edge://flags/#enable-quic</code>）。</li><li>将 <strong>Experimental QUIC protocol</strong> 下拉选项从 Default 改为 <code>Disabled</code>。</li><li>点击右下角 Relaunch 重启浏览器，强制网页稳步走 TCP HTTPS。</li></ol>"
      },
      {
        id: "notice-other",
        heading: "2. 若仍提示重置的补充检查",
        html: "<p>如关闭后仍报重置，可能是所选节点本身触发了出口拥塞或本地杀毒软件开启了「HTTPS 网页扫描」，可尝试临时关闭杀毒软件的加密流量扫描对比。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：X（Twitter）媒体加载排查", relPath: "blog/x-twitter-media-loading/index.html" },
      { label: "文章：延迟低却打不开网页", relPath: "blog/ping-latency-vs-real-speed/index.html" }
    ]
  }),
  makeBlog({
    slug: "domestic-apps-slow-with-proxy",
    category: "日常排障与测速",
    h1: "开着梯子刷淘宝、B站或钉钉变慢？分流规则与本地 DNS 排查",
    title: "开代理后国内网站和应用变慢排查与优化",
    description: "排查为什么开着 Rule 规则模式依然觉得国内视频、电商加载图片慢，拆解分流误判与 DNS 解析回源海外的问题。",
    summary: "开了代理刷国内网页也要等两秒？八成是本地 DNS 把国内域名解析到了海外边缘节点。",
    keywords: "国内网站变慢 DNS分流优化 Clash直连优化",
    directAnswer: "国内 App 变慢通常有两个原因：一是误用了 Global 全局模式或老旧规则集漏掉国内新域名；二是客户端 DNS 把国内域名发给了海外 DoH，导致国内 CDN 给你分配了绕远路的海外或跨省机房 IP。",
    sections: [
      {
        id: "cdn-mismatch",
        heading: "1. DNS 决定你连到哪个 CDN 机房",
        html: "<p>国内大型视频和电商站点在全国各省都有边缘缓存；如果查询它们域名时走到了香港或美国 DNS，CDN 就会给你指派距离出口机房近但离你本地宽带很远的服务器 IP。</p>"
      },
      {
        id: "fix-steps",
        heading: "2. 彻底提速两招",
        html: "<p>确保 Clash 配置的 <code>nameserver</code> 优先使用国内可信 DNS（如 223.5.5.5），同时参考 <a href=\"../../guides/wechat-domestic-bypass/index.html\">微信与国内应用直连教程</a> 核对连接面板。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：微信与国内应用强制直连", relPath: "guides/wechat-domestic-bypass/index.html" },
      { label: "教程：DNS 防污染配置", relPath: "guides/dns-leak-check/index.html" }
    ]
  }),
  makeBlog({
    slug: "clash-rule-providers-update",
    category: "日常排障与测速",
    h1: "规则集（Rule Providers）长期不更新导致新域名未分流怎么解决",
    title: "Clash 规则集（Rule Providers）更新失败排查与解决",
    description: "解释现代 Clash 配置依赖外部 Rule-Providers 列表拉取分流规则的原理，以及规则文件拉取失败时导致的分流错乱修复办法。",
    summary: "发现新推出的海外 AI 网址不走代理？检查一下规则集是不是半年没更新成功了。",
    keywords: "Rule Providers 规则集更新 Clash分流失效",
    directAnswer: "现代 Clash 订阅大多通过 `rule-providers` 从外部 GitHub/CDN 远程定期拉取域名列表；如果机场内置的规则源长期无法直接连通且未配置代理拉取，本地缓存就会一直停留在几个月前，只需在客户端面板手动点击更新规则集（并确保经代理拉取）即可恢复。",
    sections: [
      {
        id: "check-rp",
        heading: "1. 查看外部规则集状态",
        html: "<p>打开 Clash Verge Rev 或 Mihomo Party 的「规则（Rules）」或「覆写」面板，检查外部 Provider 列表的最后更新时间与条目数是否正常（0 条表示拉取失败）。</p>"
      },
      {
        id: "fix-rp",
        heading: "2. 一键刷新与本地兜底",
        html: "<p>连接上一个可用节点后点击规则列表的「全部更新」按钮；如果仍无法更新，可更换使用内置最新 `geosite` 数据库的通用规则模板。</p>"
      }
    ],
    relatedLinks: [
      { label: "教程：Mihomo Party 覆写指南", relPath: "guides/mihomo-party/index.html" },
      { label: "教程：订阅与分流规则基础", relPath: "guides/subscription-rules/index.html" }
    ]
  }),
  makeBlog({
    slug: "ipv4-only-vs-dual-stack",
    category: "日常排障与测速",
    h1: "节点不支持 IPv6 导致部分网站加载卡死 10 秒的超时原因",
    title: "机场节点不支持 IPv6 引发网页加载卡死 10 秒排查",
    description: "解释双栈网络下浏览器 Happy Eyeballs 算法遇到「假通」IPv6 出口时等待超时卡顿的技术细节。",
    summary: "有些网站点开非要卡个十秒钟才突然刷出来？可能是 IPv6 回退超时在作怪。",
    keywords: "IPv6超时 网页卡10秒 Happy Eyeballs ipv4优先",
    directAnswer: "当你本地宽带分配了 IPv6 而机场节点仅支持 IPv4 出口时，若客户端仍向浏览器返回了目标网站的 IPv6 地址却转发失败，浏览器必须先等 IPv6 连接超时才会回退尝试 IPv4；在客户端关闭 `ipv6` 解析即可瞬间消除这种卡顿。",
    sections: [
      {
        id: "happy-eyeballs",
        heading: "1. 浏览器双栈回退为什么会卡住",
        html: "<p>虽然现代浏览器有 Happy Eyeballs 并发竞争机制，但在特定隧道丢弃 ICMPv6 错误响应的环境中，系统依然可能出现数秒至十秒级的明显停顿感。</p>"
      },
      {
        id: "simple-off",
        heading: "2. 最简单有效的解决方式",
        html: "<p>进入代理软件核心配置，关闭 IPv6 支持（<code>ipv6: false</code>），日常 99.9% 的海外网站均完整支持 IPv4，响应反而更快更稳定。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：IPv6 旁路泄漏与屏蔽", relPath: "blog/ipv6-proxy-leaks/index.html" },
      { label: "教程：DNS 泄漏排查教程", relPath: "guides/dns-leak-check/index.html" }
    ]
  }),
  makeBlog({
    slug: "monthly-traffic-audit-tips",
    category: "日常排障与测速",
    h1: "机场流量莫名其妙一天跑光 50GB？排查系统更新、云盘同步与全局模式",
    title: "机场流量莫名其妙一天跑光？5 大偷跑源头排查",
    description: "帮你迅速找出到底是谁在后台偷偷跑光了宝贵的机场套餐流量，涵盖系统更新、云盘、P2P 下载与客户端连接监控查看法。",
    summary: "明明只刷了会儿网页，面板流量却少了几十 GB？按这 5 步抓出真凶。",
    keywords: "机场流量跑光 流量偷跑排查 云盘同步 全局模式",
    directAnswer: "流量暴跌几乎从不是机场「偷扣」，95% 源于五个常见场景：忘关 Global 全局模式看国内视频/下载游戏、OneDrive/iCloud/Google Drive 后台静默同步大文件夹、Docker/系统更新镜像走代理、高倍率节点（如 3x–5x）看 4K、或订阅链接泄露被他人共用。",
    sections: [
      {
        id: "five-culprits",
        heading: "1. 抓出偷跑流量的 5 个重点对象",
        html: "<ol><li><strong>客户端「连接（Connections）」总流量排行：</strong>打开连接页按「下载总量」降序排列，10 秒锁定哪个进程和域名吃了几十 GB。</li><li><strong>是否误开 Global 模式：</strong>开启 Global 后国内网盘、B 站 4K、Steam 更新全走节点。</li><li><strong>云盘后台备份：</strong>刚拍完的手机相册或桌面大工程目录正通过代理同步到云端。</li><li><strong>高倍率节点误选：</strong>检查当前选中的节点后缀是否有 2x/3x/5x 标记。</li><li><strong>订阅 Token 泄露：</strong>若本机连接一切清白，立即去面板重置订阅链接并改密码。</li></ol>"
      },
      {
        id: "prevent-burn",
        heading: "2. 日常预防设置",
        html: "<p>长期锁定 Rule 规则模式、将云盘与国内下载软件加入 <code>DIRECT</code> 直连名单，并按需选用高额度月付套餐。</p>"
      }
    ],
    relatedLinks: [
      { label: "文章：订阅链接泄露重置指南", relPath: "blog/subscription-token-hygiene/index.html" },
      { label: "文章：每月需要多少 GB 流量", relPath: "blog/how-much-traffic-needed/index.html" }
    ]
  })
];

export function getBlogPart2Configs(): { configs: ArticleConfig[]; metas: BlogMeta[] } {
  return {
    configs: PART2_ITEMS.map((item) => item.cfg),
    metas: PART2_ITEMS.map((item) => item.meta)
  };
}

export function getBlogPart2Pages(): { pages: PageDef[]; metas: BlogMeta[] } {
  return {
    pages: PART2_ITEMS.map((item) => buildArticlePage(item.cfg)),
    metas: PART2_ITEMS.map((item) => item.meta)
  };
}

export function buildBlogHubPage(all100Metas: BlogMeta[]): PageDef {
  const categories = [...new Set(all100Metas.map((m) => m.category))];
  const catSlug = (cat: string) => `bcat-${categories.indexOf(cat)}`;

  return {
    filePath: "blog/index.html",
    canonicalPath: "/blog/",
    title: "中文机场与 VPN 技术科普博客（100 篇精选文章目录）| tiziyun.blog",
    description:
      "涵盖机场选购避坑、代理协议与线路原理、AI 与开发者工作流、流媒体出海、14 家收录品牌横评、客户端安全隐私与日常排障测速的 100 篇原创指南目录。",
    keywords: "博客文章,机场科普,VPN教程,品牌对比,排障指南,机场推荐",
    h1: "博客文章中心：机场选购、协议原理与排障指南（全部 100 篇）",
    activeNav: "blog",
    searchMeta: {
      category: "博客目录",
      keywords: "博客文章 机场科普 VPN教程 品牌对比 排障指南"
    },
    breadcrumbs: [
      { label: "首页", relPath: "index.html", canonicalPath: "/" },
      { label: "博客文章中心", canonicalPath: "/blog/" }
    ],
    bodyHtml: (root) => `
    <section class="section">
      <div class="container" data-portal-scope="blogs">
        ${renderBreadcrumbHtml(
          [
            { label: "首页", relPath: "index.html" },
            { label: "博客文章中心" }
          ],
          root
        )}
        <h1>博客文章中心：机场选购、协议原理与排障指南（全部 ${all100Metas.length} 篇）</h1>
        <p class="hero-lead">覆盖选购核查、底层协议、AI/开发场景、流媒体合规、14 家品牌对比、安全防骗及日常排障测速。支持顶部标签胶囊筛选、实时检索与紧凑列表切换。最后更新：${UPDATED_DATE}。</p>

        <div class="portal-toolbar">
          <div class="filter-pills" role="group" aria-label="文章分类筛选">
            <button type="button" class="pill-btn is-active" data-filter-tag="all" aria-pressed="true">全部 (${all100Metas.length})</button>
            ${categories
              .map(
                (c) =>
                  `<button type="button" class="pill-btn" data-filter-tag="${catSlug(c)}" aria-pressed="false">${escapeHtml(c)} (${all100Metas.filter((m) => m.category === c).length})</button>`
              )
              .join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem">
            <label class="skip-link" for="blogsFilterInput">筛选文章</label>
            <input id="blogsFilterInput" class="input-control" type="search" placeholder="输入关键词过滤 100 篇文章..." data-hub-filter-input>
            <span class="card-meta" data-filter-count>当前显示 ${all100Metas.length} 项</span>
            <div class="view-toggle" role="group" aria-label="视图切换">
              <button type="button" class="view-btn is-active" data-view-btn="list" aria-pressed="true">紧凑列表</button>
              <button type="button" class="view-btn" data-view-btn="cards" aria-pressed="false">卡片视图</button>
            </div>
          </div>
        </div>

        <div class="compact-list" data-view-panel="list">
          ${all100Metas
            .map(
              (item) => `
          <div class="compact-row" data-item-id="${item.slug}" data-tags="${catSlug(item.category)}" data-search="${escapeHtml(`${item.title} ${item.summary} ${item.category}`)}">
            <div>
              <span class="badge badge-blue" style="margin-right:0.45rem">${escapeHtml(item.category)}</span>
              <a href="${root}blog/${item.slug}/index.html"><strong>${escapeHtml(item.title)}</strong></a>
              <div class="card-meta">${escapeHtml(item.summary)}</div>
            </div>
            <a class="btn btn-secondary btn-sm" href="${root}blog/${item.slug}/index.html">阅读 →</a>
          </div>`
            )
            .join("")}
        </div>

        <div class="grid grid-3 is-hidden" data-view-panel="cards">
          ${all100Metas
            .map(
              (item) => `
          <article class="card" data-item-id="${item.slug}" data-tags="${catSlug(item.category)}" data-search="${escapeHtml(`${item.title} ${item.summary} ${item.category}`)}">
            <div class="card-meta"><span class="badge badge-blue">${escapeHtml(item.category)}</span></div>
            <h2 class="card-title" style="font-size:1.02rem"><a href="${root}blog/${item.slug}/index.html">${escapeHtml(item.title)}</a></h2>
            <p>${escapeHtml(item.summary)}</p>
            <div class="card-footer"><a href="${root}blog/${item.slug}/index.html">阅读全文 →</a></div>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </section>`
  };
}
