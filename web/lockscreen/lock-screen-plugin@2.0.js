// lock-screen-plugin@2.0.js
// v2.0(2026-12-19): 全局 verifyMode（local 默认 / cloud=Supabase RPC）+ 英文标题 Enter PIN
//   - 新增 config.verifyMode: 'local'（默认，前端固定逻辑验证，PIN=mmddHH，行为与 v1.6 一致）
//     | 'cloud'（Supabase RPC 云端校验，密码哈希与失败限流都在库侧，页面只收到 ok/locked）
//   - 新增 config.supabase { url, key, fn:'verify_passcode', app:'default', timeoutMs:8000 }（仅 cloud 模式使用；
//     key 传 publishable key（公开凭据），权限完全由 RLS + SECURITY DEFINER 函数决定）
//   - checkPin() 异步化：cloud 模式 await fetch `POST <url>/rest/v1/rpc/<fn>`（AbortController 超时），
//     验证中显示「验证中…」并防重入；错误 PIN / 网络离线 / 次数锁定 / 缺配置 分别提示且保持锁屏
//   - 重开页面仍按本地到期令牌 lockScreenUnlockUntil 免 PIN（cloud 模式同样只是体验缓存，不是授权凭据；
//     真门控数据需 Supabase Auth + RLS，见 documents/solutions/lock-screen-supabase-verify-design-v1.0-20261219.md）
//   - 英文默认标题 'Enter Passcode' → 'Enter PIN'（与内部 pinLength/checkPin/#pin-inputs 命名对齐；中文「请输入密码」不变）
//   - 导出 LockScreen.VERSION = { version:'2.0', date:'2026-12-19' }
// v1.6(2026-12-18): 国际化 + 文案/默认态调整
//   - 标题默认改「请输入密码」（英文 locale =「Enter Passcode」）；宿主传 config.title 仍优先
//   - 有效期选项文案：label「确认有效期为 7 天」、hint「公用/共享设备请勿勾选」（英文见 STRINGS.en）
//   - poetryPanel.defaultOpen 默认改 false（今日诗词面板默认折叠，点标题栏展开）
//   - 浏览器语言识别：navigator.languages/language 首项以 en 开头 ⇒ 英文，其余中文；
//     i18n 覆盖默认标题 / 错误提示 / 有效期 label+hint / 诗词面板头 / 4 套预设主题名 / 时间戳 locale
//   - 导出 LockScreen.VERSION = { version:'1.6', date:'2026-12-18' }（demo 页 title / footer 引用单一真源）
//   - 行为（有效期/主题/面板/回调）与 v1.5 完全一致，仅默认值与文案层变化
// v1.5(2026-12-17): 解屏有效期 N 天
//   - 新增 config.unlockValidity（默认 24 小时）：解屏后 N 天内重开页面免 PIN
//   - 新增 config.longUnlockValidity（默认 7 天）：勾选锁屏底部 checkbox 后本次解屏生效 7 天
//   - 新增 config.validityOption { enabled, label, hint }：checkbox 与提示文案（默认启用，
//     label「确认解屏有效期为 7 天」，每次锁屏 / 解屏后重置为不勾选，不持久化）
//   - 有效期落 localStorage[config.storageKey]（默认 lockScreenUnlockUntil，存到期时间戳）；
//     v1.4 的 lastUnlockTime 不再读写（@1.5 页面首次加载需输一次 PIN）
//   - 修被动恢复续期：checkLockStatus 命中有到期只恢复解屏态（restoreUnlocked），不重写到期时间
//     （v1.4 每次加载走 unlock() 重写 lastUnlockTime，等于刷新即续满一窗）
//   - lockDuration 语义收窄为会话超时自动锁屏（默认 30 分钟，无活动监听），与解屏有效期分离
//   - 主动锁屏吊销：lock(callback, { revokeValidity: true }) 或 revokeValidity() 清掉有效期令牌
//     （默认 lock() 与会话超时锁定不吊销 —— 有效期语义是「重开页面免 PIN」；demo 锁屏按钮传 true）
// v1.4(2026-09-09): 成套主题色系统
//   - 锁屏界面散落的硬编码颜色统一抽取为 CSS 变量（背景渐变 / 强调色 / 文字 / 错误 /
//     PIN 边框 / 键盘按钮 / 诗词面板标题渐变 等），保证视觉成套
//   - 内置 4 套预设主题：
//       violet-star   紫蓝星辰（默认）
//       midnight-blue  深蓝夜空
//       forest-green   墨绿
//       sunset-amber   暖橙
//   - 新增配置项：
//       config.defaultTheme   默认主题名（字符串），未匹配回退 violet-star
//       config.themes         自定义主题（对象），形如 { 'my-theme': { label:'我的', vars: {'--lock-accent':'#fff', ...} } }
//       config.themeSwitcher  { enabled: true } 控制是否渲染锁屏界面主题下拉
//       config.onThemeChange  主题切换回调 (name) => {}
//   - 持久化：切换后写入 localStorage.lockScreenTheme，优先级
//       localStorage.lockScreenTheme > config.defaultTheme > 'violet-star'
//   - 主题下拉位于锁屏界面左上角（避开右上角诗词面板），z-index:130
// v1.3(2026-09-08): 今日诗词悬浮面板能力
//   config.poetryPanel = { enabled: true, defaultOpen: true }
//     - 右上角 fixed 悬浮面板，展示完整诗词（todayInfo.poemParagraphs 全部段落）
//     - 标题栏可点击折叠/展开，defaultOpen 控制初始态（默认展开）
//     - z-index:140，高于锁屏遮罩 z-50：锁屏时也悬浮可见，位于右上角不遮挡居中 PIN 键盘
//   config.todayInfo（null 时面板不渲染）：
//   {
//     dateLine: '丙午年（马）七月十七 · 白露',
//     poemTitle: '月夜忆舍弟', poemAuthor: '杜甫',
//     poemParagraphs: ['戍鼓断人行...', '露从今夜白...', ...]  // 完整诗词段落
//   }
// v1.1: 基础锁屏（PIN=mmddHH、自动锁定、键盘输入、本地存储解锁状态）
class LockScreen {
  // 版本单一真源（demo 页 title / footer / 契约用例均引用此处）
  static VERSION = { version: '2.0', date: '2026-12-19' };

