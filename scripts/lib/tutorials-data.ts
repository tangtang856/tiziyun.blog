import { ArticleConfig, buildArticlePage } from "./article-builder.js";
import { PageDef, UPDATED_DATE, escapeHtml, renderBreadcrumbHtml } from "./site-config.js";

export interface TutorialMeta {
  slug: string;
  title: string;
  summary: string;
  category: string;
}

export const EXISTING_5_TUTORIALS_META: TutorialMeta[] = [
  {
    slug: "windows",
    title: "Windows 机场客户端配置教程：Clash Verge Rev 与 v2rayN",
    summary: "Windows 10/11 下载校验、订阅导入、Rule 分流与系统代理基础步骤。",
    category: "桌面端客户端"
  },
  {
    slug: "macos",
    title: "macOS 机场客户端配置教程：M 系列芯片适配与 TUN 说明",
    summary: "Apple Silicon 原生架构适配、Terminal 环境变量与睡眠断连排查。",
    category: "桌面端客户端"
  },
  {
    slug: "android",
    title: "Android 手机机场节点配置教程：Clash Meta 与电池优化",
    summary: "安卓导入订阅、分应用代理与防止锁屏杀后台设置。",
    category: "移动端与电视端"
  },
  {
    slug: "ios",
    title: "iOS / iPhone 机场配置教程：Shadowrocket 与 Stash 导入",
    summary: "外区 Apple ID 获取正版客户端、小火箭 Config 分流与按需连接。",
    category: "移动端与电视端"
  },
  {
    slug: "subscription-rules",
    title: "机场订阅与分流规则教程：Rule / Global / Direct 详解",
    summary: "分流模式差异、策略组选择与订阅 Token 安全保护规范。",
    category: "规则原理与排障"
  }
];

