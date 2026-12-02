export interface Plan {
  name: string;
  billingCycle: "monthly" | "quarterly" | "yearly" | "pay-as-you-go" | "unverified";
  price?: number;
  currency?: string;
  trafficGb?: number;
  multiplierNote: string;
  deviceLimit?: string;
  verified: boolean;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  categoryLabel: string;
  lineType: string;
  description: string;
  officialUrl?: string;
  affiliateUrl?: string;
  startingPrice?: number;
  currency?: string;
  plans: Plan[];
  protocols: string[];
  regions: string[];
  deviceLimit?: string;
  aiSupport?: string[];
  streamingSupport?: string[];
  advantages: string[];
  disadvantages: string[];
  suitableFor: string[];
  sources: string[];
  lastVerified?: string;
  testStatus: "tested" | "official-data" | "unverified";
}

export const UNVERIFIED_TEXT = "尚未核实";

/**
 * 统一机场数据源（Single Source of Truth）
 * 注意：当前站点未录入未经核实的商业品牌报价或虚构测速数据。
 * 所有示例档案均标注 testStatus: "unverified"，等待站长填入经核实的官方资料或实测结果。
 */
export const AIRPORTS: Airport[] = [
  {
    id: "transit-standard",
    name: "中转均衡型机场（待核实档案 A）",
    slug: "transit-standard",
    categoryLabel: "均衡中转档案",
    lineType: "国内 BGP/Anycast 入口中转 + 海外落地节点（具体厂商尚未核实）",
    description:
      "用于记录采用国内多线中转架构、面向日常网页浏览、开发文档检索与轻中度影音需求的均衡型机场商家档案。目前具体商家名称、套餐定价与测速结果尚未核实。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "入门月付套餐（待核实）",
        billingCycle: "monthly",
        price: undefined,
        currency: "CNY",
        trafficGb: undefined,
        multiplierNote: "常规节点多为 1x，特殊落地倍率尚未核实",
        deviceLimit: UNVERIFIED_TEXT,
        verified: false
      },
      {
        name: "标准月付套餐（待核实）",
        billingCycle: "monthly",
        price: undefined,
        currency: "CNY",
        trafficGb: undefined,
        multiplierNote: "需核实是否区分高峰倍率或高倍率家宽节点",
        deviceLimit: UNVERIFIED_TEXT,
        verified: false
      }
    ],
    protocols: ["Shadowsocks (AEAD)", "Trojan", "VLESS / Reality（视具体商家而定）"],
    regions: ["中国香港（待核实）", "新加坡（待核实）", "日本（待核实）", "美国（待核实）"],
    deviceLimit: UNVERIFIED_TEXT,
    aiSupport: ["具体节点 IP 纯净度与地区支持尚未核实"],
    streamingSupport: ["流媒体解锁状态需实测确认，当前尚未核实"],
    advantages: [
      "国内入口中转在电信/联通/移动三网环境下通常较纯直连更稳",
      "支持通用 Clash / Mihomo / Shadowrocket 订阅格式（具体以商家为准）",
      "作为均衡型档位，适合优先支持月付的低风险试用需求"
    ],
    disadvantages: [
      "具体商家实体、可用率与晚高峰丢包率尚未核实",
      "中转入口带宽若超售严重，高峰期仍可能出现明显降速",
      "落地 IP 是否被 AI 或流媒体风控需逐地区核查"
    ],
    suitableFor: [
      "日常查阅资料、跨境办公与 GitHub/文档检索用户",
      "希望从月付起步、避免一次性长周期风险的新手用户",
      "需要多终端订阅同步的 Windows / macOS / iOS / Android 用户"
    ],
    sources: [
      "站内架构评估模板（未包含商业报价）",
      "待站长补充：商家官网公开套餐页与实际订阅测试记录"
    ],
    lastVerified: UNVERIFIED_TEXT,
    testStatus: "unverified"
  },
  {
    id: "iepl-premium",
    name: "IEPL/IPLC 专线型机场（待核实档案 B）",
    slug: "iepl-premium",
    categoryLabel: "高端专线档案",
    lineType: "跨境专线传输（IEPL / IPLC 架构，具体厂商尚未核实）",
    description:
      "用于收录采用跨境专线、主打低抖动、低丢包与高晚高峰稳定性的中高端机场档案。该类型通常定价高于普通中转，具体商家资费与延迟数据尚未核实。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "专线标准月付（待核实）",
        billingCycle: "monthly",
        price: undefined,
        currency: "CNY",
        trafficGb: undefined,
        multiplierNote: "部分专线节点可能采用 1.5x–3x 流量倍率，尚未核实",
        deviceLimit: UNVERIFIED_TEXT,
        verified: false
      },
      {
        name: "大流量商务档（待核实）",
        billingCycle: "quarterly",
        price: undefined,
        currency: "CNY",
        trafficGb: undefined,
        multiplierNote: "需核实团队/多设备并发限制与倍率规则",
        deviceLimit: UNVERIFIED_TEXT,
        verified: false
      }
    ],
    protocols: ["Trojan", "Shadowsocks 2022", "Snell / VLESS（视具体商家而定）"],
    regions: ["中国香港专线（待核实）", "日本东京/大阪（待核实）", "新加坡（待核实）", "美国西海岸（待核实）"],
    deviceLimit: UNVERIFIED_TEXT,
    aiSupport: ["需核实是否提供独立低风控落地用于 ChatGPT / Claude"],
    streamingSupport: ["需核实原生解锁节点倍率及 4K 连续播放表现"],
    advantages: [
      "专线链路绕开公网拥塞节点，理论上在晚高峰与特殊时期更稳定",
      "适合对延迟抖动敏感的远程会议、SSH 终端与实时开发场景",
      "通常配备多入口冗余以降低单点线路故障影响"
    ],
    disadvantages: [
      "成本较高，实际每 GB 费用需结合流量倍率重新折算",
      "具体专线真实性与冗余数量目前尚未核实",
      "部分商家限制同时在线 IP 数或绑定设备数"
    ],
    suitableFor: [
      "跨境远程办公、外贸团队与高频 SSH/API 开发人员",
      "对晚高峰稳定性要求高于绝对低价的长期用户",
      "需要清晰线路冗余说明的进阶用户"
    ],
    sources: [
      "站内专线评估框架（未包含商业报价）",
      "待站长补充：专线实测 Traceroute / 晚高峰丢包与官网套餐截图"
    ],
    lastVerified: UNVERIFIED_TEXT,
    testStatus: "unverified"
  },
  {
    id: "budget-entry",
    name: "入门低预算型机场（待核实档案 C）",
    slug: "budget-entry",
    categoryLabel: "低预算入门档案",
    lineType: "公网直连或轻量单线中转（具体厂商尚未核实）",
    description:
      "用于记录面向轻度搜索、备用线路与极低月付预算需求的入门级机场档案。低价档位容易存在超售或倍率陷阱，所有价格与可用性指标尚未核实。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "轻量月付基础档（待核实）",
        billingCycle: "monthly",
        price: undefined,
        currency: "CNY",
        trafficGb: undefined,
        multiplierNote: "需重点核实是否存在隐藏倍率或限速阈值",
        deviceLimit: UNVERIFIED_TEXT,
        verified: false
      }
    ],
    protocols: ["VLESS / Reality", "Hysteria2", "Shadowsocks"],
    regions: ["美国（待核实）", "新加坡（待核实）", "日本或冷门地区（待核实）"],
    deviceLimit: UNVERIFIED_TEXT,
    aiSupport: ["低价共享 IP 常触发人机验证，实际支持情况尚未核实"],
    streamingSupport: ["多数低预算节点不保证流媒体解锁，当前尚未核实"],
    advantages: [
      "如果支持纯月付，试错成本较低，适合作为备用线路评估",
      "部分轻量机场会使用 Hysteria2 等抗丢包协议改善直连体验"
    ],
    disadvantages: [
      "具体商家运营时长与售后响应速度尚未核实",
      "低价套餐常见带宽上限、晚高峰降速或仅限少设备连接",
      "禁止将未核实的低价年付套餐当作高性价比推荐"
    ],
    suitableFor: [
      "仅用于文字检索、收发邮件或当作第二备用节点的用户",
      "明确接受晚高峰波动、优先控制月度开支的用户"
    ],
    sources: [
      "站内低预算风险核查框架（未包含商业报价）",
      "待站长补充：实际月付账单、协议配置与限速核查结果"
    ],
    lastVerified: UNVERIFIED_TEXT,
    testStatus: "unverified"
  },
  {
    id: "ai-streaming",
    name: "AI 与流媒体优化型机场（待核实档案 D）",
    slug: "ai-streaming",
    categoryLabel: "AI/流媒体专项档案",
    lineType: "中转 + 原生/家宽/洁净出口落地（具体厂商尚未核实）",
    description:
      "用于记录针对 ChatGPT、Claude、Gemini 等 AI 服务及 Netflix、Disney+ 流媒体进行落地 IP 划分的专项机场档案。具体解锁状态与风控表现尚未核实。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "AI/影音常规月付（待核实）",
        billingCycle: "monthly",
        price: undefined,
        currency: "CNY",
        trafficGb: undefined,
        multiplierNote: "家宽或特殊落地常见 2x–5x 倍率，尚未核实",
        deviceLimit: UNVERIFIED_TEXT,
        verified: false
      }
    ],
    protocols: ["Trojan", "VLESS", "Shadowsocks"],
    regions: ["美国（待核实）", "日本（待核实）", "新加坡（待核实）", "台湾/欧洲（待核实）"],
    deviceLimit: UNVERIFIED_TEXT,
    aiSupport: ["需分别核实 OpenAI / Anthropic / Google Gemini 可用性，当前尚未核实"],
    streamingSupport: ["需分别核实 Netflix 非自制剧、Disney+、YouTube Premium 地区，当前尚未核实"],
    advantages: [
      "在节点命名上通常会区分 AI 专用或流媒体落地，便于配置分流规则",
      "可避免将香港节点误用于不支持香港地区的 AI 服务"
    ],
    disadvantages: [
      "AI 与流媒体风控动态变化极快，无法凭宣传长期保证",
      "高倍率家宽节点会显著拉高实际每 GB 成本",
      "当前档案中具体商家的 IP 类型与解锁率尚未核实"
    ],
    suitableFor: [
      "经常使用海外 AI 工具且需要分流隔离地区的开发者与创作者",
      "关注特定地区流媒体内容可用性的家庭影音用户"
    ],
    sources: [
      "站内 AI 与流媒体合规/IP 核查清单（未包含商业报价）",
      "待站长补充：分流规则验证与出口 IP 归属测试记录"
    ],
    lastVerified: UNVERIFIED_TEXT,
    testStatus: "unverified"
  },
  {
    id: "pay-as-you-go",
    name: "不限时按量付费型机场（待核实档案 E）",
    slug: "pay-as-you-go",
    categoryLabel: "按量不限时档案",
    lineType: "按总流量计费不重置周期（具体厂商尚未核实）",
    description:
      "用于记录提供一次性购买流量包、不按月清零流量的按量付费型机场档案。按量套餐不与月付套餐直接混淆计价，当前具体流量包价格与有效期条款尚未核实。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "不限时流量包（待核实）",
        billingCycle: "pay-as-you-go",
        price: undefined,
        currency: "CNY",
        trafficGb: undefined,
        multiplierNote: "按实际扣减倍率消耗一次性流量池，尚未核实",
        deviceLimit: UNVERIFIED_TEXT,
        verified: false
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "VLESS"],
    regions: ["中国香港（待核实）", "新加坡（待核实）", "日本（待核实）", "美国（待核实）"],
    deviceLimit: UNVERIFIED_TEXT,
    aiSupport: ["视具体落地节点而定，当前尚未核实"],
    streamingSupport: ["视具体落地节点而定，当前尚未核实"],
    advantages: [
      "适合每月用量极低（如 5–20GB）且不希望浪费月付额度的用户",
      "常作为主力月付机场之外的应急备用订阅"
    ],
    disadvantages: [
      "单位 GB 价格通常高于常规月付，且仍受商家长期存续风险影响",
      "「不限时」不等于「永久保证在线」，仍需控制单次充值金额",
      "具体商家的流量有效期条款与最小购买门槛尚未核实"
    ],
    suitableFor: [
      "轻度查阅邮件、偶发登录海外工具的低频用户",
      "需要一条备用订阅防断联的开发者与出差人员"
    ],
    sources: [
      "站内按量套餐计价区分原则（未包含商业报价）",
      "待站长补充：商家服务条款中关于不限时清零与停服说明"
    ],
    lastVerified: UNVERIFIED_TEXT,
    testStatus: "unverified"
  }
];