  // 多语言文案（zh 默认；en 当浏览器语言首项以 en 开头）
  static STRINGS = {
    zh: {
      title: '请输入密码',
      error: 'PIN码错误，请重试',
      validityLabel: '确认有效期为 7 天',
      validityHint: '公用/共享设备请勿勾选',
      poetryHead: '📜 今日诗词',
      verifying: '验证中…',
      offline: '无法验证，请检查网络后重试',
      lockedOut: '尝试次数过多，请稍后再试',
      missingConfig: '云端验证未配置，请联系管理员',
      locale: 'zh-CN',
      themes: {
        'violet-star': '紫蓝星辰',
        'midnight-blue': '深蓝夜空',
        'forest-green': '墨绿',
        'sunset-amber': '暖橙'
      }
    },
    en: {
      title: 'Enter PIN',
      error: 'Incorrect PIN, try again',
      validityLabel: 'Keep this page unlocked for 7 days',
      validityHint: 'Do not check on shared devices',
      poetryHead: "📜 Today's Poem",
      verifying: 'Verifying…',
      offline: 'Cannot verify, check your network and retry',
      lockedOut: 'Too many attempts, try again later',
      missingConfig: 'Cloud verify is not configured',
      locale: 'en-US',
      themes: {
        'violet-star': 'Violet Star',
        'midnight-blue': 'Midnight Blue',
        'forest-green': 'Forest Green',
        'sunset-amber': 'Sunset Amber'
      }
    }
  };

  // 识别浏览器语言：navigator.languages 首项（或 navigator.language）以 en 开头 ⇒ 'en'，其余 'zh'
  static detectLang() {
    const nav = (typeof navigator !== 'undefined') ? navigator : null;
    if (!nav) return 'zh';
    const list = (nav.languages && nav.languages.length) ? nav.languages : [nav.language];
    const first = list && list.length ? String(list[0] || '') : '';
    return first.toLowerCase().startsWith('en') ? 'en' : 'zh';
  }

  // 预设主题的本地化名称（locale -> id -> label）；自定义主题沿用 config.themes[id].label
  static themeLabel(id, lang) {
    const t = (LockScreen.STRINGS[lang] || LockScreen.STRINGS.zh).themes || {};
    if (t[id]) return t[id];
    const preset = LockScreen.THEME_PRESETS[id];
    return (preset && preset.label) || id;
  }

  // 内置预设主题（id -> 中文标签）；CSS 变量块在 addStyles() 注入
  static THEME_PRESETS = {
    'violet-star':   { label: '紫蓝星辰' },
    'midnight-blue': { label: '深蓝夜空' },
    'forest-green':  { label: '墨绿' },
    'sunset-amber':  { label: '暖橙' }
  };

