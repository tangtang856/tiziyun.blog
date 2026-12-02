import {
  PageDef,
  PUBLISH_DATE,
  UPDATED_DATE,
  buildArticleSchema,
  renderBreadcrumbHtml,
  escapeHtml
} from "./site-config.js";

interface ArticleConfig {
  filePath: string;
  canonicalPath: string;
  title: string;
  description: string;
  h1: string;
  sectionLabel: string;
  sectionNav: PageDef["activeNav"];
  searchCategory: string;
  searchKeywords: string;
  directAnswer: string;
  toc: { id: string; label: string }[];
  relatedLinks: { label: string; relPath: string }[];
  contentHtml: (root: string) => string;
}

function buildArticlePage(cfg: ArticleConfig): PageDef {
  return {
    filePath: cfg.filePath,
    canonicalPath: cfg.canonicalPath,
    title: cfg.title,
    description: cfg.description,
    h1: cfg.h1,
    activeNav: cfg.sectionNav,
    searchMeta: {
      category: cfg.searchCategory,
      keywords: cfg.searchKeywords
    },
    breadcrumbs: [
      { label: "首页", relPath: "index.html", canonicalPath: "/" },
      { label: cfg.sectionLabel },
      { label: cfg.h1.split("：")[0], canonicalPath: cfg.canonicalPath }
    ],
    schemas: [
      buildArticleSchema({
        title: cfg.title,
        description: cfg.description,
        canonicalPath: cfg.canonicalPath,
        type: "BlogPosting"
      })
    ],
    bodyHtml: (root) => `
    <section class="section">
      <div class="container">
        ${renderBreadcrumbHtml(
          [
            { label: "首页", relPath: "index.html" },
            { label: cfg.sectionLabel },
            { label: cfg.h1.split("：")[0] }
          ],
          root
        )}
        <div class="article-layout">
          <article class="article-main">
            <div class="card-meta" style="margin-bottom:0.5rem">
              <span class="badge badge-blue">${escapeHtml(cfg.searchCategory)}</span>
              <span>发布日期：${PUBLISH_DATE}</span>
              <span>最后更新：${UPDATED_DATE}</span>
            </div>
            <h1>${escapeHtml(cfg.h1)}</h1>
            <div class="callout callout-info">
              <strong>核心结论：</strong>${escapeHtml(cfg.directAnswer)}
            </div>

            ${cfg.contentHtml(root)}

            <hr style="border:none;border-top:1px solid var(--border-color);margin:1.5rem 0">
            <p class="card-meta">
              资料说明：本文由 tiziyun.blog 基于公开网络协议规范与常见客户端文档整理，不包含虚构测速结果。如有错漏，欢迎通过 <a href="${root}contact/index.html">联系页面</a> 反馈勘误。
            </p>
          </article>

          <aside class="article-sidebar">
            <div class="card">
              <h3>本文目录</h3>
              <ul class="toc-list">
                ${cfg.toc.map((t) => `<li><a href="#${t.id}">${escapeHtml(t.label)}</a></li>`).join("\n                ")}
              </ul>
            </div>
            <div class="card">
              <h3>关联推荐与进阶阅读</h3>
              <ul class="toc-list">
                ${cfg.relatedLinks
                  .map((l) => `<li><a href="${root}${l.relPath}">${escapeHtml(l.label)}</a></li>`)
                  .join("\n                ")}
              </ul>
            </div>
            <div class="card">
              <h3>常用工具入口</h3>
              <ul class="toc-list">
                <li><a href="${root}ranking/value/index.html">每 GB 性价比计算器</a></li>
                <li><a href="${root}compare/index.html">机场横向对比工具</a></li>
                <li><a href="${root}recommend/beginner/index.html">新手入门专题</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>`
  };
}