const NEW_25_TUTORIALS: { meta: TutorialMeta; cfg: ArticleConfig }[] = [
  {
    meta: {
      slug: "clash-verge-rev-tun",
      title: "Clash Verge Rev 开启服务模式与 TUN 虚拟网卡完整教程",
      summary: "解决命令行、Docker、游戏及桌面客户端不读取系统代理的问题。",
      category: "桌面端客户端"
    },
    cfg: {
      filePath: "guides/clash-verge-rev-tun/index.html",
      canonicalPath: "/guides/clash-verge-rev-tun/",
      title: "Clash Verge Rev 开启服务模式与 TUN 虚拟网卡教程 | tiziyun.blog",
      description: "详解 Windows 与 macOS 上 Clash Verge Rev 安装 Service Mode 服务模式、启用 TUN 虚拟网卡接管全局流量与排查权限冲突。",
      h1: "Clash Verge Rev 开启服务模式与 TUN 虚拟网卡教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "桌面端教程",
      searchKeywords: "Clash Verge Rev TUN模式 服务模式 虚拟网卡 桌面代理",
      directAnswer: "开启 Clash Verge Rev 的 TUN 模式前必须先安装「服务模式（Service Mode）」，并建议在「设置 → Tun 模式设置」中将堆栈（Stack）设为 mixed 或 system，同时关闭多余的系统代理避免双重转发。",
      toc: [
        { id: "install-service", label: "1. 安装并激活服务模式" },
        { id: "tun-params", label: "2. TUN 核心参数配置建议" },
        { id: "verify-tun", label: "3. 验证终端与 DNS 是否生效" }
      ],
      relatedLinks: [
        { label: "基础：Windows 客户端教程", relPath: "guides/windows/index.html" },
        { label: "词条：TUN 虚拟网卡原理", relPath: "glossary/tun-mode/index.html" },
        { label: "教程：DNS 泄漏排查", relPath: "guides/dns-leak-check/index.html" }
      ],
      contentHtml: () => `
        <h2 id="install-service">1. 安装并激活服务模式</h2>
        <p>TUN 模式需要在操作系统网络层创建虚拟网卡（如 <code>Meta</code> 网卡），普通用户权限无法直接绑定底层路由表：</p>
        <ol>
          <li>打开 Clash Verge Rev，进入左侧「设置（Settings）」页面，找到「服务模式（Service Mode）」右侧的盾牌/安装按钮。</li>
          <li>点击安装并授权管理员（Windows UAC 或 macOS 管理员密码），看到状态变为绿色「已安装/运行中」后再返回。</li>
        </ol>
        <h2 id="tun-params">2. TUN 核心参数配置建议</h2>
        <ul>
          <li><strong>堆栈类型（Stack）：</strong>Windows 下推荐 <code>mixed</code>（TCP 走 system、UDP 走 gVisor），兼顾稳定性与兼容性。</li>
          <li><strong>严格路由（Strict Route）：</strong>开启后可阻止部分本地应用绕过虚拟网卡直连，减少泄漏。</li>
          <li><strong>自动设置系统 DNS：</strong>建议开启，并确认配置文件中已启用 <code>dns.enable: true</code>，否则浏览器可能出现域名无法解析。</li>
        </ul>
        <h2 id="verify-tun">3. 验证终端与 DNS 是否生效</h2>
        <p>启用 TUN 开关后可先关闭「系统代理」，在终端执行 <code>curl -I https://www.google.com</code> 测试是否返回 <code>200 OK</code>，再检查国内网站是否仍保持 Rule 直连低延迟。</p>`
    }
  },
  {
    meta: {
      slug: "v2rayn-routing",
      title: "v2rayN 自定义路由规则与绕过大陆域名/IP 配置教程",
      summary: "掌握 v2rayN 路由模式选择、geosite:cn 直连规则及内核切换技巧。",
      category: "桌面端客户端"
    },
    cfg: {
      filePath: "guides/v2rayn-routing/index.html",
      canonicalPath: "/guides/v2rayn-routing/",
      title: "v2rayN 自定义路由规则与绕过大陆配置教程 | tiziyun.blog",
      description: "手把手配置 v2rayN 的绕过大陆（Bypass mainland）路由、更新 GeoIP/Geosite 数据库以及添加自定义直连或代理域名规则。",
      h1: "v2rayN 自定义路由规则与绕过大陆域名/IP 配置教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "桌面端教程",
      searchKeywords: "v2rayN 路由规则 绕过大陆 geosite geoip 自定义分流",
      directAnswer: "v2rayN 默认若设为「全局」会导致国内流量绕远；在底部状态栏将路由切换为「绕过大陆（Bypass mainland）」并定期在「检查更新」中同步 GeoFiles，即可自动实现国内外分流。",
      toc: [
        { id: "routing-mode", label: "1. 选择正确的系统代理与路由模式" },
        { id: "custom-rules", label: "2. 添加自定义直连或指定走代理域名" },
        { id: "core-select", label: "3. Xray 与 sing-box 内核切换" }
      ],
      relatedLinks: [
        { label: "基础：Windows 客户端入门", relPath: "guides/windows/index.html" },
        { label: "教程：微信与国内应用直连", relPath: "guides/wechat-domestic-bypass/index.html" },
        { label: "词条：常见代理协议对比", relPath: "glossary/proxy-protocols/index.html" }
      ],
      contentHtml: () => `
        <h2 id="routing-mode">1. 选择正确的系统代理与路由模式</h2>
        <ol>
          <li>底部「系统代理」选择「自动配置系统代理」。</li>
          <li>右侧「路由」下拉框选择「绕过大陆（V4/全局绕过大陆）」，切勿长期停留在「全局（Global）」。</li>
          <li>若新域名未被正确分流，点击顶部「检查更新 → 更新 GeoFiles」同步最新 <code>geosite.dat</code> 与 <code>geoip.dat</code>。</li>
        </ol>
        <h2 id="custom-rules">2. 添加自定义直连或指定走代理域名</h2>
        <p>进入「设置 → 路由设置 → 基础规则」，点击新增规则：</p>
        <ul>
          <li>需要强制走代理（outboundTag = <code>proxy</code>）：在域名框填入 <code>domain:openai.com</code> 或 <code>geosite:google</code>。</li>
          <li>需要强制直连（outboundTag = <code>direct</code>）：填入公司内网域名或国内网盘域名，并确保该规则排序位于默认兜底规则之前。</li>
        </ul>
        <h2 id="core-select">3. Xray 与 sing-box 内核切换</h2>
        <p>若订阅中包含 Hysteria2 或 TUIC 节点，需在「设置 → Core 类型设置」中确认对应协议已绑定支持它的内核（如 <code>sing_box</code>），否则测速会提示不支持。</p>`
    }
  },
  {
    meta: {
      slug: "mihomo-party",
      title: "Mihomo Party 桌面端安装、覆写脚本与节点测速教程",
      summary: "新一代 Mihomo 内核图形客户端的订阅管理、覆写规则与测速 URL 设置。",
      category: "桌面端客户端"
    },
    cfg: {
      filePath: "guides/mihomo-party/index.html",
      canonicalPath: "/guides/mihomo-party/",
      title: "Mihomo Party 桌面端安装、覆写脚本与测速教程 | tiziyun.blog",
      description: "介绍 Mihomo Party（Windows/macOS/Linux）客户端的安装、内置内核优势、JS/YAML 覆写功能使用以及准确节点延迟测试设置。",
      h1: "Mihomo Party 桌面端安装、覆写脚本与节点测速教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "桌面端教程",
      searchKeywords: "Mihomo Party Clash Meta 覆写脚本 节点测速",
      directAnswer: "Mihomo Party 原生内置 Mihomo 内核与清晰的分流覆写机制，导入机场订阅后只需为订阅绑定「覆写（Override）」即可在不修改原订阅链接的前提下自动注入 AI、流媒体或直连规则。",
      toc: [
        { id: "install-mp", label: "1. 安装与订阅导入" },
        { id: "override-mp", label: "2. 覆写（Override）无损改规则" },
        { id: "latency-url", label: "3. 测速地址与并发控制" }
      ],
      relatedLinks: [
        { label: "教程：Fake-IP 与 Redir-Host 区别", relPath: "guides/fake-ip-vs-redir-host/index.html" },
        { label: "教程：订阅链接安全规范", relPath: "guides/subscription-rules/index.html" }
      ],
      contentHtml: () => `
        <h2 id="install-mp">1. 安装与订阅导入</h2>
        <p>从官方 GitHub Release 获取对应系统架构包安装后，在「订阅管理」粘贴机场 Clash 订阅链接。建议开启「自动更新」并设定 12–24 小时同步一次。</p>
        <h2 id="override-mp">2. 覆写（Override）无损改规则</h2>
        <p>每次更新订阅都会覆盖本地对配置文件的手动修改。使用「覆写」功能可将自定义规则独立保存，每次更新订阅后由客户端自动合并注入，特别适合为特定域名补充直连或固定 AI 策略组。</p>
        <h2 id="latency-url">3. 测速地址与并发控制</h2>
        <p>延迟测试建议使用返回 <code>204 No Content</code> 的轻量地址（如 <code>http://www.gstatic.com/generate_204</code>），避免使用大型首页做批量并发测速造成节点瞬时负载升高。</p>`
    }
  },
  {
    meta: {
      slug: "shadowrocket-rules",
      title: "Shadowrocket 小火箭分流规则订阅、模块与按需连接教程",
      summary: "详解小火箭远程规则配置、屏蔽广告与自动切 Wi-Fi/蜂窝规则。",
      category: "移动端与电视端"
    },
    cfg: {
      filePath: "guides/shadowrocket-rules/index.html",
      canonicalPath: "/guides/shadowrocket-rules/",
      title: "Shadowrocket 小火箭分流规则、模块与按需连接教程 | tiziyun.blog",
      description: "iOS Shadowrocket 进阶指南：如何切换高质量远程分流配置、编写自定义规则、启用按需连接以及防止后台流量偷跑。",
      h1: "Shadowrocket 小火箭分流规则订阅、模块与按需连接教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "移动端教程",
      searchKeywords: "Shadowrocket 小火箭 分流规则 按需连接 iOS 模块",
      directAnswer: "小火箭默认内置的简化规则对国内新域名和 AI 平台区分不够精细；在「配置」页添加并启用主流开源分流规则，并在「按需连接」中设置特定 Wi-Fi 自动化，可兼顾省电与精准分流。",
      toc: [
        { id: "remote-conf", label: "1. 加载并启用远程规则配置" },
        { id: "on-demand", label: "2. 按需连接与特定 Wi-Fi 规则" },
        { id: "sub-update", label: "3. 节点测速与连通性模式" }
      ],
      relatedLinks: [
        { label: "基础：iOS 机场配置入门", relPath: "guides/ios/index.html" },
        { label: "教程：ChatGPT App 分流规则", relPath: "guides/chatgpt-app-routing/index.html" }
      ],
      contentHtml: () => `
        <h2 id="remote-conf">1. 加载并启用远程规则配置</h2>
        <ol>
          <li>打开 Shadowrocket 底部「配置」标签，点击右上角「+」粘贴可靠的远程 <code>.conf</code> 规则链接下载。</li>
          <li>点击下载后的配置文件选择「使用配置」，随后返回首页确认「全局路由」为 <strong>配置（Config）</strong>。</li>
        </ol>
        <h2 id="on-demand">2. 按需连接与特定 Wi-Fi 规则</h2>
        <p>进入「设置 → 按需连接」，开启「按需连接」后可在切换蜂窝与 Wi-Fi 时自动重连，避免网络切换瞬间的断网假死；若公司或学校内网需禁用代理，可将对应 SSID 加入忽略列表。</p>
        <h2 id="sub-update">3. 节点测速与连通性模式</h2>
        <p>在「设置 → 测速方法」中建议选择 <code>CONNECT</code> 真实握手测速而非纯 ICMP Ping，能更准确反映机场中转链路实际响应速度。</p>`
    }
  },
  {
    meta: {
      slug: "stash-ios-config",
      title: "Stash iOS 客户端覆写（Override）与策略组自动测速教程",
      summary: "在 iPhone 上用 Clash 生态规则管理多策略组与自动故障切换。",
      category: "移动端与电视端"
    },
    cfg: {
      filePath: "guides/stash-ios-config/index.html",
      canonicalPath: "/guides/stash-ios-config/",
      title: "Stash iOS 客户端覆写与策略组自动测速教程 | tiziyun.blog",
      description: "Stash iOS 客户端实用教程：直接复用机场 Clash YAML 订阅、配置 URL-Test 自动测速策略组以及用覆写分离 AI 与流媒体节点。",
      h1: "Stash iOS 客户端覆写（Override）与策略组自动测速教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "移动端教程",
      searchKeywords: "Stash iOS Clash规则 覆写 自动测速",
      directAnswer: "Stash 原生兼容桌面端 Clash YAML 配置与 Rule Providers，无需订阅转换即可直接导入机场 Clash 托管链接，并通过覆写文件统一管理规则扩展。",
      toc: [
        { id: "stash-import", label: "1. 直接导入 Clash 订阅" },
        { id: "stash-override", label: "2. 使用覆写追加自定义规则" }
      ],
      relatedLinks: [
        { label: "教程：iOS 客户端基础入门", relPath: "guides/ios/index.html" },
        { label: "教程：Apple TV 代理配置", relPath: "guides/apple-tv-proxy/index.html" }
      ],
      contentHtml: () => `
        <h2 id="stash-import">1. 直接导入 Clash 订阅</h2>
        <p>在 Stash「设置 → 配置文件」中粘贴机场提供的 Clash 订阅地址并更新，系统会自动解析所有 Proxy 与 Proxy Groups，桌面端与手机端体验高度一致。</p>
        <h2 id="stash-override">2. 使用覆写追加自定义规则</h2>
        <p>进入「覆写（Override）」新建脚本或 YAML 片段，可将工作域名、AI 平台规则绑定到指定美日节点策略组，而不会因机场更新订阅被冲掉。</p>`
    }
  },
  {
    meta: {
      slug: "sing-box-client",
      title: "Sing-box 全平台配置入门：JSON 结构与 Clash 订阅转换说明",
      summary: "了解新一代通用代理内核 Sing-box 的配置文件结构与多端部署思路。",
      category: "桌面端客户端"
    },
    cfg: {
      filePath: "guides/sing-box-client/index.html",
      canonicalPath: "/guides/sing-box-client/",
      title: "Sing-box 全平台配置入门与订阅转换说明 | tiziyun.blog",
      description: "介绍 Sing-box（SFI / SFA / SFM）客户端的 JSON 配置结构、Rule-Set 新规则格式以及机场订阅转换的实用注意事项。",
      h1: "Sing-box 全平台配置入门：JSON 结构与 Clash 订阅转换说明",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "桌面端教程",
      searchKeywords: "Sing-box SFI SFA JSON配置 订阅转换",
      directAnswer: "Sing-box 官方客户端（SFI/SFA/SFM）使用 JSON 配置而非 Clash YAML；如果机场尚未直接提供 Sing-box 订阅，需通过可靠订阅转换工具或使用集成内核的 Nekobox/Mihomo Party 加载。",
      toc: [
        { id: "sb-struct", label: "1. Sing-box JSON 核心模块" },
        { id: "sb-convert", label: "2. Clash 与 Sing-box 订阅兼容方案" }
      ],
      relatedLinks: [
        { label: "教程：订阅转换工具指南", relPath: "guides/subscription-converter/index.html" },
        { label: "文章：Mihomo vs Sing-box 对比", relPath: "blog/clash-mihomo-vs-singbox/index.html" }
      ],
      contentHtml: () => `
        <h2 id="sb-struct">1. Sing-box JSON 核心模块</h2>
        <p>标准 Sing-box 配置主要由 <code>dns</code>、<code>inbounds</code>（含 TUN/Mixed）、<code>outbounds</code>（代理节点与策略组）以及 <code>route</code>（含 <code>rule_set</code>）四部分组成，内存占用极低。</p>
        <h2 id="sb-convert">2. Clash 与 Sing-box 订阅兼容方案</h2>
        <p>若你的机场只下发 Clash YAML 订阅，最稳妥的方法是确认订阅转换后端是否受信任（或自建转换服务），避免将携带 Token 的订阅地址输入未知第三方网页。</p>`
    }
  },
  {
    meta: {
      slug: "nekobox-android",
      title: "Nekobox 安卓客户端多协议（VLESS/Hysteria2）与分应用代理教程",
      summary: "基于 sing-box 内核的安卓开源客户端完整配置与弱网优化。",
      category: "移动端与电视端"
    },
    cfg: {
      filePath: "guides/nekobox-android/index.html",
      canonicalPath: "/guides/nekobox-android/",
      title: "Nekobox 安卓客户端多协议与分应用代理教程 | tiziyun.blog",
      description: "Android 开源代理客户端 Nekobox 安装、多协议订阅导入、分应用绕过国内 App 以及移动网络断流排查指南。",
      h1: "Nekobox 安卓客户端多协议（VLESS/Hysteria2）与分应用代理教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "移动端教程",
      searchKeywords: "Nekobox Android VLESS Hysteria2 分应用代理",
      directAnswer: "Nekobox（基于 sing-box）对 VLESS Reality 与 Hysteria2 等新协议支持极为完整，导入机场通用订阅后在「分应用代理」勾选仅需代理的应用或绕过国产应用即可大幅省流省电。",
      toc: [
        { id: "nb-sub", label: "1. 分组订阅导入与自动更新" },
        { id: "nb-apps", label: "2. 分应用代理最佳实践" }
      ],
      relatedLinks: [
        { label: "基础：Android 客户端入门", relPath: "guides/android/index.html" },
        { label: "词条：常见代理协议对比", relPath: "glossary/proxy-protocols/index.html" }
      ],
      contentHtml: () => `
        <h2 id="nb-sub">1. 分组订阅导入与自动更新</h2>
        <p>在 Nekobox 左上角菜单进入「分组 → 右上角新建分组」，选择类型为「订阅」，粘贴机场通用 Base64 或 Clash 订阅地址后点击更新，所有节点将独立归档在该分组内。</p>
        <h2 id="nb-apps">2. 分应用代理最佳实践</h2>
        <p>打开「设置 → 路由设置 → 分应用代理」，选择「绕过模式」并勾选微信、支付宝、银行及国内音视频 App，可彻底避免国内 App 走代理导致延迟升高或账单风控。</p>`
    }
  },
  {
    meta: {
      slug: "linux-desktop-proxy",
      title: "Ubuntu / Debian / Arch Linux 桌面与命令行代理配置教程",
      summary: "Linux 桌面端 Clash Verge Rev、系统环境变量与 systemd 服务代理设置。",
      category: "桌面端客户端"
    },
    cfg: {
      filePath: "guides/linux-desktop-proxy/index.html",
      canonicalPath: "/guides/linux-desktop-proxy/",
      title: "Linux（Ubuntu/Debian/Arch）桌面与命令行代理配置教程 | tiziyun.blog",
      description: "面向 Linux 用户的机场代理配置指南：安装 Clash Verge Rev AppImage/deb、配置 shell 环境变量、apt/pacman 走代理与 TUN 权限。",
      h1: "Ubuntu / Debian / Arch Linux 桌面与命令行代理配置教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "桌面端教程",
      searchKeywords: "Linux 梯子教程 Ubuntu 代理 Clash Verge apt 代理",
      directAnswer: "Linux 桌面发行版可直接使用 Clash Verge Rev（.deb/.AppImage）或 Mihomo 核心配合 systemd 运行；命令行工具如 curl、git 与 apt 需在环境变量或包管理器配置中显式指定本地端口或启用 TUN。",
      toc: [
        { id: "linux-gui", label: "1. 桌面端安装与 TUN 权限" },
        { id: "linux-cli", label: "2. Bash/Zsh 与 apt 代理设置" }
      ],
      relatedLinks: [
        { label: "教程：Git 与 SSH 代理配置", relPath: "guides/git-ssh-proxy/index.html" },
        { label: "教程：Docker 与 npm 代理配置", relPath: "guides/docker-npm-proxy/index.html" }
      ],
      contentHtml: () => `
        <h2 id="linux-gui">1. 桌面端安装与 TUN 权限</h2>
        <p>Ubuntu/Debian 用户可下载官方 <code>.deb</code> 包安装；若无图形界面（纯无头服务器），可使用 <code>mihomo</code> 二进制配合 <code>systemd</code> 托管运行并通过网页控制台切换节点。</p>
        <h2 id="linux-cli">2. Bash/Zsh 与 apt 代理设置</h2>
        <p>假设本地混合端口为 <code>7897</code>，临时使用 <code>apt</code> 更新海外源时可直接注入环境变量：</p>
        <pre><code>sudo http_proxy=http://127.0.0.1:7897 https_proxy=http://127.0.0.1:7897 apt update</code></pre>`
    }
  },
  {
    meta: {
      slug: "openwrt-passwall",
      title: "OpenWrt 软路由 PassWall 导入机场订阅与局域网分流教程",
      summary: "在 OpenWrt 路由器上集中管理家庭全屋设备代理与分流策略。",
      category: "软路由与网关"
    },
    cfg: {
      filePath: "guides/openwrt-passwall/index.html",
      canonicalPath: "/guides/openwrt-passwall/",
      title: "OpenWrt 软路由 PassWall 导入机场订阅教程 | tiziyun.blog",
      description: "OpenWrt PassWall 插件实操教程：添加机场订阅、配置 TCP/UDP 节点、设定绕过中国大陆列表及局域网访问控制。",
      h1: "OpenWrt 软路由 PassWall 导入机场订阅与局域网分流教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "软路由教程",
      searchKeywords: "OpenWrt PassWall 软路由 机场订阅 旁路由",
      directAnswer: "PassWall 适合在软路由上轻量稳定运行：在「节点订阅」导入机场通用订阅链接，开启「中国列表外」或 GFW/大陆白名单分流，并在「访问控制」中为需要直连的 NAS 或机顶盒单独放行。",
      toc: [
        { id: "pw-sub", label: "1. 节点订阅与协议内核准备" },
        { id: "pw-dns", label: "2. 分流模式与 DNS 防污染设置" }
      ],
      relatedLinks: [
        { label: "教程：OpenClash 模式对比", relPath: "guides/openwrt-openclash/index.html" },
        { label: "文章：软路由 vs 单设备代理", relPath: "blog/router-proxy-vs-device-proxy/index.html" }
      ],
      contentHtml: () => `
        <h2 id="pw-sub">1. 节点订阅与协议内核准备</h2>
        <p>导入订阅前确认路由器固件已安装对应的 <code>xray-core</code> 或 <code>sing-box</code> 内核组件，否则 VLESS Reality / Hysteria2 节点在保存后会无法启动。</p>
        <h2 id="pw-dns">2. 分流模式与 DNS 防污染设置</h2>
        <p>日常家庭网络推荐「中国列表外（绕过大陆 IP/域名）」模式，并在 PassWall 访问控制里将国内下载机（如 PT/NAS）设为「不走代理」，防止后台上传下载意外耗尽机场流量。</p>`
    }
  },
  {
    meta: {
      slug: "openwrt-openclash",
      title: "OpenClash（OpenWrt）Fake-IP 与 Redir-Host 模式配置对比教程",
      summary: "OpenWrt 下运行 Clash 规则生态的关键模式选择与局域网兼容性指南。",
      category: "软路由与网关"
    },
    cfg: {
      filePath: "guides/openwrt-openclash/index.html",
      canonicalPath: "/guides/openwrt-openclash/",
      title: "OpenClash Fake-IP 与 Redir-Host 模式配置对比教程 | tiziyun.blog",
      description: "详解 OpenWrt OpenClash 插件在旁路由与主路由模式下的 Fake-IP 和 Redir-Host 差异、内存占用控制及国内设备直连设置。",
      h1: "OpenClash（OpenWrt）Fake-IP 与 Redir-Host 模式配置对比教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "软路由教程",
      searchKeywords: "OpenClash OpenWrt Fake-IP Redir-Host 软路由",
      directAnswer: "OpenClash 在内网中有 NAS、远程唤醒或游戏机时建议先测试 Redir-Host（兼容）模式；追求极快域名响应与完整规则分流则优先选择 Fake-IP（增强）模式并将内网常见网段加入 Fake-IP-Filter。",
      toc: [
        { id: "oc-mode", label: "1. Fake-IP 与 Redir-Host 如何选" },
        { id: "oc-mem", label: "2. 小内存路由器防崩优化" }
      ],
      relatedLinks: [
        { label: "教程：Fake-IP 原理详解", relPath: "guides/fake-ip-vs-redir-host/index.html" },
        { label: "教程：PassWall 配置教程", relPath: "guides/openwrt-passwall/index.html" }
      ],
      contentHtml: () => `
        <h2 id="oc-mode">1. Fake-IP 与 Redir-Host 如何选</h2>
        <p>Fake-IP 会向内网客户端下发 <code>198.18.0.1/16</code> 保留网段虚拟 IP，省去首次 DNS 等待耗时；若遇到特定 IoT 设备、游戏机或企业 VPN 异常，可在「覆写设置」添加对应域名到 Fake-IP Filter 或切回 Redir-Host。</p>
        <h2 id="oc-mem">2. 小内存路由器防崩优化</h2>
        <p>如果路由器 RAM 小于 512MB，建议关闭 GeoSite 全量数据库自动加载，改用精简规则集，避免 OOM 进程被系统重启。</p>`
    }
  },
  {
    meta: {
      slug: "apple-tv-proxy",
      title: "Apple TV（tvOS）使用 Stash / Surge / 旁路由看 4K 流媒体教程",
      summary: "解决 Apple TV 无法直接安装普通代理的三种合规配置方案。",
      category: "移动端与电视端"
    },
    cfg: {
      filePath: "guides/apple-tv-proxy/index.html",
      canonicalPath: "/guides/apple-tv-proxy/",
      title: "Apple TV（tvOS）代理配置看 4K 流媒体教程 | tiziyun.blog",
      description: "tvOS 17+ 环境下配置 Apple TV 代理的完整方案：原生客户端 Stash/Surge/Shadowrocket for tvOS、局域网网关共享与独立流媒体策略组。",
      h1: "Apple TV（tvOS）使用 Stash / Surge / 旁路由看 4K 流媒体教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "移动端与电视端",
      searchKeywords: "Apple TV tvOS 代理 Stash 4K 流媒体 Netflix",
      directAnswer: "tvOS 17 及以上系统已原生支持安装网络扩展客户端（如 Stash for tvOS / Shadowrocket tvOS）；无需折腾旁路由也可直接同步手机端订阅，但需注意 4K 播放的高流量消耗与机场设备并发上限。",
      toc: [
        { id: "tv-native", label: "1. tvOS 原生 App 同步配置" },
        { id: "tv-gateway", label: "2. 使用 Mac/软路由作网关备选" }
      ],
      relatedLinks: [
        { label: "专题：流媒体解锁节点要求", relPath: "recommend/streaming/index.html" },
        { label: "文章：YouTube 4K 流量消耗换算", relPath: "blog/youtube-4k-bitrate-traffic/index.html" }
      ],
      contentHtml: () => `
        <h2 id="tv-native">1. tvOS 原生 App 同步配置</h2>
        <p>在 Apple TV 使用同一外区 Apple ID 下载已购买的 tvOS 客户端，开启后通过 iPhone 扫码或局域网网页输入订阅地址即可完成配置，并占用机场套餐 1 个在线设备名额。</p>
        <h2 id="tv-gateway">2. 使用 Mac/软路由作网关备选</h2>
        <p>若希望电视、游戏机共享同一入口且不单独占用设备并发计数，可将 Apple TV 的「配置 IP」改为手动，网关与 DNS 指向同一局域网下已开启 TUN + 局域网允许的软路由 IP。</p>`
    }
  },
  {
    meta: {
      slug: "git-ssh-proxy",
      title: "Git、SSH 与 GitHub 加速代理配置（HTTPS 与 SSH 端口分离教程）",
      summary: "彻底解决 git clone 超时、git push 断连及 SSH 22 端口被阻断问题。",
      category: "开发者与 AI 分流"
    },
    cfg: {
      filePath: "guides/git-ssh-proxy/index.html",
      canonicalPath: "/guides/git-ssh-proxy/",
      title: "Git、SSH 与 GitHub 加速代理配置教程 | tiziyun.blog",
      description: "开发者实战教程：为 Git HTTPS 协议配置 socks5h/http 代理，以及通过 ssh config ProxyCommand 让 git@github.com 走 443 或本地代理。",
      h1: "Git、SSH 与 GitHub 加速代理配置（HTTPS 与 SSH 端口分离教程）",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "开发者教程",
      searchKeywords: "Git代理 SSH代理 GitHub加速 git clone 超时",
      directAnswer: "不要全局给 Git 设死代理（会影响国内公司内网 GitLab）；最优雅的做法是仅针对 `github.com` 域名配置 HTTPS 代理，并在 `~/.ssh/config` 中用 `ProxyCommand` 让 SSH 走本地 SOCKS5/HTTP 端口。",
      toc: [
        { id: "git-https", label: "1. 仅对 GitHub 配置 HTTPS 代理" },
        { id: "git-ssh", label: "2. SSH 走本地代理或 443 端口" }
      ],
      relatedLinks: [
        { label: "文章：GitHub Clone 慢全排查", relPath: "blog/github-clone-slow-fix/index.html" },
        { label: "教程：Docker 与 npm 代理设置", relPath: "guides/docker-npm-proxy/index.html" }
      ],
      contentHtml: () => `
        <h2 id="git-https">1. 仅对 GitHub 配置 HTTPS 代理</h2>
        <p>假设本地代理端口为 <code>7897</code>，在终端仅针对 GitHub 生效（不影响 Gitee 或内网仓库）：</p>
        <pre><code>git config --global http.https://github.com.proxy http://127.0.0.1:7897</code></pre>
        <h2 id="git-ssh">2. SSH 走本地代理或 443 端口</h2>
        <p>在 <code>~/.ssh/config</code> 添加以下配置（Windows Git Bash 可使用自带 <code>connect.exe</code>）：</p>
        <pre><code>Host github.com
  User git
  Hostname ssh.github.com
  Port 443
  ProxyCommand connect -S 127.0.0.1:7897 %h %p</code></pre>`
    }
  },
  {
    meta: {
      slug: "docker-npm-proxy",
      title: "Docker Desktop、npm、pip 与 Go Module 走本地代理设置教程",
      summary: "正确设置容器守护进程代理与包管理器环境变量。",
      category: "开发者与 AI 分流"
    },
    cfg: {
      filePath: "guides/docker-npm-proxy/index.html",
      canonicalPath: "/guides/docker-npm-proxy/",
      title: "Docker、npm、pip 与 Go Module 代理设置教程 | tiziyun.blog",
      description: "详解 Docker Desktop 手动配置 HTTP/HTTPS Proxy、Linux systemd dockerd 代理以及 npm、pip、Go proxy 的差异与搭配方式。",
      h1: "Docker Desktop、npm、pip 与 Go Module 走本地代理设置教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "开发者教程",
      searchKeywords: "Docker代理 npm代理 pip代理 Go Module 代理",
      directAnswer: "Docker 拉取镜像是由后台守护进程（dockerd）发起的，单纯在终端设置环境变量对 `docker pull` 无效；必须在 Docker Desktop 图形设置的 Proxies 面板或 systemd drop-in 文件中显式填写本地代理。",
      toc: [
        { id: "docker-p", label: "1. Docker Desktop 与 Linux daemon 代理" },
        { id: "lang-pkg", label: "2. npm / pip / Go 代理与国内源搭配" }
      ],
      relatedLinks: [
        { label: "文章：Docker Hub 超时排查", relPath: "blog/docker-hub-pull-proxy/index.html" },
        { label: "文章：国内镜像源 vs 代理直连", relPath: "blog/homebrew-npm-pypi-mirrors/index.html" }
      ],
      contentHtml: () => `
        <h2 id="docker-p">1. Docker Desktop 与 Linux daemon 代理</h2>
        <p>Windows / macOS 上的 Docker Desktop 可直接在「Settings → Resources → Proxies」填入 <code>http://127.0.0.1:7897</code> 并应用重启即可。若代理软件允许局域网连接，也可开启 TUN 模式。</p>
        <h2 id="lang-pkg">2. npm / pip / Go 代理与国内源搭配</h2>
        <p>高频大包安装（如 <code>npm install</code>、<code>pip install</code>）建议优先使用国内高校或云厂商镜像源以节省机场流量；仅在拉取最新未同步包或海外私有仓库时临时通过 <code>HTTPS_PROXY</code> 走代理。</p>`
    }
  },
  {
    meta: {
      slug: "cursor-vscode-proxy",
      title: "VS Code 与 Cursor 编辑器网络代理与 AI 补全超时排查教程",
      summary: "修复 Cursor Agent / Copilot 报连接超时、证书验证失败或无法登录。",
      category: "开发者与 AI 分流"
    },
    cfg: {
      filePath: "guides/cursor-vscode-proxy/index.html",
      canonicalPath: "/guides/cursor-vscode-proxy/",
      title: "VS Code 与 Cursor 编辑器网络代理与超时排查教程 | tiziyun.blog",
      description: "配置 VS Code 与 Cursor 的 http.proxy、http.proxySupport 参数，关闭影响流式响应的 HTTP/2 冲突以及排查节点风控拦截。",
      h1: "VS Code 与 Cursor 编辑器网络代理与 AI 补全超时排查教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "开发者教程",
      searchKeywords: "Cursor 代理 VS Code 代理 Copilot 超时 HTTP2",
      directAnswer: "Cursor 与 VS Code 插件若出现 AI 补全卡死或 Connection Failed，优先检查两处：在编辑器设置中配置 `http.proxy`，或在客户端开启 TUN 模式并将 Cursor 路由固定到美国/日本/新加坡节点（避开香港）。",
      toc: [
        { id: "ide-setting", label: "1. 编辑器内置代理参数设置" },
        { id: "ide-node", label: "2. 地区分流与长连接稳定性" }
      ],
      relatedLinks: [
        { label: "文章：Cursor 对长连接的要求", relPath: "blog/cursor-ai-ide-network/index.html" },
        { label: "专题：AI 服务节点要求", relPath: "recommend/ai/index.html" }
      ],
      contentHtml: () => `
        <h2 id="ide-setting">1. 编辑器内置代理参数设置</h2>
        <p>按下 <code>Ctrl+,</code>（macOS 为 <code>Cmd+,</code>）搜索 <code>proxy</code>，在 <code>Http: Proxy</code> 填入 <code>http://127.0.0.1:7897</code>，并将 <code>Http: Proxy Support</code> 设为 <code>on</code>。若遇流式输出中断，可尝试关闭 HTTP/2 测试。</p>
        <h2 id="ide-node">2. 地区分流与长连接稳定性</h2>
        <p>部分 AI 补全后端依赖稳定的长连接和受支持出口地区，建议将相关域名固定在低抖动的美西或日本节点，避免自动测速分组频繁切换导致会话中断。</p>`
    }
  },
  {
    meta: {
      slug: "chatgpt-app-routing",
      title: "手机与桌面端 ChatGPT 客户端专用节点分组规则编写教程",
      summary: "防止 ChatGPT App 提示地区不可用或频繁触发安全校验。",
      category: "开发者与 AI 分流"
    },
    cfg: {
      filePath: "guides/chatgpt-app-routing/index.html",
      canonicalPath: "/guides/chatgpt-app-routing/",
      title: "ChatGPT 客户端专用节点分组规则编写教程 | tiziyun.blog",
      description: "如何在 Clash / Shadowrocket 中为 OpenAI 与 ChatGPT App 单独建立策略组并固定至美国、日本或新加坡洁净节点。",
      h1: "手机与桌面端 ChatGPT 客户端专用节点分组规则编写教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "AI 分流教程",
      searchKeywords: "ChatGPT 节点规则 OpenAI 分流 Clash 规则",
      directAnswer: "日常浏览习惯用香港节点的用户，必须为 `openai.com`、`chatgpt.com`、`oaistatic.com` 与 `oaiusercontent.com` 单独建一条策略组指向美国、日本或新加坡节点，实现「网页看香港、AI 走美日」互不干扰。",
      toc: [
        { id: "oai-domains", label: "1. 必须覆盖的核心域名清单" },
        { id: "oai-group", label: "2. 策略组固定与防跳 IP" }
      ],
      relatedLinks: [
        { label: "文章：ChatGPT 选什么节点", relPath: "blog/chatgpt-node-selection/index.html" },
        { label: "文章：403 与 Cloudflare 验证排查", relPath: "blog/chatgpt-403-cloudflare-fix/index.html" }
      ],
      contentHtml: () => `
        <h2 id="oai-domains">1. 必须覆盖的核心域名清单</h2>
        <p>部分用户只加了 <code>openai.com</code> 却漏掉了静态资源或认证域名，导致语音/图片功能异常。在 Clash 覆写中建议同时包含：</p>
        <pre><code>rules:
  - DOMAIN-SUFFIX,chatgpt.com,AI-Group
  - DOMAIN-SUFFIX,openai.com,AI-Group
  - DOMAIN-SUFFIX,oaistatic.com,AI-Group
  - DOMAIN-SUFFIX,oaiusercontent.com,AI-Group
  - DOMAIN-SUFFIX,auth0.com,AI-Group</code></pre>
        <h2 id="oai-group">2. 策略组固定与防跳 IP</h2>
        <p>将 <code>AI-Group</code> 设为手动选择（<code>select</code>）而非高频自动测速（<code>url-test</code>），避免同一会话期间 IP 频繁跨国跳转。</p>`
    }
  },
  {
    meta: {
      slug: "claude-region-routing",
      title: "Claude 网页版与 API 地区分流配置：避免误走香港节点风控",
      summary: "针对 Anthropic Claude 严格 IP 与地区风控的精细化分流指南。",
      category: "开发者与 AI 分流"
    },
    cfg: {
      filePath: "guides/claude-region-routing/index.html",
      canonicalPath: "/guides/claude-region-routing/",
      title: "Claude 地区分流配置：避免误走香港节点风控 | tiziyun.blog",
      description: "配置 Anthropic Claude 网页端与 API 专用分流规则，覆盖 claude.ai、anthropic.com 与相关验证域名，降低账号风控概率。",
      h1: "Claude 网页版与 API 地区分流配置：避免误走香港节点风控",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "AI 分流教程",
      searchKeywords: "Claude 分流规则 Anthropic 地区限制 防封",
      directAnswer: "Claude 对香港地区及高复用数据中心 IP 极为敏感；建议将 `claude.ai` 与 `anthropic.com` 单独绑定到美国或日本单节点，并保证登录期间不随意切换国家。",
      toc: [
        { id: "claude-rules", label: "1. Claude 规则补充片段" },
        { id: "claude-hygiene", label: "2. 账号与浏览器环境隔离" }
      ],
      relatedLinks: [
        { label: "文章：Claude 账号安全与固定节点", relPath: "blog/claude-account-safety/index.html" },
        { label: "专题：AI 服务节点筛选", relPath: "recommend/ai/index.html" }
      ],
      contentHtml: () => `
        <h2 id="claude-rules">1. Claude 规则补充片段</h2>
        <pre><code>rules:
  - DOMAIN-SUFFIX,claude.ai,US-AI-Node
  - DOMAIN-SUFFIX,anthropic.com,US-AI-Node</code></pre>
        <h2 id="claude-hygiene">2. 账号与浏览器环境隔离</h2>
        <p>使用 Claude 前先检查浏览器未开启多代理插件叠加，也不要在开着香港节点打开标签页后再中途切到美国节点刷新登录。</p>`
    }
  },
  {
    meta: {
      slug: "netflix-disney-routing",
      title: "Netflix、Disney+ 与 YouTube 独立策略组设置（防止浪费高倍率流量）",
      summary: "把普通浏览与 4K 流媒体拆分节点，省钱又兼顾版权库解锁。",
      category: "开发者与 AI 分流"
    },
    cfg: {
      filePath: "guides/netflix-disney-routing/index.html",
      canonicalPath: "/guides/netflix-disney-routing/",
      title: "Netflix、Disney+ 与 YouTube 独立策略组设置教程 | tiziyun.blog",
      description: "手把手教你把流媒体视频流量与日常工作流量分开指定策略组，避免日常浏览误走高倍率专线节点浪费套餐额度。",
      h1: "Netflix、Disney+ 与 YouTube 独立策略组设置（防止浪费高倍率流量）",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "影音分流教程",
      searchKeywords: "Netflix 分流 Disney+ YouTube 策略组 流量倍率",
      directAnswer: "把流媒体域名（如 `netflix.com`、`nflxvideo.net`、`disneyplus.com`、`googlevideo.com`）拆成独立策略组后，日常办公可安心用低延迟 1x 节点，只有真正看非自制剧时才切换至原生解锁或大流量节点。",
      toc: [
        { id: "media-domains", label: "1. 常见流媒体 CDN 域名注意" },
        { id: "save-traffic", label: "2. 配合低倍率节点控制月耗" }
      ],
      relatedLinks: [
        { label: "文章：Netflix 自制剧 vs 全量解锁", relPath: "blog/netflix-originals-vs-full/index.html" },
        { label: "词条：机场流量倍率", relPath: "glossary/traffic-multiplier/index.html" }
      ],
      contentHtml: () => `
        <h2 id="media-domains">1. 常见流媒体 CDN 域名注意</h2>
        <p>仅匹配主站域名往往不够，视频流实际来自 <code>nflxvideo.net</code>（Netflix）与 <code>googlevideo.com</code>（YouTube），务必使用完整规则集（如 <code>GEOSITE,netflix</code>、<code>GEOSITE,youtube</code>）确保播放器与主站走同一地区 IP。</p>
        <h2 id="save-traffic">2. 配合低倍率节点控制月耗</h2>
        <p>如果你订阅的是大流量高性价比套餐（如微风网络 200GB/500GB 或飞猫云 350GB 档位），可将 YouTube 独立绑定到 1x 大流量节点，而只把需要原生解锁的 Netflix/Disney+ 指向解锁专线。</p>`
    }
  },
  {
    meta: {
      slug: "dns-leak-check",
      title: "代理环境 DNS 泄漏检测与 DoH/DoT 防污染配置教程",
      summary: "避免本地运营商 DNS 解析海外敏感域名造成污染或访问异常。",
      category: "规则原理与排障"
    },
    cfg: {
      filePath: "guides/dns-leak-check/index.html",
      canonicalPath: "/guides/dns-leak-check/",
      title: "代理环境 DNS 泄漏检测与防污染配置教程 | tiziyun.blog",
      description: "教你如何检测本地代理是否存在 DNS 泄漏、理解 Clash DNS fallback 与 nameserver-policy 配置，消除域名解析污染。",
      h1: "代理环境 DNS 泄漏检测与 DoH/DoT 防污染配置教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "网络排障教程",
      searchKeywords: "DNS泄漏 DoH DoT Clash DNS 配置 防污染",
      directAnswer: "浏览器打开海外网站慢或直接报错，很多时候不是节点坏了，而是本地 DNS 先返回了错误 IP。在 Clash 配置中启用内置 DNS、搭配 `nameserver-policy` 让国内域名走国内 DNS、海外域名走代理端加密 DoH，即可彻底解决。",
      toc: [
        { id: "what-leak", label: "1. 什么是 DNS 泄漏与污染" },
        { id: "fix-clash-dns", label: "2. 推荐分流 DNS 配置逻辑" }
      ],
      relatedLinks: [
        { label: "文章：DNS 污染与劫持原理", relPath: "blog/dns-hijacking-and-pollution/index.html" },
        { label: "教程：Fake-IP 与 Redir-Host 区别", relPath: "guides/fake-ip-vs-redir-host/index.html" }
      ],
      contentHtml: () => `
        <h2 id="what-leak">1. 什么是 DNS 泄漏与污染</h2>
        <p>当客户端开启系统代理或 TUN 时，如果本机仍直接用明文 UDP 53 向宽带运营商询问海外域名 IP，不仅暴露了访问记录，还极易收到被篡改的假 IP。</p>
        <h2 id="fix-clash-dns">2. 推荐分流 DNS 配置逻辑</h2>
        <ul>
          <li><code>default-nameserver</code>：用于解析 DoH 服务器本身域名，填本地可信 IP（如 <code>223.5.5.5</code>、<code>119.29.29.29</code>）。</li>
          <li><code>nameserver</code>：国内列表走国内 DoH；<code>fallback</code> 或 <code>proxy-server-nameserver</code> 严格经由代理通道发出。</li>
        </ul>`
    }
  },
  {
    meta: {
      slug: "fake-ip-vs-redir-host",
      title: "Clash 内核 Fake-IP 与 Redir-Host 解析模式原理与切换教程",
      summary: "彻底弄懂 Clash 配置中 enhanced-mode 两种核心工作模式的优劣。",
      category: "规则原理与排障"
    },
    cfg: {
      filePath: "guides/fake-ip-vs-redir-host/index.html",
      canonicalPath: "/guides/fake-ip-vs-redir-host/",
      title: "Clash Fake-IP 与 Redir-Host 解析模式对比与切换教程 | tiziyun.blog",
      description: "对比 Clash/Mihomo 内核中 Fake-IP 与 Redir-Host 两种 DNS 增强模式的延迟、兼容性、P2P 与局域网设备影响。",
      h1: "Clash 内核 Fake-IP 与 Redir-Host 解析模式原理与切换教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "规则原理教程",
      searchKeywords: "Fake-IP Redir-Host Clash enhanced-mode 原理",
      directAnswer: "Fake-IP 通过向应用直接返回虚拟保留 IP 实现「零等待」本地域名解析与精准规则匹配，是桌面端首选；仅在需要真实 IP 直连调试、P2P 或特定软路由设备不兼容时再切换为 Redir-Host。",
      toc: [
        { id: "how-fakeip", label: "1. Fake-IP 为什么更快" },
        { id: "when-redir", label: "2. 何时需要切回 Redir-Host" }
      ],
      relatedLinks: [
        { label: "教程：OpenClash 模式配置", relPath: "guides/openwrt-openclash/index.html" },
        { label: "教程：DNS 泄漏排查", relPath: "guides/dns-leak-check/index.html" }
      ],
      contentHtml: () => `
        <h2 id="how-fakeip">1. Fake-IP 为什么更快</h2>
        <p>在 <code>fake-ip</code> 模式下，客户端无需先等待海外 DNS 服务器返回真实 IP 就能立即响应应用请求，而是直接由远端代理服务器在出口侧解析真实域名并建连，显著降低首屏打开延迟。</p>
        <h2 id="when-redir">2. 何时需要切回 Redir-Host</h2>
        <p>如果你需要执行 <code>ping 某海外域名</code> 查看真实服务器 IP、或者使用依赖真实远程 IP 握手的特定内网/游戏应用，可将 <code>enhanced-mode</code> 临时改为 <code>redir-host</code>。</p>`
    }
  },
  {
    meta: {
      slug: "subscription-converter",
      title: "自建或安全使用订阅转换（Subconverter）：将通用链接转为 Clash/Shadowrocket",
      summary: "如何安全转换机场订阅格式并避免把个人 Token 泄露给未知公共网站。",
      category: "规则原理与排障"
    },
    cfg: {
      filePath: "guides/subscription-converter/index.html",
      canonicalPath: "/guides/subscription-converter/",
      title: "安全使用订阅转换（Subconverter）教程 | tiziyun.blog",
      description: "详解机场订阅转换的作用、如何避免第三方转换站点窃取订阅 Token，以及使用开源本地/自建 Subconverter 的安全做法。",
      h1: "自建或安全使用订阅转换（Subconverter）：将通用链接转为 Clash/Shadowrocket",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "规则原理教程",
      searchKeywords: "订阅转换 Subconverter Clash转换 订阅安全",
      directAnswer: "多数机场后台已直接提供 Clash、Shadowrocket、Sing-box 等多格式原生订阅，能用原生订阅就尽量不要过第三方转换；确需转换时，优先在本地运行开源 Subconverter 或自建容器，严禁把订阅放入陌生公共在线站。",
      toc: [
        { id: "why-convert", label: "1. 什么时候才需要订阅转换" },
        { id: "local-convert", label: "2. 隐私安全的转换方式" }
      ],
      relatedLinks: [
        { label: "词条：机场订阅链接机制", relPath: "glossary/subscription-url/index.html" },
        { label: "文章：订阅 Token 安全保护", relPath: "blog/subscription-token-hygiene/index.html" }
      ],
      contentHtml: () => `
        <h2 id="why-convert">1. 什么时候才需要订阅转换</h2>
        <p>只有当你同时合并多条备用机场节点、或者机场只提供单一 Base64 链接而你希望套用高度定制化的分流规则模板时，才需要借助 Subconverter 重新编排配置。</p>
        <h2 id="local-convert">2. 隐私安全的转换方式</h2>
        <p>公共在线转换后端可以记录所有请求参数中的原始订阅 URL。开发者可使用 Docker 在本机 <code>127.0.0.1:25500</code> 临时拉起开源 Subconverter，转换出静态 YAML 后即关闭，不留任何云端日志。</p>`
    }
  },
  {
    meta: {
      slug: "steam-console-proxy",
      title: "Steam 商店跨区、PS5/Switch 局域网共享电脑代理设置教程",
      summary: "无需软路由也能用电脑网关临时给游戏主机与掌机加速商店页面。",
      category: "软路由与网关"
    },
    cfg: {
      filePath: "guides/steam-console-proxy/index.html",
      canonicalPath: "/guides/steam-console-proxy/",
      title: "Steam 与 PS5/Switch 局域网共享电脑代理教程 | tiziyun.blog",
      description: "教你通过局域网 HTTP 代理共享功能，让 Nintendo Switch、PS5 或 Steam Deck 临时经过电脑机场节点访问商店与社区。",
      h1: "Steam 商店跨区、PS5/Switch 局域网共享电脑代理设置教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "软路由与主机",
      searchKeywords: "Switch代理 PS5代理 Steam商店 局域网共享代理",
      directAnswer: "主机仅需加载 eShop/PS Store 商店图片或验证更新时，可在电脑端 Clash Verge Rev 打开「允许局域网连接（Allow LAN）」，并在主机 Wi-Fi 高级设置填入电脑局域网 IP 与端口；下载大型游戏本体时请关闭代理以免跑光流量。",
      toc: [
        { id: "allow-lan", label: "1. 电脑端开启 Allow LAN 与防火墙放行" },
        { id: "console-setup", label: "2. 主机 Wi-Fi 代理填写与流量提醒" }
      ],
      relatedLinks: [
        { label: "文章：Steam 社区 vs 游戏下载分流", relPath: "blog/steam-epic-store-routing/index.html" },
        { label: "文章：主机联机 NAT 与 UDP 说明", relPath: "blog/switch-ps5-nat-type/index.html" }
      ],
      contentHtml: () => `
        <h2 id="allow-lan">1. 电脑端开启 Allow LAN 与防火墙放行</h2>
        <p>在电脑端代理软件打开「允许局域网连接」，记录电脑内网 IP（如 <code>192.168.1.105</code>）和混合端口（如 <code>7897</code>），并在 Windows Defender 防火墙放行该端口的专用网络入站访问。</p>
        <h2 id="console-setup">2. 主机 Wi-Fi 代理填写与流量提醒</h2>
        <p>在 Switch 或 PS5 网络设置中开启「Proxy 服务器」，填入电脑 IP 与端口即可访问商店；切记在触发几十 GB 大作下载后断开 Proxy 改用直连 CDN，避免耗光机场套餐。</p>`
    }
  },
  {
    meta: {
      slug: "android-tv-proxy",
      title: "Android TV / 电视盒子安装代理客户端与遥控器操作教程",
      summary: "在索尼、小米电视或 Google TV 盒子上部署稳定看 4K 视频的代理客户端。",
      category: "移动端与电视端"
    },
    cfg: {
      filePath: "guides/android-tv-proxy/index.html",
      canonicalPath: "/guides/android-tv-proxy/",
      title: "Android TV 与电视盒子代理客户端配置教程 | tiziyun.blog",
      description: "在 Android TV / Google TV 安装适配遥控器焦点的 Clash/Sing-box 客户端、局域网推送订阅链接以及大屏看 4K 避坑指南。",
      h1: "Android TV / 电视盒子安装代理客户端与遥控器操作教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "移动端与电视端",
      searchKeywords: "Android TV 代理 电视盒子 Clash Google TV",
      directAnswer: "电视盒子没有触摸屏且遥控器打字极其困难，建议安装支持遥控器 DPAD 导航和局域网扫码导入订阅的 Android TV 适配客户端（如 ClashMetaForAndroid TV 版或 Nekobox/SFA TV），并开启开机自启。",
      toc: [
        { id: "tv-apk", label: "1. 推送 APK 与扫码输入长订阅" },
        { id: "tv-split", label: "2. 仅代理 YouTube/Netflix 等海外应用" }
      ],
      relatedLinks: [
        { label: "教程：Apple TV 代理配置", relPath: "guides/apple-tv-proxy/index.html" },
        { label: "专题：流媒体节点要求", relPath: "recommend/streaming/index.html" }
      ],
      contentHtml: () => `
        <h2 id="tv-apk">1. 推送 APK 与扫码输入长订阅</h2>
        <p>在手机安装同局域网传文件工具（或使用 <code>adb install</code>）将官方 APK 推送到电视；导入几十位字符的订阅链接时，切勿用遥控器逐个字母敲击，请使用客户端内置二维码扫码或手机局域网网页粘贴。</p>
        <h2 id="tv-split">2. 仅代理 YouTube/Netflix 等海外应用</h2>
        <p>电视上装有国内视频 App 时，务必在「分应用代理」中将代理范围限定为仅针对海外流媒体 App 生效，防止国内高清点播误走机场节点导致卡顿与巨额流量消耗。</p>`
    }
  },
  {
    meta: {
      slug: "windows-uwp-loopback",
      title: "Windows UWP 应用（微软商店/OneDrive/Copilot）代理回环解除教程",
      summary: "修复桌面浏览器正常但 Microsoft Store、Xbox App 提示无网络连接问题。",
      category: "规则原理与排障"
    },
    cfg: {
      filePath: "guides/windows-uwp-loopback/index.html",
      canonicalPath: "/guides/windows-uwp-loopback/",
      title: "Windows UWP 应用代理回环（Loopback）解除教程 | tiziyun.blog",
      description: "解释为什么 Windows UWP 应用默认无法走 127.0.0.1 系统代理，以及如何使用 Clash Verge Rev 一键 UWP 工具或 CheckNetIsolation 解除限制。",
      h1: "Windows UWP 应用（微软商店/OneDrive/Copilot）代理回环解除教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "网络排障教程",
      searchKeywords: "Windows UWP 回环代理 Microsoft Store 无法联网",
      directAnswer: "Windows 安全沙箱默认禁止 UWP 应用访问本机回环地址 `127.0.0.1`，导致只开系统代理时微软商店、Windows Copilot 无法联网；使用 Clash Verge Rev 设置里的「UWP 工具」一键放行或直接开启 TUN 模式即可解决。",
      toc: [
        { id: "uwp-why", label: "1. 为什么 UWP 应用不听系统代理" },
        { id: "uwp-fix", label: "2. 两种一键解除方案" }
      ],
      relatedLinks: [
        { label: "基础：Windows 客户端教程", relPath: "guides/windows/index.html" },
        { label: "教程：Clash Verge TUN 模式", relPath: "guides/clash-verge-rev-tun/index.html" }
      ],
      contentHtml: () => `
        <h2 id="uwp-why">1. 为什么 UWP 应用不听系统代理</h2>
        <p>Windows 现代商店应用（UWP）运行在独立的 AppContainer 隔离环境中，系统级安全策略默认屏蔽了它们向本机 <code>127.0.0.1</code> 端口发起回环通信。</p>
        <h2 id="uwp-fix">2. 两种一键解除方案</h2>
        <ul>
          <li><strong>方案一（推荐）：</strong>直接开启客户端 TUN 虚拟网卡模式，不经过 127.0.0.1 回环端口即可自然接管。</li>
          <li><strong>方案二：</strong>在 Clash Verge Rev 设置中找到「UWP 工具（EnableLoopback）」，勾选需要走代理的应用后点击 Save Changes。</li>
        </ul>`
    }
  },
  {
    meta: {
      slug: "wechat-domestic-bypass",
      title: "微信、网银与国内视频卡顿排查：强制直连（DIRECT）规则添加教程",
      summary: "彻底杜绝开梯子后微信图片转圈、网银闪退与国内网站变慢。",
      category: "规则原理与排障"
    },
    cfg: {
      filePath: "guides/wechat-domestic-bypass/index.html",
      canonicalPath: "/guides/wechat-domestic-bypass/",
      title: "微信网银与国内应用强制直连（DIRECT）规则教程 | tiziyun.blog",
      description: "教你排查开着机场代理时国内应用卡顿的常见原因，并通过进程名称（PROCESS-NAME）或域名后缀强制指定 DIRECT 直连。",
      h1: "微信、网银与国内视频卡顿排查：强制直连（DIRECT）规则添加教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "网络排障教程",
      searchKeywords: "微信直连 国内卡顿 DIRECT 规则 PROCESS-NAME",
      directAnswer: "遇到国内应用或网银在开代理后卡顿，先确认模式不是 Global；若在 Rule 模式下依然被代理，直接在客户端「连接（Connections）」实时监控面板查看该应用命中的域名或进程名，并为其添加一条置顶的 `DIRECT` 规则。",
      toc: [
        { id: "find-conn", label: "1. 在连接面板抓出误走代理的请求" },
        { id: "add-direct", label: "2. 添加进程或域名置顶直连规则" }
      ],
      relatedLinks: [
        { label: "文章：国内应用开梯子变慢排查", relPath: "blog/domestic-apps-slow-with-proxy/index.html" },
        { label: "教程：订阅与分流规则基础", relPath: "guides/subscription-rules/index.html" }
      ],
      contentHtml: () => `
        <h2 id="find-conn">1. 在连接面板抓出误走代理的请求</h2>
        <p>打开客户端左侧「连接（Connections）」页面，搜索 <code>wechat</code> 或网银域名，观察右侧「规则/链路」列是否误命中了 <code>MATCH</code>（兜底走代理）。</p>
        <h2 id="add-direct">2. 添加进程或域名置顶直连规则</h2>
        <p>在覆写规则列表的最顶部加入进程或后缀规则（确保排在兜底规则前面）：</p>
        <pre><code>rules:
  - PROCESS-NAME,WeChat.exe,DIRECT
  - DOMAIN-SUFFIX,qq.com,DIRECT</code></pre>`
    }
  },
  {
    meta: {
      slug: "backup-failover-config",
      title: "双机场热备配置：Clash fallback 故障自动切换策略组教程",
      summary: "把主力专线与不限时备用机场整合到同一份配置实现无缝容灾。",
      category: "规则原理与排障"
    },
    cfg: {
      filePath: "guides/backup-failover-config/index.html",
      canonicalPath: "/guides/backup-failover-config/",
      title: "双机场热备：Clash fallback 自动切换策略组教程 | tiziyun.blog",
      description: "教你用 Clash fallback 策略组将主力专线机场与飞V等不限时备用流量包合并配置，主力断流时自动无缝切到备用节点。",
      h1: "双机场热备配置：Clash fallback 故障自动切换策略组教程",
      sectionLabel: "使用教程",
      sectionHubPath: "guides/index.html",
      sectionNav: "guides",
      searchCategory: "高阶容灾教程",
      searchKeywords: "双机场 热备 fallback 策略组 故障切换",
      directAnswer: "重要开发或跨境办公场景不应把可用性赌在单一家机场上；通过 Clash 的 `proxy-providers` 分别拉取主力月付机场与不限时备用订阅（如飞V ¥29/200GB 包），再配置 `type: fallback` 策略组即可实现断流自动接管。",
      toc: [
        { id: "fb-arch", label: "1. fallback 与 url-test 的关键差异" },
        { id: "fb-yaml", label: "2. 精简 YAML 热备模板" }
      ],
      relatedLinks: [
        { label: "文章：主力专线 + 不限时备用策略", relPath: "blog/two-airport-backup-strategy/index.html" },
        { label: "文章：飞V 不限时包深度分析", relPath: "blog/backup-payg-feiv-analysis/index.html" }
      ],
      contentHtml: () => `
        <h2 id="fb-arch">1. fallback 与 url-test 的关键差异</h2>
        <p><code>url-test</code> 会频繁把流量切到当前 ping 最低的节点（可能导致按量备用节点被日常误消耗）；而 <code>fallback</code> 会严格优先使用排在第一顺位的主力专线组，只有当主力组全部节点健康检查超时时才临时落到备用组。</p>
        <h2 id="fb-yaml">2. 精简 YAML 热备模板</h2>
        <pre><code>proxy-groups:
  - name: Auto-Failover
    type: fallback
    proxies:
      - Main-Airport-Group
      - Backup-PayG-Group
    url: http://www.gstatic.com/generate_204
    interval: 300</code></pre>`
    }
  }
];