  constructor(options = {}) {
    // 浏览器语言（en ⇒ 英文文案；其余中文）
    this.lang = LockScreen.detectLang();
    this.strings = LockScreen.STRINGS[this.lang] || LockScreen.STRINGS.zh;

    // 默认配置
    this.config = {
      lockDuration: 30 * 60 * 1000, // 30分钟会话超时自动锁定（无活动监听）
      unlockValidity: 24 * 60 * 60 * 1000, // 解屏有效期（默认 24 小时，重开页面免 PIN）
      longUnlockValidity: 7 * 24 * 60 * 60 * 1000, // 勾选 checkbox 后的解屏有效期（默认 7 天）
      validityOption: {
        enabled: true,
        label: this.strings.validityLabel,
        hint: this.strings.validityHint
      },
      storageKey: 'lockScreenUnlockUntil', // localStorage 到期时间戳键名
      // 全局验证模式：'local'（默认，前端固定逻辑验证 PIN=mmddHH）| 'cloud'（Supabase RPC 校验）
      verifyMode: 'local',
      // cloud 模式参数（publishable key 属公开凭据；哈希/限流在库侧）
      supabase: { url: '', key: '', fn: 'verify_passcode', app: 'default', timeoutMs: 8000 },
      pinLength: 6, // PIN码长度
      containerId: 'lock-screen-container',
      title: this.strings.title,
      todayInfo: null, // 今日信息（农历/节气/推荐诗词），null 不渲染
      poetryPanel: { enabled: true, defaultOpen: false }, // 右上角悬浮诗词面板（默认折叠）
      defaultTheme: 'violet-star', // 默认主题名
      themes: null, // 自定义主题（对象），覆盖/扩展预设
      themeSwitcher: { enabled: true }, // 锁屏界面主题下拉开关
      onLock: null,  // 锁定回调函数
      onUnlock: null, // 解锁回调函数
      onThemeChange: null, // 主题切换回调 (name) => {}
      ...options
    };

    this.currentPin = [];
    this.lockTimer = null;
    this.isLocked = false;
    this.verifying = false;
    this.verifySeq = 0;        // 验证代次：lock/unlock/新验证都会 ++，迟到响应据此丢弃（r1 Y3）
    this._verifyController = null;

    // 合并主题清单（预设 + config.themes 自定义）
    this.themes = Object.assign(
      {},
      LockScreen.THEME_PRESETS,
      this.config.themes || {}
    );

    // 初始化
    this.init();
  }

  // 初始化锁屏功能
  init() {
    // 创建锁屏DOM
    this.createLockScreenDOM();

    // 创建右上角今日诗词悬浮面板
    this.createPoetryPanelDOM();

    // 获取DOM元素
    this.lockScreen = document.getElementById(this.config.containerId);
    this.pinInputs = document.getElementById('pin-inputs');
    this.errorMessage = document.getElementById('lock-error-message');
    this.verifyStatusEl = document.getElementById('lock-verify-status');
    this.deleteBtn = document.getElementById('pin-delete-btn');
    this.timestampEl = document.getElementById('lock-timestamp');
    this.validityCheckbox = document.getElementById('lock-validity-checkbox');

    // 绑定事件
    this.bindEvents();

    // 应用初始主题（localStorage > config.defaultTheme > violet-star）
    this.applyTheme(this.getInitialTheme(), false);

    // 渲染主题切换下拉
    this.renderThemeSwitcher();

    // 初始化时间戳
    this.updateTimestamp();
    setInterval(() => this.updateTimestamp(), 1000);

    // 检查是否需要锁定
    this.checkLockStatus();
  }

  // 计算初始主题（localStorage > config.defaultTheme > violet-star，未匹配回退）
  getInitialTheme() {
    const stored = localStorage.getItem('lockScreenTheme');
    if (stored && this.themes[stored]) return stored;
    const def = this.config.defaultTheme;
    if (def && this.themes[def]) return def;
    return 'violet-star';
  }

  // 应用主题：设置 data-lock-theme 属性 + 持久化（可选）+ 同步下拉 + 回调
  applyTheme(name, persist = true) {
    // 未知主题回退默认
    if (!this.themes[name]) name = 'violet-star';
    this.activeTheme = name;
    document.documentElement.setAttribute('data-lock-theme', name);
    if (persist) localStorage.setItem('lockScreenTheme', name);
    // 同步下拉选中态
    const sel = document.getElementById('lock-theme-select');
    if (sel) sel.value = name;
    // 回调
    if (typeof this.config.onThemeChange === 'function') {
      this.config.onThemeChange(name);
    }
  }