export function getEditorialPages(): PageDef[] {
  const pages: PageDef[] = [];

  // A. FIVE GUIDES (/guides/.../)
  const guides: ArticleConfig[] = [
    {
      filePath: "guides/windows/index.html",
      canonicalPath: "/guides/windows/",
      title: "Windows 机场节点配置教程：Clash Verge Rev 与 v2rayN | tiziyun.blog",
      description:
        "Windows 10/11 机场客户端完整配置步骤：如何获取官方安装包、导入订阅链接、开启系统代理或 TUN 模式以及排查常见连接失败问题。",
      h1: "Windows 机场客户端配置教程：订阅导入与分流模式",
      sectionLabel: "使用教程",
      sectionNav: "guides",
      searchCategory: "Windows 教程",
      searchKeywords: "Windows 梯子教程 Clash Verge Rev v2rayN 订阅导入 系统代理 TUN",
      directAnswer:
        "Windows 平台建议优先使用开源社区活跃维护的 Clash Verge Rev（基于 Mihomo 内核）或 v2rayN。配置核心只有 4 步：核对安装包来源 → 导入机场订阅链接 → 切换到 Rule 规则模式 → 开启系统代理（命令行或全接管需求再开启 TUN）。",
      toc: [
        { id: "client-choice", label: "1. 客户端选择与安全下载" },
        { id: "import-sub", label: "2. 导入订阅链接与更新节点" },
        { id: "proxy-vs-tun", label: "3. 系统代理与 TUN 模式选择" },
        { id: "troubleshoot", label: "4. 常见故障排查清单" }
      ],
      relatedLinks: [
        { label: "知识百科：什么是机场订阅链接", relPath: "glossary/subscription-url/index.html" },
        { label: "知识百科：系统代理与 TUN 模式区别", relPath: "glossary/tun-mode/index.html" },
        { label: "教程：订阅与分流规则详解", relPath: "guides/subscription-rules/index.html" },
        { label: "专题：新手入门机场选择", relPath: "recommend/beginner/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="client-choice">1. 客户端选择与安全下载</h2>
        <p>请务必从软件官方 GitHub Release 仓库获取安装包，切勿轻信搜索引擎广告位中的第三方打包下载站，防止植入劫持或木马插件：</p>
        <ul>
          <li><strong>Clash Verge Rev：</strong>界面直观，内置 Mihomo 内核，支持主流机场 YAML 订阅、规则集与 TUN 虚拟网卡。</li>
          <li><strong>v2rayN：</strong>轻量经典，原生支持 VLESS / VMess / Trojan / Hysteria2 等单节点或通用订阅导入，适合习惯精细路由配置的开发者。</li>
        </ul>

        <h2 id="import-sub">2. 导入订阅链接与更新节点</h2>
        <ol>
          <li>登录你在机场服务商后台获取订阅地址（通常标有「一键导入 Clash」或「复制通用订阅链接」）。</li>
          <li>打开 Clash Verge Rev，进入左侧「订阅（Profiles）」页面，将订阅 URL 粘贴至顶部输入框后点击「导入」。</li>
          <li>若机场同时支持普通订阅与带分流规则的托管订阅，优先选择已配置国内外分流的版本，并确认导入后节点列表可正常显示。</li>
          <li>在「代理（Proxies）」页面点击延迟测试图标，确认常用地区（如香港、日本、新加坡）返回毫秒延迟而非 Timeout。</li>
        </ol>

        <h2 id="proxy-vs-tun">3. 系统代理与 TUN 模式选择</h2>
        <p>在客户端「设置」中，出站模式推荐保持为 <strong>Rule（规则模式）</strong>，避免国内流量绕远。</p>
        <ul>
          <li><strong>普通网页/浏览器使用：</strong>仅打开「系统代理（System Proxy）」即可满足 Chrome、Edge 等常规应用。</li>
          <li><strong>终端/Git/Docker/桌面客户端：</strong>许多命令行程序不会自动读取 Windows 系统代理，此时需开启「服务模式 + TUN 模式」接管底层流量（详细原理见 <a href="${root}glossary/tun-mode/index.html">TUN 模式词条</a>）。</li>
        </ul>

        <h2 id="troubleshoot">4. 常见故障排查清单</h2>
        <ul>
          <li><strong>系统时间偏差：</strong>VMess、Trojan 与部分 TLS 节点要求本地系统时间误差不超过 90 秒，请先在 Windows 设置中开启自动同步时间。</li>
          <li><strong>多代理软件冲突：</strong>同时运行多个 VPN 客户端或旧版加速器会导致端口占用与路由表混乱，排查前请退出其他代理软件。</li>
          <li><strong>关闭代理后无法上网：</strong>若异常退出导致系统代理残留，进入「Windows 设置 → 网络和 Internet → 代理」，手动关闭「使用代理服务器」。</li>
        </ul>`
    },
    {
      filePath: "guides/android/index.html",
      canonicalPath: "/guides/android/",
      title: "Android 安卓手机机场配置教程：Clash Meta 与分流设置 | tiziyun.blog",
      description:
        "安卓手机使用机场节点完整教程：Clash Meta for Android / Nekobox 导入订阅、分应用代理、省电白名单与避免后台断连设置。",
      h1: "Android 手机机场节点配置教程：从导入订阅到电池优化",
      sectionLabel: "使用教程",
      sectionNav: "guides",
      searchCategory: "Android 教程",
      searchKeywords: "Android 梯子教程 安卓机场 Clash Meta Nekobox 分应用代理",
      directAnswer:
        "Android 端推荐使用 Clash Meta for Android 或 Nekobox（sing-box 内核）。手机端除导入订阅与开启 Rule 分流外，最关键的稳定技巧是将客户端加入系统「电池无限制」白名单，并按需设置分应用代理以减少国产 App 流量消耗。",
      toc: [
        { id: "android-apps", label: "1. 主流安卓客户端对比" },
        { id: "android-import", label: "2. 订阅导入与启动步骤" },
        { id: "per-app", label: "3. 分应用代理与省电保活" }
      ],
      relatedLinks: [
        { label: "知识百科：常见代理协议对比", relPath: "glossary/proxy-protocols/index.html" },
        { label: "知识百科：机场流量倍率", relPath: "glossary/traffic-multiplier/index.html" },
        { label: "教程：Windows 客户端配置", relPath: "guides/windows/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="android-apps">1. 主流安卓客户端对比</h2>
        <ul>
          <li><strong>Clash Meta for Android：</strong>支持 Mihomo 完整协议栈（包括 Hysteria2 与 VLESS Reality），适合直接导入机场 Clash 托管配置。</li>
          <li><strong>Nekobox / sing-box：</strong>内核现代、资源占用较低，在弱网移动蜂窝环境下抗丢包表现良好。</li>
        </ul>

        <h2 id="android-import">2. 订阅导入与启动步骤</h2>
        <ol>
          <li>复制机场面板提供的 Clash 订阅地址（勿随意向他人泄露订阅链接）。</li>
          <li>打开客户端「配置」→「新配置」→「从 URL 导入」，填入名称和订阅链接，建议设置自动更新间隔（如 720 或 1440 分钟）。</li>
          <li>选中新建的配置后返回主界面点击「启动」，系统首次会弹出 VPN 连接授权确认，点击允许。</li>
          <li>进入「代理」页将模式设为「规则（Rule）」，选择延迟较低且倍率合理的地区节点。</li>
        </ol>

        <h2 id="per-app">3. 分应用代理与省电保活</h2>
        <p>移动网络下如果不做精细分流，视频 App 缓存容易在后台快速消耗机场套餐流量（特别是高倍率节点，参考 <a href="${root}glossary/traffic-multiplier/index.html">流量倍率说明</a>）：</p>
        <ul>
          <li>在客户端「设置 → 覆写/访问控制」中开启「仅允许已选应用」或「绕过国内常用 App」名单。</li>
          <li>前往手机「应用管理 → 电池使用情况」，将代理客户端设为「无限制」，避免锁屏后被系统强杀导致断网。</li>
        </ul>`
    },
    {
      filePath: "guides/ios/index.html",
      canonicalPath: "/guides/ios/",
      title: "iOS iPhone 机场订阅教程：Shadowrocket 与 Stash 配置 | tiziyun.blog",
      description:
        "iPhone / iPad 使用机场节点的规范步骤：外区 Apple ID 下载正版 Shadowrocket 或 Stash，导入订阅、配置规则分流与按需连接。",
      h1: "iOS / iPhone 机场配置教程：客户端导入与规则管理",
      sectionLabel: "使用教程",
      sectionNav: "guides",
      searchCategory: "iOS 教程",
      searchKeywords: "iOS 机场教程 Shadowrocket 小火箭 Stash iPhone 订阅",
      directAnswer:
        "iOS 生态无法使用国区 App Store 下载代理工具，也不建议安装未知企业签名证书版应用。规范做法是注册非国区 Apple ID 购买正版 Shadowrocket 或 Stash，导入订阅后将全局路由设为「配置（Config）」模式实现自动分流。",
      toc: [
        { id: "ios-prepare", label: "1. 安装正版客户端的合规路径" },
        { id: "ios-import", label: "2. 添加订阅与选择分流规则" },
        { id: "ios-tips", label: "3. 后台更新与网络切换技巧" }
      ],
      relatedLinks: [
        { label: "知识百科：机场订阅链接机制", relPath: "glossary/subscription-url/index.html" },
        { label: "专题：AI 服务节点配置注意", relPath: "recommend/ai/index.html" },
        { label: "教程：macOS 苹果电脑配置", relPath: "guides/macos/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="ios-prepare">1. 安装正版客户端的合规路径</h2>
        <p>由于中国大陆区 App Store 已下架各类代理工具，千万不要在网上直接登录商家或陌生人共享的 Apple ID 到「iCloud」，以免存在远程锁机隐私风险。正确方式是仅在「App Store」商店内切换个人注册的美区/港区 Apple ID 获取正版工具：</p>
        <ul>
          <li><strong>Shadowrocket（俗称小火箭）：</strong>轻量、兼容协议极全，一次性买断成本较低。</li>
          <li><strong>Stash / Loon / Surge：</strong>规则生态更接近桌面端 Clash，适合需要精细分流与脚本扩展的进阶用户。</li>
        </ul>

        <h2 id="ios-import">2. 添加订阅与选择分流规则</h2>
        <ol>
          <li>复制机场通用订阅链接，打开 Shadowrocket 点击右上角「+」，类型选择 <code>Subscribe</code>，粘贴 URL 并保存。</li>
          <li>在主界面将「全局路由（Global Routing）」设置为 <strong>配置（Config）</strong>，切勿长期使用「代理（Proxy）」以免国内 App 全部绕道海外。</li>
          <li>点击底部「配置」标签可加载标准分流规则（如绕过中国大陆 IP 与常见国内域名）。</li>
        </ol>

        <h2 id="ios-tips">3. 后台更新与网络切换技巧</h2>
        <ul>
          <li>开启「设置 → 订阅 → 打开时更新」，在机场节点 IP 变动时能自动同步最新节点列表。</li>
          <li>使用 ChatGPT App 时，注意把 OpenAI / Anthropic 规则组固定指向受支持地区（详见 <a href="${root}recommend/ai/index.html">AI 服务节点专题</a>）。</li>
        </ul>`
    },
    {
      filePath: "guides/macos/index.html",
      canonicalPath: "/guides/macos/",
      title: "macOS 苹果电脑机场教程：系统代理与 TUN 模式设置 | tiziyun.blog",
      description:
        "macOS（Apple Silicon M 系列与 Intel）机场节点配置教程：客户端选择、系统代理权限、Terminal 终端代理配置与 DNS 兼容排查。",
      h1: "macOS 机场客户端配置教程：M 系列芯片适配与 TUN 说明",
      sectionLabel: "使用教程",
      sectionNav: "guides",
      searchCategory: "macOS 教程",
      searchKeywords: "macOS 梯子教程 Mac 机场 Clash Verge TUN 终端代理",
      directAnswer:
        "macOS（包括 M1/M2/M3/M4 芯片）优先安装原生 arm64/Universal 版本的 Clash Verge Rev 或 Mihomo Party。日常浏览开启系统代理即可；涉及 Homebrew、git、curl 或容器拉取时，建议开启增强模式（TUN）或在 zshrc 中导出代理环境变量。",
      toc: [
        { id: "mac-client", label: "1. Apple Silicon 与架构匹配" },
        { id: "mac-terminal", label: "2. 终端命令行与开发工具适配" },
        { id: "mac-dns", label: "3. macOS 常见 DNS 与睡眠断连处理" }
      ],
      relatedLinks: [
        { label: "知识百科：系统代理与 TUN 模式", relPath: "glossary/tun-mode/index.html" },
        { label: "教程：Windows 客户端配置", relPath: "guides/windows/index.html" },
        { label: "教程：订阅与分流规则", relPath: "guides/subscription-rules/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="mac-client">1. Apple Silicon 与架构匹配</h2>
        <p>下载客户端时注意区分 <code>arm64</code>（M 系列芯片）与 <code>x64</code>（Intel 芯片），原生架构在内存占用和休眠唤醒稳定性上更优。首次打开开源应用若遇到「无法验证开发者」提示，可在「系统设置 → 隐私与安全性」中确认官方签名后手动允许运行。</p>

        <h2 id="mac-terminal">2. 终端命令行与开发工具适配</h2>
        <p>与 Windows 类似，macOS 终端（Terminal / iTerm2）默认不走系统 HTTP 代理。开发者有两种常用解决方式：</p>
        <ul>
          <li><strong>方式一（推荐）：</strong>在客户端中授权安装 Helper 并开启 TUN 增强模式（详见 <a href="${root}glossary/tun-mode/index.html">TUN 模式解析</a>）。</li>
          <li><strong>方式二（按需开关）：</strong>在 <code>~/.zshrc</code> 添加快捷命令，仅在需要时临时导出本地混合端口（例如默认 7897）：</li>
        </ul>
        <pre><code>alias proxy_on="export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897"
alias proxy_off="unset https_proxy http_proxy all_proxy"</code></pre>

        <h2 id="mac-dns">3. macOS 常见 DNS 与睡眠断连处理</h2>
        <p>Mac 合盖休眠唤醒后若出现短暂无法解析域名，可在客户端内尝试开启 Fake-IP 模式或重新测速刷新连接；若开启了系统自带「iCloud 专用代理（Private Relay）」，建议避免与第三方代理同时叠加以免路由冲突。</p>`
    },
    {
      filePath: "guides/subscription-rules/index.html",
      canonicalPath: "/guides/subscription-rules/",
      title: "机场订阅链接使用与分流规则（Rule/Global）完整教程 | tiziyun.blog",
      description:
        "彻底搞懂机场订阅链接结构、Rule 规则模式与 Global 全局模式的区别、常见分组策略（香港/AI/流媒体）以及防止订阅泄漏的安全规范。",
      h1: "机场订阅与分流规则教程：如何避免误走代理与 DNS 泄漏",
      sectionLabel: "使用教程",
      sectionNav: "guides",
      searchCategory: "分流教程",
      searchKeywords: "机场订阅 分流规则 Rule Global Direct DNS泄漏 订阅安全",
      directAnswer:
        "分流规则（Rule）决定哪些域名直连（Direct）、哪些走代理（Proxy）、哪些按地区分组跳转。长期把客户端放在 Global（全局）不仅会拖慢国内网站、快速烧光机场流量，还可能导致网银或本地服务报错。",
      toc: [
        { id: "modes", label: "1. Rule / Global / Direct 三种模式" },
        { id: "groups", label: "2. 典型规则分组怎么选节点" },
        { id: "security", label: "3. 订阅链接安全与更新频率" }
      ],
      relatedLinks: [
        { label: "知识百科：什么是机场订阅链接", relPath: "glossary/subscription-url/index.html" },
        { label: "专题：AI 服务专用节点规则", relPath: "recommend/ai/index.html" },
        { label: "博客：机场节点地区解析", relPath: "blog/airport-nodes-explained/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="modes">1. Rule / Global / Direct 三种模式</h2>
        <ul>
          <li><strong>Rule（规则模式，日常必选）：</strong>根据 GEOIP 与域名列表自动判断——国内网站直连，海外网站走对应策略组。</li>
          <li><strong>Global（全局模式，仅排障用）：</strong>所有未命中的流量全部强行经过代理节点，日常极易浪费高倍率流量并影响国内 App。</li>
          <li><strong>Direct（直连模式）：</strong>全部流量不经过代理服务器，相当于暂时旁路。</li>
        </ul>

        <h2 id="groups">2. 典型规则分组怎么选节点</h2>
        <p>规范的 Clash 订阅通常会将策略组拆分，建议按以下原则手动固定或使用低延迟自动选择：</p>
        <ul>
          <li><strong>日常默认组（Proxy）：</strong>优先香港、日本或新加坡低延迟 1x 节点。</li>
          <li><strong>AI 服务组（OpenAI / Claude）：</strong>务必绑定美国、日本或新加坡等受支持地区，避开香港节点。</li>
          <li><strong>流媒体组（Netflix / YouTube）：</strong>注意观察该分组是否指向高倍率节点，参考 <a href="${root}ranking/value/index.html">倍率折算说明</a> 控制月消耗。</li>
        </ul>

        <h2 id="security">3. 订阅链接安全与更新频率</h2>
        <p>机场订阅 URL 中通常包含你的身份 Token，<strong>不要将完整订阅链接发到公开群聊或截图分享</strong>。若不慎泄露，应立即前往机场用户面板「重置订阅链接」，否则他人可直接消耗你的套餐流量并触发多 IP 并发封号。</p>`
    }
  ];

  // B. FIVE BLOG GUIDES (/blog/.../)
  const blogs: ArticleConfig[] = [
    {
      filePath: "blog/how-to-choose-airport/index.html",
      canonicalPath: "/blog/how-to-choose-airport/",
      title: "VPN机场怎么选：线路、协议、客户端与防跑路核查清单 | tiziyun.blog",
      description:
        "系统梳理挑选 VPN 机场与梯子节点前必须核查的 7 项客观指标：入口线路、传输协议、流量倍率、设备并发、客服渠道、付费周期与隐私边界。",
      h1: "VPN 机场选择全指南：购买前必查的 7 项客观指标",
      sectionLabel: "博客文章",
      sectionNav: "blog",
      searchCategory: "选型指南",
      searchKeywords: "vpn机场 机场怎么选 梯子推荐 选型清单 协议 线路",
      directAnswer:
        "判断一家 VPN 机场是否值得试用，不能看推广文案里的「跑满千兆」，而应逐项核对 7 个可查证维度：付费周期是否支持月付、线路属于直连还是中转/专线、协议是否兼容通用开源客户端、节点倍率规则、在线设备限制、工单响应渠道以及历史存续透明度。",
      toc: [
        { id: "dim-1", label: "1. 付费周期与月付试错权" },
        { id: "dim-2", label: "2. 线路架构（直连 / 中转 / 专线）" },
        { id: "dim-3", label: "3. 传输协议与通用客户端支持" },
        { id: "dim-4", label: "4. 倍率与设备数等隐性条款" }
      ],
      relatedLinks: [
        { label: "专题：新手入门指南", relPath: "recommend/beginner/index.html" },
        { label: "排行：综合排行榜与评分规则", relPath: "ranking/overall/index.html" },
        { label: "文章：购前避坑 8 项检查", relPath: "blog/avoid-airport-scams/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="dim-1">1. 付费周期与月付试错权</h2>
        <p>任何机场服务在你的本地宽带（电信、联通、移动及具体省份出口）下的表现都无法靠别人的一张测速图代替。<strong>支持按月购买</strong>是最基础的风险防火墙：哪怕体验不如预期，损失也严格封顶在一个月预算内。</p>

        <h2 id="dim-2">2. 线路架构（直连 / 中转 / 专线）</h2>
        <p>从底层成本与晚高峰稳定性来看，常见机场分为公网直连、国内入口中转以及跨境专线（<a href="${root}glossary/iepl-iplc/index.html">IEPL/IPLC 专线说明</a>）。直连对本地运营商路由极其敏感；多线中转兼顾成本与三网接入；专线则重在降低骨干网拥塞时的抖动。</p>

        <h2 id="dim-3">3. 传输协议与通用客户端支持</h2>
        <p>优先选择支持标准 Clash / Mihomo / Shadowrocket 订阅格式，并采用主流现代协议（Shadowsocks AEAD、Trojan、VLESS Reality、Hysteria2）的服务。尽量避免强迫安装闭源、来历不明且无法导出配置的专用 App。</p>

        <h2 id="dim-4">4. 倍率与设备数等隐性条款</h2>
        <p>下单前务必看清两项条款：第一是「常用地区节点倍率」，避免 100GB 套餐在 2x 节点下实际只够用 50GB；第二是「同时在线设备/IP 上限」，多设备家庭或同时挂手机+电脑+平板的用户若超出限制可能触发暂时封禁。</p>`
    },
    {
      filePath: "blog/airport-nodes-explained/index.html",
      canonicalPath: "/blog/airport-nodes-explained/",
      title: "机场节点全解析：香港、新加坡、日本与美国线路差异 | tiziyun.blog",
      description:
        "深度解析常见机场节点与 VPN 节点的地理差异：香港、新加坡、日本、台湾、美国与欧洲节点分别适合哪些场景，为什么不同运营商延迟差距明显。",
      h1: "机场节点地区与线路类型全解析：如何匹配延迟与用途",
      sectionLabel: "博客文章",
      sectionNav: "blog",
      searchCategory: "节点科普",
      searchKeywords: "机场节点 vpn节点 香港节点 新加坡节点 日本节点 美国节点",
      directAnswer:
        "没有「全能最强」的单一机场节点地区：日常高速网页浏览优选香港与日本（物理距离近、延迟低）；使用 ChatGPT/Claude 等 AI 服务应优选美国、日本或新加坡并避开香港；面向特定跨国业务或欧美资源下载则直接匹配当地节点。",
      toc: [
        { id: "hk-jp-sg", label: "1. 亚太核心节点（港/日/新/台）特点" },
        { id: "us-eu", label: "2. 美西与欧洲节点的适用场景" },
        { id: "isp-diff", label: "3. 为什么三网体验差异这么大" }
      ],
      relatedLinks: [
        { label: "专题：AI 服务节点地区要求", relPath: "recommend/ai/index.html" },
        { label: "专题：流媒体解锁节点要求", relPath: "recommend/streaming/index.html" },
        { label: "工具：机场参数横向对比", relPath: "compare/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="hk-jp-sg">1. 亚太核心节点（香港 / 日本 / 新加坡 / 台湾）特点</h2>
        <ul>
          <li><strong>中国香港（HK）：</strong>物理距离最近，华南与中转线路延迟常见在 20–50ms 区间，日常开网页手感最流畅，但<strong>多数主流海外 AI 平台不支持香港地区</strong>。</li>
          <li><strong>日本（JP）：</strong>带宽资源充足，适合晚高峰分流备用及亚太区代码仓库、日区流媒体和 AI 工具访问。</li>
          <li><strong>新加坡（SG）：</strong>东南亚网络枢纽，配合正确出口 IP 通常能同时满足高可用浏览与主流 AI 合规区域需求。</li>
        </ul>

        <h2 id="us-eu">2. 美西与欧洲节点的适用场景</h2>
        <p>美国西海岸（洛杉矶、圣何塞）到国内物理延迟通常在 140–190ms 以上，打开普通图文网页的「首字节响应」会略慢于香港节点，但它却是访问北美 SaaS 服务、学术数据库与 AI 平台的稳定首选地区。详见 <a href="${root}recommend/ai/index.html">AI 节点专题</a>。</p>

        <h2 id="isp-diff">3. 为什么电信、联通、移动体验差异这么大</h2>
        <p>国内三大运营商国际出口链路与海底光缆对接策略不同。同一家直连机场，联通可能跑得很快，而移动或电信在晚高峰却丢包严重。这也是为什么考察 <a href="${root}recommend/stable/index.html">中转与多线入口冗余</a> 比单纯看某地区节点数量更重要。</p>`
    },
    {
      filePath: "blog/value-per-gb-guide/index.html",
      canonicalPath: "/blog/value-per-gb-guide/",
      title: "性价比机场怎么算：流量倍率、月付年付折算避坑指南 | tiziyun.blog",
      description:
        "教你用标准化公式计算性价比机场真实单价：识别倍率陷阱、不限时流量包误区与年付沉没成本，告别虚假低价宣传。",
      h1: "如何计算机场真实性价比：每 GB 单价与倍率折算公式",
      sectionLabel: "博客文章",
      sectionNav: "blog",
      searchCategory: "成本计算",
      searchKeywords: "性价比机场 每GB成本 流量倍率 月付 年付 不限时",
      directAnswer:
        "真实性价比 = 实际可用预算内的「有效 GB 单价 × 可用率」。计算公式为：每 GB 实际单价 = 套餐价格 ÷ (标称流量 ÷ 常用节点倍率)。此外，年付折扣必须计入服务存续风险，不限时套餐不应与周期月付直接做除法对比。",
      toc: [
        { id: "formula", label: "1. 标准折算公式与示例" },
        { id: "traps", label: "2. 常见的三种性价比错觉" },
        { id: "budget-plan", label: "3. 不同月用量的合理预算规划" }
      ],
      relatedLinks: [
        { label: "排行：性价比排行榜与计算器", relPath: "ranking/value/index.html" },
        { label: "词条：流量倍率详细解释", relPath: "glossary/traffic-multiplier/index.html" },
        { label: "排行：低预算机场排行", relPath: "ranking/budget/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="formula">1. 标准折算公式与示例</h2>
        <p>假设两款月付均标价 20 元、标称流量 100GB 的套餐：</p>
        <ul>
          <li>A 套餐常用香港/日本节点均为 1x 倍率：实际可用 100GB，单价 <strong>0.20 元/GB</strong>。</li>
          <li>B 套餐常用节点为 2x 倍率：实际可用仅 50GB，真实单价其实高达 <strong>0.40 元/GB</strong>。</li>
        </ul>
        <p>你可以直接在 <a href="${root}ranking/value/index.html">性价比排行榜计算器</a> 中输入任意参数快速核对。</p>

        <h2 id="traps">2. 常见的三种性价比错觉</h2>
        <ol>
          <li><strong>忽略无效大流量：</strong>每月实际只用 30GB，却为了「看起来单价低」买了 500GB 套餐，其余 470GB 月底清零，实际单位已用流量成本反而极高。</li>
          <li><strong>把不限时当月付算：</strong>不限时套餐（Pay-as-you-go）本质是弹性备用池，单价通常略高于大流量月付，优势是不浪费。</li>
          <li><strong>只看年付折合月价：</strong>商业服务存在变动与停服概率，未经过至少 1–2 个月稳定体验验证前，不应为了年付 8 折承担全年资金风险。</li>
        </ol>

        <h2 id="budget-plan">3. 不同月用量的合理预算规划</h2>
        <p>文字检索与文档开发用户每月通常仅消耗 15–50GB；高频观看 1080P/4K 视频或团队同步大文件的用户才需要重点关注 150GB 以上高额度套餐。</p>`
    },
    {
      filePath: "blog/vpn-vs-airport/index.html",
      canonicalPath: "/blog/vpn-vs-airport/",
      title: "VPN 与分流机场有什么区别？协议原理与适用场景对比 | tiziyun.blog",
      description:
        "客观对比传统商业 VPN 与中文语境下的分流机场（梯子）：传输协议栈、抗干扰能力、分流灵活度、付费模式及合规隐私差异。",
      h1: "VPN 与机场分流代理的核心差异与选择建议",
      sectionLabel: "博客文章",
      sectionNav: "blog",
      searchCategory: "原理对比",
      searchKeywords: "vpn vpn推荐 机场与VPN区别 分流代理 协议原理",
      directAnswer:
        "严格意义上，传统商业 VPN 属于虚拟专用网（工作在三层/TUN 全局隧道，强调品牌方隐私审计与跨区版权访问）；而中文网络习惯称呼的「机场」，通常是基于 Shadowsocks / Trojan / VLESS 等代理协议的订阅服务，核心优势在于轻量化、精准规则分流与更适配国内三网中转。",
      toc: [
        { id: "arch-diff", label: "1. 协议架构与路由机制差异" },
        { id: "compare-table", label: "2. 核心维度对照表" },
        { id: "which-to-pick", label: "3. 不同人群如何选择" }
      ],
      relatedLinks: [
        { label: "词条：常见代理协议对比", relPath: "glossary/proxy-protocols/index.html" },
        { label: "指南：VPN 机场 7 项选型指标", relPath: "blog/how-to-choose-airport/index.html" },
        { label: "工具：机场横向对比工具", relPath: "compare/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="arch-diff">1. 协议架构与路由机制差异</h2>
        <p>传统海外商业 VPN（如采用 WireGuard 或 OpenVPN 的客户端）在设计初衷上主要是保护公共 Wi-Fi 隐私及跨地区流媒体切换，默认将全部设备流量封包发往海外服务器，特征在复杂网络出口下较容易被识别或限速。</p>
        <p>而主流机场服务端采用 TLS 伪装或轻量加密代理协议（见 <a href="${root}glossary/proxy-protocols/index.html">代理协议词条</a>），配合国内入口中转与客户端规则文件，能让国内网页继续直连、海外请求按需分流。</p>

        <h2 id="compare-table">2. 核心维度对照表</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>对比维度</th>
                <th>传统海外商业 VPN</th>
                <th>分流代理机场（订阅制）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>典型协议</td>
                <td>OpenVPN / WireGuard / IKEv2</td>
                <td>Shadowsocks / Trojan / VLESS / Hysteria2</td>
              </tr>
              <tr>
                <td>客户端生态</td>
                <td>厂商专用闭源 App 为主</td>
                <td>开源通用客户端（Clash Verge / Shadowrocket 等）</td>
              </tr>
              <tr>
                <td>分流精细度</td>
                <td>偏全局隧道，部分支持简单分应用</td>
                <td>支持细粒度域名、IP、GEOIP 与策略组切换</td>
              </tr>
              <tr>
                <td>国内三网延迟</td>
                <td>通常海外直连，晚高峰波动较大</td>
                <td>支持国内中转/专线入口，亚太延迟通常更可控</td>
              </tr>
              <tr>
                <td>计费方式</td>
                <td>固定周期无限流量为主（常年付偏贵）</td>
                <td>按月流量包或按量不限时为主</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="which-to-pick">3. 不同人群如何选择</h2>
        <p>如果你在海外旅居、重点关注公开隐私审计与企业合规，传统正规商业 VPN 更符合需求；如果你身处国内网络环境、需要同时兼顾国内应用不卡顿与海外开发/检索效率，具备标准分流规则的代理机场通常体验更顺畅。</p>`
    },
    {
      filePath: "blog/avoid-airport-scams/index.html",
      canonicalPath: "/blog/avoid-airport-scams/",
      title: "购买机场节点前必查 8 件事：跑路信号与风险控制 | tiziyun.blog",
      description:
        "总结机场节点选购中最常见的营销骗局与跑路前兆：超低价永久套餐、强制高额年付、关闭工单与异常充返活动，并给出实用安全建议。",
      h1: "机场避坑指南：购前核查清单与低风险付费策略",
      sectionLabel: "博客文章",
      sectionNav: "blog",
      searchCategory: "风险控制",
      searchKeywords: "机场避坑 防跑路 机场推荐风险 永久套餐 隐私安全",
      directAnswer:
        "所有代理服务都存在不可预测的运维与合规波动，最有效的避坑方式不是「寻找绝对不会跑路的商家」，而是守住三条底线：坚持月付为主、警惕违背带宽成本的「永久/无限」噱头、并做好个人账号与订阅链接的隔离。",
      toc: [
        { id: "signals", label: "1. 需要立刻警惕的 5 个高风险信号" },
        { id: "checklist-8", label: "2. 购买前必查 8 项清单" },
        { id: "privacy", label: "3. 日常使用隐私边界建议" }
      ],
      relatedLinks: [
        { label: "排行：低预算月付评估", relPath: "ranking/budget/index.html" },
        { label: "指南：7 项客观选型指标", relPath: "blog/how-to-choose-airport/index.html" },
        { label: "政策：本站非虚构编辑政策", relPath: "editorial-policy/index.html" }
      ],
      contentHtml: () => `
        <h2 id="signals">1. 需要立刻警惕的 5 个高风险信号</h2>
        <ul>
          <li><strong>「永久不限流量 / 终身会员」：</strong>带宽和服务器每月都在产生持续成本，所谓一次性买断终身使用在商业逻辑上不可持续。</li>
          <li><strong>「低至 1 元/月还带 IEPL 专线」：</strong>专线带宽成本透明，远低于合理成本的宣传要么是公网冒充专线，要么依赖极高超售。</li>
          <li><strong>突发大额充返促销且取消月付：</strong>只保留年付/两年付或高额充值送翻倍余额，往往是资金链紧张的典型信号。</li>
          <li><strong>强制下载来历不明的闭源安装包：</strong>无法导出通用节点配置且没有公开开源地址时，需高度警惕系统权限风险。</li>
          <li><strong>全网铺天盖地无来源「第一名」榜单：</strong>没有真实测试日期、没有明确缺点的所谓排行榜，大多属于纯返佣软文。</li>
        </ul>

        <h2 id="checklist-8">2. 购买前必查 8 项清单</h2>
        <ol>
          <li>是否允许单月小额购买试错？</li>
          <li>是否清晰写明套餐流量重置日及倍率规则？</li>
          <li>是否标明同时在线 IP 或设备数限制？</li>
          <li>是否兼容标准开源客户端（Clash / Shadowrocket）？</li>
          <li>节点列表是否区分直连、中转或专线？</li>
          <li>AI / 流媒体特殊节点是否有额外倍率或独立声明？</li>
          <li>是否具备正常可通的工单或公告渠道？</li>
          <li>自身是否准备了小额备用订阅，避免单点停服影响重要工作？</li>
        </ol>

        <h2 id="privacy">3. 日常使用隐私边界建议</h2>
        <p>注册机场面板时建议使用专用邮箱和独立随机密码，切勿与主力银行、工作邮箱共用相同密码；敏感通信应始终确保目标网站本身启用 HTTPS 端到端加密。</p>`
    }
  ];

  // C. FIVE GLOSSARY ENTRIES (/glossary/.../)
  const glossary: ArticleConfig[] = [
    {
      filePath: "glossary/iepl-iplc/index.html",
      canonicalPath: "/glossary/iepl-iplc/",
      title: "什么是 IEPL 与 IPLC 专线？机场线路类型名词解释 | tiziyun.blog",
      description:
        "用通俗语言解释机场宣传中常见的 IEPL、IPLC 专线、BGP 中转与公网直连之间的技术差异、延迟表现和成本结构。",
      h1: "IEPL 与 IPLC 专线词条解释：原理、延迟与成本差异",
      sectionLabel: "知识百科",
      sectionNav: "blog",
      searchCategory: "知识百科",
      searchKeywords: "IEPL IPLC 专线机场 中转线路 直连 词条",
      directAnswer:
        "IPLC（国际专线）和 IEPL（国际以太网专线）指数据包通过运营商级点对点内网通道直接跨区传输，不经过拥挤的公网国际出口，因此晚高峰延迟稳定、丢包少，但带宽采购成本显著高于普通公网中转。",
      toc: [
        { id: "def", label: "1. 核心定义对比" },
        { id: "identify", label: "2. 如何理性看待「专线」宣传" }
      ],
      relatedLinks: [
        { label: "专题：高端专线机场专题", relPath: "recommend/premium/index.html" },
        { label: "排行：稳定性优先排行榜", relPath: "ranking/stable/index.html" },
        { label: "教程：Windows 客户端配置", relPath: "guides/windows/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="def">1. 核心定义对比</h2>
        <ul>
          <li><strong>公网直连：</strong>本地宽带直接连接海外 VPS，受晚高峰国际出口拥塞影响最大。</li>
          <li><strong>国内中转：</strong>用户先连入国内 BGP 或单线服务器，再由机房转发到海外落地，三网均衡性较好。</li>
          <li><strong>IPLC / IEPL 专线：</strong>入口与海外落地点之间走专有内网链路，绕开公网拥堵路由节点，延迟波动通常最小。</li>
        </ul>

        <h2 id="identify">2. 如何理性看待「专线」宣传</h2>
        <p>普通用户无法仅凭节点名称判断商家是否真的采购了足额专线，只能通过晚高峰连续丢包观察、价格合理性以及参考 <a href="${root}recommend/premium/index.html">高端专线评估标准</a> 综合判断。</p>`
    },
    {
      filePath: "glossary/traffic-multiplier/index.html",
      canonicalPath: "/glossary/traffic-multiplier/",
      title: "什么是机场流量倍率（0.5x/1x/2x）？词条与换算示例 | tiziyun.blog",
      description:
        "解释机场节点后缀 0.2x、0.5x、1x、2x、5x 倍率的扣费机制，以及为什么倍率直接决定了套餐的真实可用流量。",
      h1: "机场流量倍率是什么意思：计费机制与实际消耗计算",
      sectionLabel: "知识百科",
      sectionNav: "blog",
      searchCategory: "知识百科",
      searchKeywords: "流量倍率 0.5x 2x 倍率折算 性价比机场",
      directAnswer:
        "流量倍率是指使用某个特定节点时，机场后台按「实际消耗流量 × 节点倍率」来扣除你套餐额度的规则。比如走 2x 节点下载 1GB 文件，面板流量会扣掉 2GB；走 0.5x 节点则只扣 0.5GB。",
      toc: [
        { id: "why-mult", label: "1. 为什么不同节点倍率不一样" },
        { id: "calc-example", label: "2. 实际扣费计算示例" }
      ],
      relatedLinks: [
        { label: "排行：性价比与每 GB 计算器", relPath: "ranking/value/index.html" },
        { label: "文章：性价比机场折算避坑", relPath: "blog/value-per-gb-guide/index.html" },
        { label: "教程：分流规则与避免误走高倍率", relPath: "guides/subscription-rules/index.html" }
      ],
      contentHtml: (root) => `
        <h2 id="why-mult">1. 为什么不同节点倍率不一样</h2>
        <p>不同地区的带宽与 IP 成本差距巨大：普通机房中转节点成本低，通常设为 <code>1x</code>；带宽充足的冷门或直连节点可能设为 <code>0.5x</code> 鼓励分流；而昂贵的跨境专线或家宽流媒体解锁节点常设为 <code>2x</code> 甚至更高。</p>

        <h2 id="calc-example">2. 实际扣费计算示例</h2>
        <p>如果你购买了 100GB 月付套餐，却长期使用一个 <code>2x</code> 倍率的流媒体节点看 4K 视频，实际有效额度只有 50GB。建议配合 <a href="${root}guides/subscription-rules/index.html">分流规则教程</a> 将大流量下载与常规浏览分开指定节点。</p>`
    },
    {
      filePath: "glossary/proxy-protocols/index.html",
      canonicalPath: "/glossary/proxy-protocols/",
      title: "Shadowsocks/VMess/VLESS/Trojan/Hysteria2 协议区别 | tiziyun.blog",
      description:
        "快速看懂机场常见的五大代理协议：Shadowsocks (SS/2022)、VMess、VLESS Reality、Trojan 与基于 QUIC 的 Hysteria2 各自特点。",
      h1: "常见代理协议词条对比：加密、伪装与抗丢包特性",
      sectionLabel: "知识百科",
      sectionNav: "blog",
      searchCategory: "知识百科",
      searchKeywords: "Shadowsocks VMess VLESS Trojan Hysteria2 协议对比",
      directAnswer:
        "目前主流机场以 Shadowsocks (AEAD/2022) 和 Trojan 为基础主力，搭配 VLESS Reality（强 TLS 伪装）或 Hysteria2（基于 UDP/QUIC 的弱网抗丢包加速）。普通用户只需确保客户端内核支持对应协议即可，不必迷信单一协议名。",
      toc: [
        { id: "proto-table", label: "1. 五大常见协议特性表" },
        { id: "client-compat", label: "2. 客户端兼容性建议" }
      ],
      relatedLinks: [
        { label: "文章：VPN 与机场分流代理区别", relPath: "blog/vpn-vs-airport/index.html" },
        { label: "教程：Android 客户端配置", relPath: "guides/android/index.html" },
        { label: "教程：Windows 客户端配置", relPath: "guides/windows/index.html" }
      ],
      contentHtml: () => `
        <h2 id="proto-table">1. 五大常见协议特性表</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>协议名称</th>
                <th>传输层</th>
                <th>主要特点与适用场景</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Shadowsocks (AEAD / 2022)</td>
                <td>TCP / UDP</td>
                <td>轻量高效、硬件开销低，常搭配国内中转或专线使用</td>
              </tr>
              <tr>
                <td>Trojan</td>
                <td>TCP + TLS</td>
                <td>模拟标准 HTTPS 流量特征，配置成熟稳定</td>
              </tr>
              <tr>
                <td>VMess</td>
                <td>TCP / WS + TLS</td>
                <td>早期 V2Ray 主力协议，对系统时间同步较敏感</td>
              </tr>
              <tr>
                <td>VLESS (Reality)</td>
                <td>TCP + TLS</td>
                <td>去除冗余加密头，结合 Reality 可降低自建或直连识别风险</td>
              </tr>
              <tr>
                <td>Hysteria2</td>
                <td>UDP (QUIC)</td>
                <td>针对高丢包、跨洋直连链路做拥塞控制优化，但部分运营商对 UDP 限速</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="client-compat">2. 客户端兼容性建议</h2>
        <p>如遇到机场同时下发 VLESS Reality 或 Hysteria2 节点，请确保使用的客户端内核为较新的 Mihomo（Clash Meta）或 sing-box，老旧原版 Clash 客户端无法识别新协议。</p>`
    },
    {
      filePath: "glossary/tun-mode/index.html",
      canonicalPath: "/glossary/tun-mode/",
      title: "系统代理与 TUN 虚拟网卡模式区别与使用场景 | tiziyun.blog",
      description:
        "搞懂 Clash 等代理软件中「系统代理」与「TUN 模式」的底层区别，解决终端命令行、游戏与非标准端口软件无法走代理的问题。",
      h1: "TUN 模式词条解释：全局接管、终端代理与适用场景",
      sectionLabel: "知识百科",
      sectionNav: "blog",
      searchCategory: "知识百科",
      searchKeywords: "TUN模式 系统代理 虚拟网卡 Clash 终端代理",
      directAnswer:
        "「系统代理」只是在操作系统设置里填入一个 HTTP/SOCKS5 端口地址，依赖软件主动去读取；而「TUN 模式」会在系统里创建一张虚拟网卡，在更底层接管全部网络流量并继续按 Rule 规则分流，适合终端、游戏及桌面客户端。",
      toc: [
        { id: "diff", label: "1. 工作层级对比" },
        { id: "when", label: "2. 什么时候应该开启 TUN" }
      ],
      relatedLinks: [
        { label: "教程：Windows 客户端配置", relPath: "guides/windows/index.html" },
        { label: "教程：macOS 客户端配置", relPath: "guides/macos/index.html" },
        { label: "教程：订阅与分流规则", relPath: "guides/subscription-rules/index.html" }
      ],
      contentHtml: () => `
        <h2 id="diff">1. 工作层级对比</h2>
        <ul>
          <li><strong>系统代理（应用层）：</strong>无需管理员权限，浏览器与支持读取系统代理的软件即可生效，性能损耗极低。</li>
          <li><strong>TUN 模式（网络层虚拟网卡）：</strong>通常需要安装服务权限或管理员授权，能捕获不遵循系统代理设置的程序（如部分桌面端软件、Git/CLI 工具与 UDP 游戏流量）。</li>
        </ul>

        <h2 id="when">2. 什么时候应该开启 TUN</h2>
        <p>日常仅看网页时开启「系统代理」已足够省电稳定；只有当你发现终端 <code>curl</code>、开发工具或特定桌面程序无法联网时，再开启 TUN 模式即可。</p>`
    },
    {
      filePath: "glossary/subscription-url/index.html",
      canonicalPath: "/glossary/subscription-url/",
      title: "什么是机场订阅链接（Subscription URL）与托管配置 | tiziyun.blog",
      description:
        "解释机场订阅链接的工作原理、为什么比手动逐个添加节点更安全高效，以及订阅地址 Token 泄露后的风险处理方法。",
      h1: "机场订阅链接词条解释：工作机制与链接安全保管",
      sectionLabel: "知识百科",
      sectionNav: "blog",
      searchCategory: "知识百科",
      searchKeywords: "订阅链接 Subscription URL Clash 托管配置",
      directAnswer:
        "机场订阅链接是一个包含节点服务器列表、协议参数与分流规则的 HTTPS 地址。客户端只需导入这一条链接，就能在节点 IP 或端口更新时一键同步全部配置，无需人工逐条修改。",
      toc: [
        { id: "how-it-works", label: "1. 订阅链接如何工作" },
        { id: "leak-risk", label: "2. 为什么必须保护订阅链接" }
      ],
      relatedLinks: [
        { label: "教程：订阅与分流规则设置", relPath: "guides/subscription-rules/index.html" },
        { label: "教程：iOS 小火箭订阅导入", relPath: "guides/ios/index.html" },
        { label: "教程：Windows 客户端导入", relPath: "guides/windows/index.html" }
      ],
      contentHtml: () => `
        <h2 id="how-it-works">1. 订阅链接如何工作</h2>
        <p>当你点击客户端的「更新订阅」时，客户端会向订阅链接发起请求并下载最新编码后的节点清单（Base64 或 Clash YAML 格式），同时可附带返回你的套餐已用流量与到期时间信息。</p>

        <h2 id="leak-risk">2. 为什么必须保护订阅链接</h2>
        <p>订阅链接往往携带个人专属鉴权 Token，一旦泄露给他人，对方不需要你的面板密码即可导入全部节点并消耗你的流量。若怀疑泄露，请立即登录商家面板点击「重置订阅地址」。</p>`
    }
  ];

  guides.forEach((g) => pages.push(buildArticlePage(g)));
  blogs.forEach((b) => pages.push(buildArticlePage(b)));
  glossary.forEach((gl) => pages.push(buildArticlePage(gl)));

  // D. TRUST & POLICY PAGES
  const trustPages: {
    filePath: string;
    canonicalPath: string;
    title: string;
    description: string;
    h1: string;
    body: (root: string) => string;
  }[] = [
    {
      filePath: "about/index.html",
      canonicalPath: "/about/",
      title: "关于我们：定位、编辑原则与非虚构承诺 | tiziyun.blog",
      description:
        "了解 tiziyun.blog 的建站初衷、内容核验标准、数据透明机制以及对中文机场与网络代理科普的客观立场。",
      h1: "关于梯子云（tiziyun.blog）：客观核验与技术科普门户",
      body: (root) => `
        <p><strong>tiziyun.blog</strong> 是一个专注于网络代理协议科普、机场节点选型核查方法与多平台开源客户端配置教程的中文资讯站点。</p>
        <h2>为什么我们要做「非虚构」资讯站？</h2>
        <p>在中文搜索结果中，关于「机场推荐」「性价比机场」「梯子推荐」的内容长期充斥着复制粘贴的假排行、凭空编造的测速截图以及只写优点不写风险的返佣软文。</p>
        <p>因此，我们在架构设计上立下三条硬性边界：</p>
        <ul>
          <li><strong>绝不虚构品牌、价格或测速：</strong>未经实际账单与测试环境核实的商业字段一律标为「尚未核实」，未核实套餐不参与自动排序。</li>
          <li><strong>绝不伪造编辑身份：</strong>我们以站点统一核验标准对内容负责，不编造虚假人物履历或虚构评测经历。</li>
          <li><strong>统一数据源维护：</strong>所有档案与对比数据均来自单一数据模型，避免自相矛盾。</li>
        </ul>
        <p>进一步了解我们的评分与披露规则，请阅读 <a href="${root}editorial-policy/index.html">编辑政策</a>。</p>`
    },
    {
      filePath: "editorial-policy/index.html",
      canonicalPath: "/editorial-policy/",
      title: "编辑政策与评测标准：资料来源、排行依据与披露 | tiziyun.blog",
      description:
        "公开说明 tiziyun.blog 的内容来源分级、机场推荐标准、排行榜计算规则、更新周期、商业合作边界与联盟推广披露原则。",
      h1: "编辑政策与资料核验标准",
      body: () => `
        <h2>1. 内容来源与资料分级</h2>
        <p>本站所有关于机场与 VPN 节点的信息严格划分为四类标签，绝不混淆：</p>
        <ul>
          <li><strong>官方公开资料：</strong>直接取自服务商官网公开套餐页面或条款文档。</li>
          <li><strong>编辑整理资料：</strong>由站点维护者基于协议规范、路由架构与常见条款进行的结构化归纳。</li>
          <li><strong>实际测试结果：</strong>仅在记录明确测试时间、本地运营商环境与采样结果后方可标注为 <code>tested</code>。</li>
          <li><strong>尚未核实资料：</strong>缺失实测或尚未接入真实商家信息的项目，一律公开显示「尚未核实」。</li>
        </ul>

        <h2>2. 推荐标准与排行依据</h2>
        <ul>
          <li>不存在「绝对第一」，不同预算、地区与用途（办公、AI、流媒体、备用）对应不同选择标准。</li>
          <li>性价比排序严格依据「每 GB 实际单价 = 套餐价格 ÷ (可用流量 ÷ 倍率)」，区分月付、年付与不限时套餐。</li>
          <li>无实测数据时，不使用任何测速数字参与评分。</li>
        </ul>

        <h2>3. 更新机制与纠错流程</h2>
        <p>每篇教程、排行与档案页面均标注实际发布时间与最后核验日期。如某服务商调整定价、改变倍率或停止服务，将在核实后同步更新对应数据字段。</p>

        <h2>4. 商业合作与联盟推广披露</h2>
        <p>本站不接受付费买榜或要求删改客观缺点描述的公关请求。部分机场资料与对比页面中包含站方配置的官方邀请/联盟推广链接（链接标注 <code>rel="nofollow sponsored"</code>），用户通过该链接注册时，本站可能获得服务商返佣，但这绝不改变每 GB 基准单价计算规则与购前风险提示。</p>`
    },
    {
      filePath: "contact/index.html",
      canonicalPath: "/contact/",
      title: "联系方式与内容勘误反馈 | tiziyun.blog",
      description:
        "如何联系 tiziyun.blog 提交机场资料核验线索、教程技术勘误、过期链接报告或编辑政策咨询。",
      h1: "联系我们与资料勘误",
      body: (root) => `
        <p>如果你在使用本站教程或浏览资料档案时发现失效链接、协议版本过时或具体参数变动，欢迎通过以下渠道提交核验线索与勘误建议：</p>
        <ul>
          <li><strong>站点主域名：</strong><code>https://tiziyun.blog</code></li>
          <li><strong>开源仓库反馈（Issues）：</strong><a href="https://github.com/tangtang856/tiziyun.blog" rel="noopener noreferrer">GitHub 仓库 tangtang856/tiziyun.blog</a></li>
          <li><strong>联系邮箱（站务与勘误）：</strong><code>contact@tiziyun.blog</code>（请附带页面 URL 与可核验的参考依据）</li>
        </ul>
        <div class="callout callout-info">
          <strong>商业提交说明：</strong>本站不接受付费买榜、不接受要求删除客观缺点描述的公关请求。任何希望纳入资料库的服务，均需先满足 <a href="${root}editorial-policy/index.html">编辑政策</a> 的可核验条件。
        </div>`
    },
    {
      filePath: "privacy-policy/index.html",
      canonicalPath: "/privacy-policy/",
      title: "隐私政策：零追踪纯静态站点数据说明 | tiziyun.blog",
      description:
        "tiziyun.blog 隐私政策：说明本站纯静态架构不主动收集用户个人身份信息、不使用侵入式第三方追踪 Cookie 的原则。",
      h1: "隐私政策（Privacy Policy）",
      body: () => `
        <p>最后更新日期：${UPDATED_DATE}</p>
        <h2>1. 我们收集哪些信息</h2>
        <p><strong>tiziyun.blog</strong> 采用纯静态 HTML/CSS 与本地客户端交互脚本构建：</p>
        <ul>
          <li>本站不设用户注册、登录或支付结算系统，不主动收集你的姓名、手机号、邮箱或支付账号。</li>
          <li>站内搜索功能与「每 GB 成本计算器」「横向对比工具」均在你的浏览器本地内存运行，不会将输入内容上传至后台数据库。</li>
        </ul>
        <h2>2. 服务器与 CDN 基础访问日志</h2>
        <p>本站托管部署在 Cloudflare Pages 静态边缘网络上，底层基础设施可能根据安全防护（如 DDoS 防护）需要保留短暂的标准 HTTP 请求元信息，具体处理遵循基础设施提供方的标准隐私条款。</p>
        <h2>3. 外部链接</h2>
        <p>当你点击站内提供的外部官方文档或开源仓库链接离开 tiziyun.blog 后，目标站点的隐私与 Cookie 政策不受本站控制。</p>`
    },
    {
      filePath: "disclaimer/index.html",
      canonicalPath: "/disclaimer/",
      title: "免责声明：技术科普边界与第三方服务风险提示 | tiziyun.blog",
      description:
        "tiziyun.blog 免责声明：明确网络技术科普信息边界、第三方网络服务可用性风险提示与合规使用提醒。",
      h1: "免责声明（Disclaimer）",
      body: () => `
        <p>最后更新日期：${UPDATED_DATE}</p>
        <h2>1. 信息用途边界</h2>
        <p>tiziyun.blog 所刊载的代理协议解析、客户端配置教程、流量倍率计算方法与机场资料核查框架，均仅供网络技术研究、跨境研发调试参考与消费者风险识别教育之用，不构成对任何第三方商业服务的担保。</p>
        <h2>2. 第三方服务与资金风险提示</h2>
        <p>第三方网络代理与 VPN 服务由独立运营方提供，其线路可用性、IP 归属风控、资费政策及长期存续情况可能随时发生变化。任何用户在选择第三方服务时应自行评估风险并遵守所在国家或地区的相关法律法规，谨慎控制单次预付周期与金额。</p>
        <h2>3. 准确性与时效性</h2>
        <p>我们将尽力依据公开可核验信息维护内容更新，但无法保证所有第三方软件更新或外部网络规则变化都能在第一时间同步反映。如发现偏差，欢迎联系我们修正。</p>`
    }
  ];

  trustPages.forEach((tp) => {
    pages.push({
      filePath: tp.filePath,
      canonicalPath: tp.canonicalPath,
      title: tp.title,
      description: tp.description,
      h1: tp.h1,
      searchMeta: {
        category: "站点规范",
        keywords: `${tp.h1} tiziyun.blog`
      },
      breadcrumbs: [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        { label: tp.h1.split("：")[0], canonicalPath: tp.canonicalPath }
      ],
      bodyHtml: (root) => `
      <section class="section">
        <div class="container">
          ${renderBreadcrumbHtml(
            [
              { label: "首页", relPath: "index.html" },
              { label: tp.h1.split("：")[0] }
            ],
            root
          )}
          <div class="article-main" style="max-width:860px">
            <h1>${escapeHtml(tp.h1)}</h1>
            ${tp.body(root)}
          </div>
        </div>
      </section>`
    });
  });

  // E. 404 PAGE (noindex, excluded from sitemap)
  pages.push({
    filePath: "404.html",
    canonicalPath: "/404.html",
    title: "页面未找到 (404) | tiziyun.blog",
    description: "请求的页面不存在或已移动，请返回 tiziyun.blog 首页或通过站内搜索查找所需机场选购与教程内容。",
    h1: "404 — 未找到你要访问的页面",
    robots: "noindex, follow",
    includeInSitemap: false,
    bodyHtml: (root) => `
    <section class="section">
      <div class="container">
        <div class="card" style="max-width:720px;margin:1rem auto;text-align:center;padding:2rem">
          <h1>404 — 未找到你要访问的页面</h1>
          <p>你访问的链接可能已被移动、拼写有误，或当前尚未收录该专题页面。你可以使用顶部搜索框检索关键词，或直接进入下方常用频道继续浏览：</p>
          <ul style="text-align:left;max-width:460px;margin:0 auto 1.25rem">
            <li>查看机场类型与性价比核算：<a href="${root}ranking/value/index.html">性价比排行榜与每 GB 计算器</a></li>
            <li>多档案横向对照参数：<a href="${root}compare/index.html">机场与 VPN 节点对比工具</a></li>
            <li>按平台配置订阅：<a href="${root}guides/windows/index.html">Windows</a> / <a href="${root}guides/ios/index.html">iOS</a> / <a href="${root}guides/android/index.html">Android</a> / <a href="${root}guides/macos/index.html">macOS</a></li>
          </ul>
          <div class="hero-actions" style="justify-content:center">
            <a class="btn btn-primary" href="${root}index.html">返回网站首页</a>
            <a class="btn btn-secondary" href="${root}ranking/overall/index.html">查看综合排行榜</a>
            <a class="btn btn-secondary" href="${root}guides/windows/index.html">打开教程中心</a>
            <a class="btn btn-secondary" href="${root}compare/index.html">机场横向对比</a>
          </div>
        </div>
      </div>
    </section>`
  });

  return pages;
}