export const ALL_30_TUTORIALS_META: TutorialMeta[] = [
  ...EXISTING_5_TUTORIALS_META,
  ...NEW_25_TUTORIALS.map((t) => t.meta)
];

export function getNew25TutorialConfigs(): ArticleConfig[] {
  return NEW_25_TUTORIALS.map((t) => t.cfg);
}

export function getGuidesHubPage(): PageDef {
  const categories = [...new Set(ALL_30_TUTORIALS_META.map((m) => m.category))];
  const catSlug = (cat: string) => `cat-${categories.indexOf(cat)}`;

  return {
    filePath: "guides/index.html",
    canonicalPath: "/guides/",
    title: "机场客户端使用教程中心（30 篇全平台实操指南）| tiziyun.blog",
    description:
      "覆盖 Windows、macOS、Linux、Android、iOS、Apple TV、OpenWrt 软路由及 Git/Docker/Cursor/ChatGPT/DNS 排障的 30 篇完整代理配置教程目录。",
    keywords: "使用教程,梯子教程,Clash Verge,Shadowrocket,OpenWrt,代理配置",
    h1: "客户端与代理配置教程中心（全部 30 篇）",
    activeNav: "guides",
    searchMeta: {
      category: "教程目录",
      keywords: "使用教程 梯子教程 Clash Verge Shadowrocket OpenWrt 代理设置"
    },
    breadcrumbs: [
      { label: "首页", relPath: "index.html", canonicalPath: "/" },
      { label: "使用教程中心", canonicalPath: "/guides/" }
    ],
    bodyHtml: (root) => `
    <section class="section">
      <div class="container" data-portal-scope="guides">
        ${renderBreadcrumbHtml(
          [
            { label: "首页", relPath: "index.html" },
            { label: "使用教程中心" }
          ],
          root
        )}
        <h1>客户端与代理配置教程中心（全部 ${ALL_30_TUTORIALS_META.length} 篇）</h1>
        <p class="hero-lead">覆盖桌面系统、移动设备、电视盒子、OpenWrt 软路由、开发者命令行及 AI/流媒体精细分流。支持按平台胶囊筛选与卡片/紧凑列表切换。更新日期：${UPDATED_DATE}。</p>

        <div class="portal-toolbar">
          <div class="filter-pills" role="group" aria-label="教程分类筛选">
            <button type="button" class="pill-btn is-active" data-filter-tag="all" aria-pressed="true">全部 (${ALL_30_TUTORIALS_META.length})</button>
            ${categories
              .map(
                (cat) =>
                  `<button type="button" class="pill-btn" data-filter-tag="${catSlug(cat)}" aria-pressed="false">${escapeHtml(cat)} (${ALL_30_TUTORIALS_META.filter((m) => m.category === cat).length})</button>`
              )
              .join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem">
            <label class="skip-link" for="guidesFilterInput">筛选教程</label>
            <input id="guidesFilterInput" class="input-control" type="search" placeholder="输入关键词过滤教程..." data-hub-filter-input>
            <span class="card-meta" data-filter-count>当前显示 ${ALL_30_TUTORIALS_META.length} 项</span>
            <div class="view-toggle" role="group" aria-label="视图切换">
              <button type="button" class="view-btn is-active" data-view-btn="cards" aria-pressed="true">卡片视图</button>
              <button type="button" class="view-btn" data-view-btn="list" aria-pressed="false">紧凑列表</button>
            </div>
          </div>
        </div>

        <div class="grid grid-3" data-view-panel="cards">
          ${ALL_30_TUTORIALS_META.map(
            (item) => `
          <article class="card" data-item-id="${item.slug}" data-tags="${catSlug(item.category)}" data-search="${escapeHtml(`${item.title} ${item.summary} ${item.category}`)}">
            <div class="card-meta"><span class="badge badge-blue">${escapeHtml(item.category)}</span></div>
            <h2 class="card-title" style="font-size:1.04rem"><a href="${root}guides/${item.slug}/index.html">${escapeHtml(item.title)}</a></h2>
            <p>${escapeHtml(item.summary)}</p>
            <div class="card-footer"><a href="${root}guides/${item.slug}/index.html">阅读教程 →</a></div>
          </article>`
          ).join("")}
        </div>

        <div class="compact-list is-hidden" data-view-panel="list">
          ${ALL_30_TUTORIALS_META.map(
            (item) => `
          <div class="compact-row" data-item-id="${item.slug}" data-tags="${catSlug(item.category)}" data-search="${escapeHtml(`${item.title} ${item.summary} ${item.category}`)}">
            <div>
              <span class="badge badge-blue" style="margin-right:0.45rem">${escapeHtml(item.category)}</span>
              <a href="${root}guides/${item.slug}/index.html"><strong>${escapeHtml(item.title)}</strong></a>
              <div class="card-meta">${escapeHtml(item.summary)}</div>
            </div>
            <a class="btn btn-secondary btn-sm" href="${root}guides/${item.slug}/index.html">查看 →</a>
          </div>`
          ).join("")}
        </div>
      </div>
    </section>`
  };
}