  // 主题下拉显示名：自定义主题用其 label，预设用当前语言 STRINGS（zh/en）
  themeLabel(id) {
    const custom = this.config.themes && this.config.themes[id];
    if (custom && custom.label) return custom.label;
    const fromStrings = (this.strings.themes || {})[id];
    if (fromStrings) return fromStrings;
    const t = this.themes[id];
    return (t && t.label) || id;
  }

  // 渲染锁屏界面主题下拉（themeSwitcher.enabled !== false 且 themes>1 时渲染）
  renderThemeSwitcher() {
    const sw = this.config.themeSwitcher || {};
    if (sw.enabled === false) return;
    if (Object.keys(this.themes).length < 2) return;
    if (document.getElementById('lock-theme-switcher')) return;

    const wrap = document.createElement('div');
    wrap.id = 'lock-theme-switcher';
    wrap.style.cssText = 'position:absolute;top:20px;left:20px;z-index:130;display:flex;align-items:center;gap:6px;background:rgba(255,255,255,0.10);padding:6px 10px;border-radius:8px;backdrop-filter:blur(6px);';
    const icon = document.createElement('span');
    icon.textContent = '🎨';
    icon.style.cssText = 'font-size:12px;';
    const sel = document.createElement('select');
    sel.id = 'lock-theme-select';
    sel.style.cssText = 'background:rgba(255,255,255,0.15);color:var(--lock-text);border:1px solid var(--lock-pin-border);border-radius:6px;padding:4px 8px;font-size:12px;outline:none;cursor:pointer;';
    Object.keys(this.themes).forEach(id => {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = this.themeLabel(id);
      sel.appendChild(opt);
    });
    sel.value = this.activeTheme;
    sel.addEventListener('change', () => this.applyTheme(sel.value));
    wrap.appendChild(icon);
    wrap.appendChild(sel);
    this.lockScreen.appendChild(wrap);
  }

  // 构建右上角悬浮诗词面板 HTML（poetryPanel.enabled 且有 todayInfo 时返回，否则空串）
  buildPoetryPanelHTML() {
    const panel = this.config.poetryPanel || {};
    if (!panel.enabled) return '';
    const info = this.config.todayInfo;
    if (!info) return '';

    // 完整诗词段落：优先 poemParagraphs，退回 poemLine 单联
    const paragraphs = (info.poemParagraphs && info.poemParagraphs.length)
      ? info.poemParagraphs
      : (info.poemLine ? [info.poemLine] : []);
    const poemHead = (info.poemTitle || info.poemAuthor)
      ? `<div style="text-align:center;margin-bottom:10px;">` +
        (info.poemTitle ? `<span style="font-weight:700;font-size:16px;color:var(--lock-panel-text);">《${info.poemTitle}》</span>` : '') +
        (info.poemAuthor ? `<span style="color:var(--lock-panel-muted);margin-left:8px;font-size:13px;">${info.poemAuthor}</span>` : '') +
        `</div>` : '';
    const paras = paragraphs.map(p =>
      `<p style="margin:6px 0;line-height:1.9;color:var(--lock-panel-text);font-family:'STSong','SimSun',serif;text-align:center;">${p}</p>`
    ).join('');
    if (!poemHead && !paras) return '';

    const dateLine = info.dateLine
      ? `<span style="opacity:.85;font-weight:400;font-size:12px;margin-left:6px;">${info.dateLine}</span>` : '';

    return `
      <div id="lock-poetry-panel" style="position:fixed;top:20px;right:20px;z-index:140;width:340px;max-width:calc(100vw - 40px);max-height:70vh;display:flex;flex-direction:column;background:#ffffff;border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,0.15);overflow:hidden;">
        <div id="lock-poetry-panel-head" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;cursor:pointer;background:var(--lock-panel-header-gradient);color:#ffffff;font-weight:600;font-size:14px;user-select:none;">
          <span>${this.strings.poetryHead}${dateLine}</span>
          <span id="lock-poetry-toggle" style="font-size:12px;line-height:1;margin-left:8px;">▾</span>
        </div>
        <div id="lock-poetry-panel-body" style="padding:14px 16px;overflow:auto;">
          ${poemHead}
          ${paras}
        </div>
      </div>
    `;
  }

  // 创建右上角悬浮诗词面板
  createPoetryPanelDOM() {
    if (document.getElementById('lock-poetry-panel')) return;
    const html = this.buildPoetryPanelHTML();
    if (!html) return;
    document.body.insertAdjacentHTML('beforeend', html);

    const head = document.getElementById('lock-poetry-panel-head');
    const body = document.getElementById('lock-poetry-panel-body');
    const toggle = document.getElementById('lock-poetry-toggle');
    const panel = this.config.poetryPanel || {};

    const applyOpen = (open) => {
      body.style.display = open ? 'block' : 'none';
      toggle.textContent = open ? '▾' : '▸';
    };
    // 初始态：defaultOpen !== false 即展开
    applyOpen(panel.defaultOpen !== false);
    head.addEventListener('click', () => {
      applyOpen(body.style.display === 'none');
    });
  }

  // 解屏有效期选项（validityOption.enabled !== false 时渲染；默认不勾选）
  buildValidityOptionHTML() {
    const vopt = Object.assign(
      { enabled: true, label: this.strings.validityLabel, hint: this.strings.validityHint },
      this.config.validityOption || {}
    );
    if (vopt.enabled === false) return '';
    return `
        <label class="lock-validity-option" id="lock-validity-option">
          <input type="checkbox" id="lock-validity-checkbox">
          <span>${vopt.label}</span>
        </label>
        <div class="lock-validity-hint" id="lock-validity-hint">${vopt.hint}</div>
    `;
  }

  // 创建锁屏所需的DOM元素
  createLockScreenDOM() {
    // 检查元素是否已存在
    if (document.getElementById(this.config.containerId)) return;

    const lockScreenHTML = `
      <div id="${this.config.containerId}" class="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 hidden">
        <div class="text-center mb-10">
          <i class="fa fa-lock text-primary text-4xl mb-4"></i>
          <h2 class="text-2xl font-bold lock-title">${this.config.title}</h2>
          <p class="mt-2" id="lock-timestamp"></p>
        </div>

        <!-- PIN码输入框 -->
        <div class="flex justify-center gap-3 mb-10" id="pin-inputs">
          ${Array(this.config.pinLength).fill().map(() =>
            `<input type="text" maxlength="1" class="pin-input" readonly>`
          ).join('')}
        </div>

        <!-- 数字键盘 -->
        <div class="grid grid-cols-3 gap-4">
          <button class="keypad-btn" data-number="1">1</button>
          <button class="keypad-btn" data-number="2">2</button>
          <button class="keypad-btn" data-number="3">3</button>
          <button class="keypad-btn" data-number="4">4</button>
          <button class="keypad-btn" data-number="5">5</button>
          <button class="keypad-btn" data-number="6">6</button>
          <button class="keypad-btn" data-number="7">7</button>
          <button class="keypad-btn" data-number="8">8</button>
          <button class="keypad-btn" data-number="9">9</button>
          <button class="keypad-btn opacity-0" disabled></button>
          <button class="keypad-btn" data-number="0">0</button>
          <button class="keypad-btn" id="pin-delete-btn">
            <i class="fa fa-backspace text-xl"></i>
          </button>
        </div>

        <div class="mt-8 text-sm hidden" id="lock-error-message">
          ${this.strings.error}
        </div>
        <div class="mt-2 text-sm hidden" id="lock-verify-status"></div>
        ${this.buildValidityOptionHTML()}
      </div>
    `;

    // 添加到body
    document.body.insertAdjacentHTML('beforeend', lockScreenHTML);

    // 添加必要的样式
    this.addStyles();
  }

  // 添加所需的CSS样式（主题色统一由 CSS 变量承载）
  addStyles() {
    const style = document.createElement('style');
    // 自定义主题变量块
    const customBlocks = this.config.themes
      ? Object.entries(this.config.themes).map(([id, t]) =>
          `[data-lock-theme="${id}"]{${Object.entries(t.vars || {}).map(([k, v]) => `${k}:${v}`).join(';')}}`
        ).join('')
      : '';

    style.textContent = `
      /* ===== 主题变量：默认（=violet-star） ===== */
      :root,
      [data-lock-theme="violet-star"] {
        --lock-bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        --lock-accent: #a78bfa;
        --lock-text: #ffffff;
        --lock-text-muted: rgba(255,255,255,0.72);
        --lock-error: #ef4444;
        --lock-pin-border: rgba(255,255,255,0.22);
        --lock-pin-filled-bg: rgba(167,139,250,0.18);
        --lock-keypad-bg: rgba(255,255,255,0.10);
        --lock-keypad-hover: rgba(255,255,255,0.20);
        --lock-keypad-text: #ffffff;
        --lock-panel-header-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        --lock-panel-text: #2c3e50;
        --lock-panel-muted: #7f8c8d;
      }
      [data-lock-theme="midnight-blue"] {
        --lock-bg-gradient: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
        --lock-accent: #667eea;
        --lock-pin-filled-bg: rgba(102,126,234,0.18);
        --lock-panel-header-gradient: linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%);
      }
      [data-lock-theme="forest-green"] {
        --lock-bg-gradient: linear-gradient(135deg, #0b3d2e 0%, #145a32 50%, #1e6b3e 100%);
        --lock-accent: #3fb985;
        --lock-pin-filled-bg: rgba(63,185,133,0.18);
        --lock-panel-header-gradient: linear-gradient(135deg, #0b3d2e 0%, #1e6b3e 100%);
      }
      [data-lock-theme="sunset-amber"] {
        --lock-bg-gradient: linear-gradient(135deg, #3d1f0e 0%, #8a3c1a 50%, #d97706 100%);
        --lock-accent: #fbbf24;
        --lock-pin-filled-bg: rgba(251,191,36,0.18);
        --lock-panel-header-gradient: linear-gradient(135deg, #3d1f0e 0%, #d97706 100%);
      }
      ${customBlocks}

      /* ===== 锁屏容器（ID 选择器覆盖宿主页 Tailwind bg-* 类） ===== */
      #lock-screen-container {
        background: var(--lock-bg-gradient);
        color: var(--lock-text);
      }
      .lock-title { color: var(--lock-text); }
      #lock-timestamp { color: var(--lock-text-muted); }
      #lock-error-message { color: var(--lock-error); }
      #lock-verify-status { color: var(--lock-text-muted); }

      .pin-input {
        width: 3rem;
        height: 3rem;
        border-radius: 0.5rem;
        border: 2px solid var(--lock-pin-border);
        background: transparent;
        color: var(--lock-text);
        text-align: center;
        font-size: 1.5rem;
        font-weight: bold;
        outline: none;
        transition: all 0.3s;
      }
      .pin-input-filled {
        border-color: var(--lock-accent);
        background-color: var(--lock-pin-filled-bg);
      }
      .pin-input-error {
        border-color: var(--lock-error) !important;
        animation: lock-shake 0.3s;
      }
      @keyframes lock-shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }
      .keypad-btn {
        width: 4rem;
        height: 4rem;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        font-weight: medium;
        background-color: var(--lock-keypad-bg);
        color: var(--lock-keypad-text);
        border: none;
        cursor: pointer;
        transition: all 0.3s;
      }
      .keypad-btn:hover {
        background-color: var(--lock-keypad-hover);
      }
      .text-primary {
        color: var(--lock-accent);
      }
      .lock-validity-option {
        margin-top: 2rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: var(--lock-text);
        cursor: pointer;
        user-select: none;
      }
      .lock-validity-option input[type="checkbox"] {
        width: 1rem;
        height: 1rem;
        accent-color: var(--lock-accent);
        cursor: pointer;
      }
      .lock-validity-hint {
        margin-top: 0.375rem;
        font-size: 0.75rem;
        color: var(--lock-text-muted);
      }
      .hidden {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  // 绑定事件处理程序
  bindEvents() {
    // 数字键盘事件
    document.querySelectorAll('.keypad-btn[data-number]').forEach(btn => {
      btn.addEventListener('click', () => this.handleNumberInput(btn.dataset.number));
    });

    // 删除按钮事件
    this.deleteBtn.addEventListener('click', () => this.handleDelete());

    // 键盘事件支持
    document.addEventListener('keydown', (e) => {
      // 只有锁屏界面显示时才响应键盘输入
      if (!this.lockScreen.classList.contains('hidden')) {
        // 数字键
        if (/^\d$/.test(e.key)) {
          e.preventDefault();
          this.handleNumberInput(e.key);
        }
        // 删除键
        else if (e.key === 'Backspace' || e.key === 'Delete') {
          e.preventDefault();
          this.handleDelete();
        }
        // 回车键
        else if (e.key === 'Enter' && this.currentPin.length === this.config.pinLength) {
          e.preventDefault();
          this.checkPin();
        }
      }
    });
  }

  // 处理数字输入
  handleNumberInput(number) {
    if (this.verifying) return;
    if (this.currentPin.length < this.config.pinLength) {
      this.currentPin.push(number);
      this.updatePinInputs();
    }

    if (this.currentPin.length === this.config.pinLength) {
      this.checkPin();
    }
  }

  // 处理删除
  handleDelete() {
    if (this.verifying) return;
    if (this.currentPin.length > 0) {
      this.currentPin.pop();
      this.updatePinInputs();
      this.errorMessage.classList.add('hidden');
    }
  }

  // 更新PIN输入框显示
  updatePinInputs() {
    const inputs = this.pinInputs.querySelectorAll('input');
    inputs.forEach((input, index) => {
      input.value = this.currentPin[index] || '';
      if (this.currentPin[index]) {
        input.classList.add('pin-input-filled');
      } else {
        input.classList.remove('pin-input-filled');
      }
    });
  }

  // 更新时间戳
  updateTimestamp() {
    const now = new Date();
    this.timestampEl.textContent = now.toLocaleString(this.strings.locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).replace(/\//g, '/').replace(',', '');
  }

  // 检查PIN码是否正确（verifyMode：local=前端固定逻辑 mmddHH；cloud=Supabase RPC）
  async checkPin() {
    if (this.verifying) return;
    const enteredPin = this.currentPin.join('');
    if (enteredPin.length !== this.config.pinLength) return;

    if (this.config.verifyMode === 'cloud') {
      const seq = ++this.verifySeq;
      this.verifying = true;
      this.errorMessage.classList.add('hidden');
      if (this.verifyStatusEl) {
        this.verifyStatusEl.textContent = this.strings.verifying;
        this.verifyStatusEl.classList.remove('hidden');
      }
      let res;
      try {
        res = await this.cloudVerify(enteredPin);
      } finally {
        if (seq === this.verifySeq) {
          this.verifying = false;
          this.hideVerifyStatus();
        }
      }
      // 迟到响应（期间 lock()/unlock()/新一轮验证已推进代次）⇒ 丢弃，不动锁屏态/输入/令牌
      if (seq !== this.verifySeq) return;
      if (res && res.ok) {
        this.unlock();
        return;
      }
      this.showError(this.verifyFailureMessage(res));
      this.rejectPin();
      return;
    }

    // local（默认）：当前日期的 mmddHH 作为正确 PIN 码
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const correctPin = month + day + hour;

    if (enteredPin === correctPin) {
      this.unlock();
    } else {
      this.showError(this.strings.error);
      this.rejectPin();
    }
  }

  // cloud 校验结果 → 提示文案
  verifyFailureMessage(res) {
    if (res && res.error === 'config') return this.strings.missingConfig;
    if (res && res.locked) return this.strings.lockedOut + (res.retryAfterS ? ` (${res.retryAfterS}s)` : '');
    if (res && res.error) return this.strings.offline;
    return this.strings.error;
  }

  // 调 Supabase RPC：POST <url>/rest/v1/rpc/<fn>，body { pin, app }；返回 { ok, locked, retryAfterS, error? }
  async cloudVerify(pin) {
    const c = this.config.supabase || {};
    if (!c.url || !c.key) return { ok: false, error: 'config' };
    const fn = c.fn || 'verify_passcode';
    const url = String(c.url).replace(/\/+$/, '') + '/rest/v1/rpc/' + fn;
    const timeoutMs = c.timeoutMs || 8000;
    const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    this._verifyController = controller;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'apikey': c.key, 'Authorization': 'Bearer ' + c.key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pin, app: c.app || 'default' }),
        signal: controller ? controller.signal : undefined
      });
      if (!resp.ok) return { ok: false, error: 'http' };
      const data = await resp.json();
      const ok = data === true || !!(data && data.ok === true);
      return {
        ok: ok,
        locked: !!(data && data.locked),
        retryAfterS: (data && data.retry_after_s) || 0
      };
    } catch (e) {
      return { ok: false, error: 'network' };
    } finally {
      if (timer) clearTimeout(timer);
      if (this._verifyController === controller) this._verifyController = null;
    }
  }

  // 显示错误提示
  showError(text) {
    this.errorMessage.textContent = text;
    this.errorMessage.classList.remove('hidden');
  }

  // 隐藏「验证中…」提示
  hideVerifyStatus() {
    if (this.verifyStatusEl) this.verifyStatusEl.classList.add('hidden');
  }

  // 错误 PIN 反馈：抖动 + 1s 后清空输入
  rejectPin() {
    const inputs = this.pinInputs.querySelectorAll('input');
    inputs.forEach(input => {
      input.classList.add('pin-input-error');
      setTimeout(() => input.classList.remove('pin-input-error'), 500);
    });
    setTimeout(() => {
      this.currentPin = [];
      this.updatePinInputs();
    }, 1000);
  }

  // 吊销解屏有效期令牌（主动锁屏时用；清掉后刷新页面需重新输 PIN）
  revokeValidity() {
    localStorage.removeItem(this.config.storageKey);
  }

  // 锁定屏幕；options.revokeValidity === true 时同时吊销有效期令牌。
  // 默认不吊销：会话超时锁定不吊销（重开页面在有效期内仍免 PIN）；主动锁屏建议传 true。
  lock(callback, options = {}) {
    this.lockScreen.classList.remove('hidden');
    this.currentPin = [];
    this.updatePinInputs();
    this.resetValidityOption();
    this.verifySeq++;
    if (this._verifyController) {
      try { this._verifyController.abort(); } catch (e) {}
    }
    this.verifying = false;
    this.hideVerifyStatus();
    this.errorMessage.classList.add('hidden');
    this.errorMessage.textContent = this.strings.error;
    if (options && options.revokeValidity === true) {
      this.revokeValidity();
    }
    this.isLocked = true;
    this.clearLockTimer();

    // 执行回调函数 - 优先使用方法参数，其次使用配置中的回调
    const lockCallback = callback || this.config.onLock;
    if (typeof lockCallback === 'function') {
      lockCallback();
    }
  }

  // 本次解屏应生效的有效期：勾选且启用选项时 = longUnlockValidity，否则 unlockValidity
  resolveValidityMs() {
    const vopt = this.config.validityOption || {};
    if (vopt.enabled !== false && this.validityCheckbox && this.validityCheckbox.checked) {
      return this.config.longUnlockValidity;
    }
    return this.config.unlockValidity;
  }

  // 重置勾选态（每次锁屏 / 解屏后回到默认不勾选，不持久化）
  resetValidityOption() {
    if (this.validityCheckbox) this.validityCheckbox.checked = false;
  }

  // 解锁屏幕：写到期时间戳 + 启动会话超时自动锁屏 + 回调
  unlock(callback) {
    this.lockScreen.classList.add('hidden');
    this.errorMessage.classList.add('hidden');
    this.errorMessage.textContent = this.strings.error;
    this.currentPin = [];
    this.updatePinInputs();
    this.verifySeq++;
    this.verifying = false;
    this.hideVerifyStatus();
    this.isLocked = false;

    // 记录解屏有效期到期时间戳（勾选 7 天则取 longUnlockValidity，否则 unlockValidity）
    const expiresAt = Date.now() + this.resolveValidityMs();
    localStorage.setItem(this.config.storageKey, expiresAt.toString());
    this.resetValidityOption();

    // 启动会话超时自动锁屏定时器
    this.startLockTimer();

    // 执行回调函数 - 优先使用方法参数，其次使用配置中的回调
    const unlockCallback = callback || this.config.onUnlock;
    if (typeof unlockCallback === 'function') {
      unlockCallback();
    }
  }

  // 被动恢复已解屏态（有效期未过；不重写到期时间，避免刷新即续期）
  restoreUnlocked() {
    this.lockScreen.classList.add('hidden');
    this.errorMessage.classList.add('hidden');
    this.currentPin = [];
    this.updatePinInputs();
    this.verifySeq++;
    this.verifying = false;
    this.hideVerifyStatus();
    this.isLocked = false;
    this.resetValidityOption();
    this.startLockTimer();
    const unlockCallback = this.config.onUnlock;
    if (typeof unlockCallback === 'function') {
      unlockCallback();
    }
  }

  // 检查锁定状态：localStorage 到期时间戳未过 ⇒ 恢复解屏；否则锁屏
  checkLockStatus() {
    const expiresAt = parseInt(localStorage.getItem(this.config.storageKey) || '0', 10);
    if (expiresAt && Date.now() < expiresAt) {
      this.restoreUnlocked();
    } else {
      this.lock();
    }
  }

  // 启动会话超时自动锁屏定时器（超时锁定不吊销有效期令牌）
  startLockTimer() {
    this.clearLockTimer();
    this.lockTimer = setTimeout(() => {
      this.lock(null, { revokeValidity: false });
    }, this.config.lockDuration);
  }

  // 清除锁定定时器
  clearLockTimer() {
    if (this.lockTimer) {
      clearTimeout(this.lockTimer);
      this.lockTimer = null;
    }
  }

  // 获取当前锁定状态
  getIsLocked() {
    return this.isLocked;
  }

  // 获取当前主题名
  getTheme() {
    return this.activeTheme;
  }
}

// 自动初始化锁屏功能
document.addEventListener('DOMContentLoaded', () => {
  // 检查是否已经初始化过
  if (!window.lockScreenInstance) {
    window.lockScreenInstance = new LockScreen();
  }
});
