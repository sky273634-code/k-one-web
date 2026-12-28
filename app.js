// K ONE 瞬驱 Web V3.1 · Linear × Raycast × Apple Mac Flagship Engine
// Zero-Millisecond Pre-Seeded Hero & 11-Category Hardware Shelf + 806-Model Cloud Catalog + Optional Liquid Glass Wallpapers

(function () {
  const SITE_CFG = window.KONE_SITE_CONFIG || {};
  const ON_PROD_DOMAIN = /(^|\.)k-one\.top$/i.test(location.hostname || '');
  const USE_CHINA_CDN = Boolean(SITE_CFG.chinaCdnEnabled || ON_PROD_DOMAIN);
  const USE_ANALYTICS = Boolean(SITE_CFG.analyticsEnabled || ON_PROD_DOMAIN);
  const ANALYTICS_URL = String(SITE_CFG.analyticsUrl || 'https://api.k-one.top/ping').trim();
  const WEB_ANON_CID_KEY = 'kone_web_anon_cid_v1';

  function getWebAnonCid() {
    let id = '';
    try { id = localStorage.getItem(WEB_ANON_CID_KEY) || ''; } catch (_) {}
    if (!id) {
      id = 'w_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
      try { localStorage.setItem(WEB_ANON_CID_KEY, id); } catch (_) {}
    }
    return id;
  }
  function sendWebTelemetry(ev, meta) {
    if (!USE_ANALYTICS || !ANALYTICS_URL) return;
    try {
      const payload = JSON.stringify({
        app: 'web',
        cid: getWebAnonCid(),
        ev: ev || 'visit',
        meta: meta && typeof meta === 'object' ? meta : undefined,
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(ANALYTICS_URL, new Blob([payload], { type: 'application/json' }));
      } else {
        fetch(ANALYTICS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(() => {});
      }
    } catch (_) {}
  }

  function isWirelessCharging(item) {
    if (!item) return false;
    const chargeable = item.kind === 'mouse' || item.kind === 'keyboard' || item.kind === 'headset' || item.kind === 'controller';
    if (!chargeable) return false;
    return item.charging === 'wireless';
  }
  const CHINA_CDN = String(SITE_CFG.chinaCdnUrl || 'https://cdn.k-one.top').replace(/\/+$/, '');
  const FALLBACK_CDNS = Array.isArray(SITE_CFG.fallbackCdns) && SITE_CFG.fallbackCdns.length
    ? SITE_CFG.fallbackCdns.map(u => String(u || '').replace(/\/+$/, '')).filter(Boolean)
    : [
        'https://cdn.jsdelivr.net/gh/sky273634-code/k-one-assets@main',
        'https://ghfast.top/https://raw.githubusercontent.com/sky273634-code/k-one-assets/main',
      ];
  const CDN_CHAIN = USE_CHINA_CDN ? [CHINA_CDN, ...FALLBACK_CDNS] : [...FALLBACK_CDNS];
  const CDN_PRIMARY = CDN_CHAIN[0];
  const CDN_FALLBACK = CDN_CHAIN[1] || CDN_CHAIN[0];

  const DEFAULT_KIND_ORDER = ['mouse', 'keyboard', 'headset', 'mousepad', 'monitor', 'soundcard', 'microphone', 'speaker', 'controller', 'chair', 'monitor_arm'];
  const KIND_ORDER_KEY = 'kone_web_kind_order_v3';

  function loadWebKindOrder() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KIND_ORDER_KEY) || 'null');
      if (Array.isArray(parsed) && parsed.length === DEFAULT_KIND_ORDER.length && DEFAULT_KIND_ORDER.every(k => parsed.includes(k))) {
        return [...parsed];
      }
    } catch (_) {}
    return [...DEFAULT_KIND_ORDER];
  }

  const KIND_ORDER = loadWebKindOrder();
  const isKindOrderCustom = () => KIND_ORDER.some((k, i) => k !== DEFAULT_KIND_ORDER[i]);
  function reorderWebKinds(fromId, toId, after) {
    const f = KIND_ORDER.indexOf(fromId);
    const t = KIND_ORDER.indexOf(toId);
    if (f < 0 || t < 0 || f === t) return false;
    const [m] = KIND_ORDER.splice(f, 1);
    let idx = KIND_ORDER.indexOf(toId);
    if (after) idx += 1;
    KIND_ORDER.splice(idx, 0, m);
    try { localStorage.setItem(KIND_ORDER_KEY, JSON.stringify(KIND_ORDER)); } catch (_) {}
    return true;
  }
  function resetWebKinds() {
    KIND_ORDER.splice(0, KIND_ORDER.length, ...DEFAULT_KIND_ORDER);
    try { localStorage.removeItem(KIND_ORDER_KEY); } catch (_) {}
  }

  const KIND_LABELS = {
    mouse: '鼠标', keyboard: '键盘', headset: '耳机', mousepad: '鼠标垫',
    monitor: '显示器', soundcard: '声卡', microphone: '麦克风', speaker: '音箱',
    controller: '手柄', chair: '电竞椅', monitor_arm: '机械臂支架',
  };

  // Pre-seeded 0ms Local Studio Showcase Items (NEVER shows a blank white frame!)
  const FEATURED_WORKBENCH_ITEMS = [
    {
      brandId: 'logitech', brand: '罗技 G', model: 'PRO X SUPERLIGHT 2', kind: 'mouse',
      img: './featured/mouse.png', driver: 'G HUB', driverType: 'client',
      url: 'https://www.logitechg.com.cn/zh-cn/innovation/g-hub.html',
      status: '已绑定本地客户端', detail: 'lghub.exe · 一键直启', conn: '2.4G LIGHTSPEED 就绪',
    },
    {
      brandId: 'wooting', brand: 'Wooting', model: '60HE+', kind: 'keyboard',
      img: './featured/keyboard.png', driver: 'Wootility Web', driverType: 'web',
      url: 'https://wootility.io/',
      status: '官方网页驱动就绪', detail: 'WebHID 免装直达 · RT 可调', conn: 'USB-C 有线直连',
    },
    {
      brandId: 'logitech', brand: '罗技 G', model: 'PRO X 2 LIGHTSPEED', kind: 'headset',
      img: './featured/headset.png', driver: 'G HUB', driverType: 'client',
      url: 'https://www.logitechg.com.cn/zh-cn/innovation/g-hub.html',
      status: '已绑定本地客户端', detail: '50mm 石墨烯单元 · EQ 直调', conn: '无线接收器在线',
    },
    {
      brandId: 'creative', brand: '创新 Creative', model: 'Sound Blaster G6', kind: 'soundcard',
      img: './featured/soundcard.png', driver: 'Creative App', driverType: 'client',
      url: 'https://cn.creative.com/support/downloads',
      status: '官方驱动已匹配', detail: '32bit/384kHz · FPS 听声辨位耳放', conn: 'USB 桌面声卡',
    },
    {
      brandId: 'shure', brand: '舒尔 Shure', model: 'SM7B', kind: 'microphone',
      img: './featured/microphone.png', driver: 'MOTIV Mix', driverType: 'client',
      url: 'https://www.shure.com.cn/zh-CN/products/software/motiv_mix',
      status: '官方驱动已匹配', detail: '心形动圈广播级人声', conn: 'XLR 平衡接入',
    },
    {
      brandId: 'zowie', brand: '卓威 ZOWIE', model: 'XL2566X+', kind: 'monitor',
      img: './featured/monitor.png', driver: 'XL Setting to Share', driverType: 'client',
      url: 'https://zowie.benq.com.cn/zh-cn/support/download.html',
      status: '官方参数软件直达', detail: '400Hz Fast TN · DyAc 2', conn: 'DisplayPort 已识别',
    },
  ];

  const SHELF_DEFAULTS = {
    mouse: { img: './featured/mouse.png', cnt: 259 },
    keyboard: { img: './featured/keyboard.png', cnt: 153 },
    headset: { img: './featured/headset.png', cnt: 60 },
    mousepad: { img: './featured/mousepad.png', cnt: 82 },
    monitor: { img: './featured/monitor.png', cnt: 78 },
    soundcard: { img: './featured/soundcard.png', cnt: 35 },
    microphone: { img: './featured/microphone.png', cnt: 35 },
    speaker: { img: './featured/speaker.png', cnt: 25 },
    controller: { img: './featured/controller.png', cnt: 35 },
    chair: { img: './featured/chair.png', cnt: 24 },
    monitor_arm: { img: './featured/monitor_arm.png', cnt: 20 },
  };

  function svgAvatarUri(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
  }
  const WEB_GEEK_BADGES = [
    { id: 'bolt', name: '瞬驱黑金闪电', src: svgAvatarUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#141926"/><stop offset="100%" stop-color="#07090F"/></linearGradient><linearGradient id="b1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60A5FA"/><stop offset="100%" stop-color="#3B82F6"/></linearGradient></defs><rect width="128" height="128" rx="64" fill="url(#g1)"/><circle cx="64" cy="64" r="56" fill="none" stroke="#5E9EFF" stroke-opacity=".28" stroke-width="2"/><path d="M74 24 38 70h24l-8 34 36-46H66l8-34z" fill="url(#b1)"/></svg>`) },
    { id: 'crosshair', name: 'FPS 战术准星', src: svgAvatarUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><radialGradient id="g2" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#0F2622"/><stop offset="100%" stop-color="#070B0E"/></radialGradient></defs><rect width="128" height="128" rx="64" fill="url(#g2)"/><circle cx="64" cy="64" r="34" fill="none" stroke="#34D399" stroke-width="3.5" stroke-opacity=".85"/><circle cx="64" cy="64" r="5" fill="#6EE7B7"/><path d="M64 18v22M64 88v22M18 64h22M88 64h22" stroke="#34D399" stroke-width="4" stroke-linecap="round"/></svg>`) },
    { id: 'keycap', name: '磁轴键帽 HE', src: svgAvatarUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E1B4B"/><stop offset="100%" stop-color="#090A14"/></linearGradient></defs><rect width="128" height="128" rx="64" fill="url(#g3)"/><rect x="28" y="30" width="72" height="68" rx="16" fill="#1E293B" stroke="#818CF8" stroke-width="3"/><rect x="36" y="36" width="56" height="48" rx="10" fill="#0F172A" stroke="#A5B4FC" stroke-opacity=".45" stroke-width="1.5"/><text x="64" y="68" text-anchor="middle" fill="#E0E7FF" font-family="Segoe UI,sans-serif" font-weight="800" font-size="24" letter-spacing="1">HE</text></svg>`) },
    { id: 'wave', name: 'Hi-Fi 声浪', src: svgAvatarUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2E1065"/><stop offset="100%" stop-color="#0A0716"/></linearGradient></defs><rect width="128" height="128" rx="64" fill="url(#g4)"/><g fill="#C084FC"><rect x="30" y="54" width="8" height="20" rx="4"/><rect x="45" y="38" width="8" height="52" rx="4"/><rect x="60" y="26" width="8" height="76" rx="4" fill="#F0ABFC"/><rect x="75" y="42" width="8" height="44" rx="4"/><rect x="90" y="52" width="8" height="24" rx="4"/></g></svg>`) },
    { id: 'cat', name: '赛博机甲猫', src: svgAvatarUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3B0764"/><stop offset="100%" stop-color="#0C0A18"/></linearGradient></defs><rect width="128" height="128" rx="64" fill="url(#g5)"/><path d="M32 42 46 54h36l14-12v44c0 14-14 22-32 22s-32-8-32-22V42z" fill="#181826" stroke="#F472B6" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="64" width="14" height="6" rx="3" fill="#38BDF8"/><rect x="70" y="64" width="14" height="6" rx="3" fill="#38BDF8"/><path d="M58 82h12" stroke="#F472B6" stroke-width="3" stroke-linecap="round"/></svg>`) },
    { id: 'hex', name: '超轻碳纤蜂窝', src: svgAvatarUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="64" fill="#111317"/><g fill="none" stroke="#E2E8F0" stroke-width="2.5" stroke-opacity=".8"><polygon points="64,26 86,39 86,64 64,77 42,64 42,39"/><polygon points="42,64 64,77 64,102 42,115 20,102 20,77" stroke-opacity=".35"/><polygon points="86,64 108,77 108,102 86,115 64,102 64,77" stroke-opacity=".35"/></g><circle cx="64" cy="52" r="7" fill="#F8FAFC"/></svg>`) },
    { id: 'silver', name: '白昼钛银', src: svgAvatarUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g7" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#D4D8E1"/></linearGradient></defs><rect width="128" height="128" rx="64" fill="url(#g7)"/><circle cx="64" cy="64" r="52" fill="none" stroke="#18181B" stroke-opacity=".12" stroke-width="2"/><path d="M46 36h11v24l22-24h14L69 62l26 30H80L57 65v27H46V36z" fill="#0F172A"/></svg>`) },
    { id: 'apex', name: '极速烈焰', src: svgAvatarUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g8" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#291216"/><stop offset="100%" stop-color="#0B090C"/></linearGradient><linearGradient id="b8" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FB7185"/><stop offset="100%" stop-color="#F97316"/></linearGradient></defs><rect width="128" height="128" rx="64" fill="url(#g8)"/><path d="M64 26 98 88H80L64 58 48 88H30L64 26z" fill="url(#b8)"/><rect x="52" y="88" width="24" height="8" rx="4" fill="#FDBA74"/></svg>`) },
  ];

  const QUICK_BRANDS = [
    { name: 'ATK / VXE', driver: 'ATK HUB · 网页驱动', url: 'https://hub.atkgear.com/' },
    { name: '罗技 G', driver: 'G HUB · 官方客户端', url: 'https://www.logitechg.com.cn/zh-cn/innovation/g-hub.html' },
    { name: '雷蛇 Razer', driver: 'Synapse 雷云 4', url: 'https://www.razer.cn/synapse-4' },
    { name: 'Wooting', driver: 'Wootility · 网页驱动', url: 'https://wootility.io/' },
    { name: '狼蛛 AULA', driver: 'A HUB · 网页驱动', url: 'https://hub.aulacn.com/' },
    { name: '迈从 MCHOSE', driver: 'M HUB · 网页驱动', url: 'https://www.mchose.com.cn/pages/hub' },
    { name: '达尔优 DAREU', driver: 'DAREU 网页驱动', url: 'https://driver.dareu.com/' },
  ];

  const BRAND_DRIVERS = {
    logitech: { driver: 'G HUB', web: '', support: 'https://www.logitechg.com.cn/zh-cn/innovation/g-hub.html' },
    razer: { driver: 'Synapse 雷云 4', web: '', support: 'https://www.razer.cn/synapse-4' },
    atk: { driver: 'ATK HUB', web: 'https://hub.atkgear.com/', support: 'https://desktop.atkgear.com/' },
    vxe: { driver: 'ATK HUB', web: 'https://hub.atkgear.com/', support: 'https://desktop.atkgear.com/' },
    vgn: { driver: 'V HUB', web: 'https://hub.vgnlab.com/', support: 'https://www.vgnlab.com/pages/vgn-hub' },
    mchose: { driver: 'M HUB', web: 'https://www.mchose.com.cn/pages/hub', support: 'https://www.mchose.com.cn/' },
    aula: { driver: 'A HUB', web: 'https://hub.aulacn.com/', support: 'https://www.aulacn.com/index/index/webdriver' },
    dareu: { driver: 'DAREU 驱动', web: 'https://driver.dareu.com/', support: 'https://www.dareu.com/download/' },
    zowie: { driver: 'XL Setting to Share', web: '', support: 'https://zowie.benq.com.cn/zh-cn/support/download.html' },
    rog: { driver: 'Armoury Crate', web: 'https://gearlink.asus.com/', support: 'https://rog.asus.com.cn/support/' },
    wooting: { driver: 'Wootility', web: 'https://wootility.io/', support: 'https://wooting.io/wootility' },
    iqunix: { driver: 'IQUNIX Web', web: 'https://ez.iqunix.com/', support: 'https://iqunix.com/pages/downloads' },
    melgeek: { driver: 'Hive Web', web: 'https://hive.melgeek.com/', support: 'https://www.melgeek.com/pages/download' },
    drunkdeer: { driver: 'Antler Web', web: 'https://drunkdeer-antler.com/', support: 'https://drunkdeer.com/pages/download' },
    keychron: { driver: 'Launcher', web: 'https://launcher.keychron.com/', support: 'https://www.keychron.com/blogs/news/keychron-software' },
    nuphy: { driver: 'NuPhyIO', web: 'https://nuphy.io/', support: 'https://nuphy.com/pages/qmk-via' },
    wlmouse: { driver: 'WLMOUSE Hub', web: 'https://hub.wlmouse.com/', support: 'https://www.wlmouse.com/pages/download' },
    lamzu: { driver: 'Aurora Web', web: 'https://www.lamzu.net/', support: 'https://lamzu.com/pages/download' },
    pulsar: { driver: 'Bibimbap Web', web: 'https://bbb.pulsar.gg/', support: 'https://www.pulsar.gg/pages/downloads' },
    vaxee: { driver: 'VAXEE Web', web: 'https://www.vaxee.co/zh-hans/feature.php?c=web_driver', support: 'https://www.vaxee.co/zh-hans/' },
    egg: { driver: 'EGG Configurator', web: '', support: 'https://www.endgamegear.com/downloads' },
    endgame: { driver: 'EGG Configurator', web: '', support: 'https://www.endgamegear.com/downloads' },
    ninjutso: { driver: 'NinjaForce Web', web: 'https://ninjaforce.co/', support: 'https://ninjutso.com/pages/download' },
    scyrox: { driver: 'S-Center Web', web: 'https://www.scyrox.net/', support: 'https://scyrox.com/pages/download' },
    gwolves: { driver: 'G-Wolves Web', web: 'https://mouse.xyz/', support: 'https://shop.g-wolves.com/pages/download' },
    finalmouse: { driver: 'XPANEL Web', web: 'https://xpanel.finalmouse.com/', support: 'https://finalmouse.com/' },
    steelseries: { driver: 'SteelSeries GG', web: '', support: 'https://steelseries.com/gg' },
    corsair: { driver: 'iCUE', web: '', support: 'https://www.corsair.com/cn/zh/s/downloads' },
    hyperx: { driver: 'NGENUITY', web: '', support: 'https://hyperx.com/pages/ngenuity' },
    rapoo: { driver: 'RapooGameDev', web: '', support: 'https://www.rapoo.cn/downloadcenter' },
    ajazz: { driver: '黑爵驱动', web: 'https://qmk.top/', support: 'https://www.a-jazz.com/h-col-118.html' },
    eweadn: { driver: 'E HUB', web: 'https://www.eweadn.cn/driver', support: 'https://www.eweadn.cn/driver' },
    ikf: { driver: 'iKF HUB', web: '', support: 'https://ikf.ikeepfun.cn/h-col-126.html' },
    maono: { driver: 'Maono Link', web: '', support: 'https://www.maono.com/pages/maono-software-download-center' },
    flydigi: { driver: '飞智空间站', web: '', support: 'https://www.flydigi.com/download' },
    betop: { driver: '北通游戏厅', web: '', support: 'https://www.betop-cn.com/download' },
    gamesir: { driver: 'GameSir Connect', web: '', support: 'https://www.gamesir.cn/pages/software' },
    '8bitdo': { driver: '精英软件 V2', web: '', support: 'https://app.8bitdo.com/' },
    bigbigwon: { driver: '墨将 PC 助手', web: '', support: 'https://www.bigbigwon.cn/support/controller/' },
    creative: { driver: 'Creative App', web: '', support: 'https://cn.creative.com/support/downloads' },
    focusrite: { driver: 'Focusrite Control 2', web: '', support: 'https://downloads.focusrite.com/focusrite' },
    yamaha: { driver: 'AG Controller', web: '', support: 'https://www.yamaha.com.cn/support/' },
    audient: { driver: 'Audient App', web: '', support: 'https://audient.com/support/' },
    rode: { driver: 'RØDE Central', web: '', support: 'https://rode.com/zh-hans/software/rode-central' },
    shure: { driver: 'MOTIV Mix', web: '', support: 'https://www.shure.com.cn/zh-CN/products/software/motiv_mix' },
    elgato: { driver: 'Wave Link', web: '', support: 'https://www.elgato.com/cn/zh/s/downloads' },
    fiio: { driver: 'FiiO Control', web: 'https://fiiocontrol.fiio.com/', support: 'https://www.fiio.com/supports' },
    monsgeek: { driver: 'MonsGeek Web', web: 'https://web.monsgeek.com/', support: 'https://www.monsgeek.com/download/' },
    akko: { driver: 'Akko Cloud', web: 'https://web.akkogear.com/', support: 'https://www.akkogear.com/download/' },
    hm_xu: { driver: 'HM Web', web: 'https://hub.hmxu.com/', support: 'https://hub.hmxu.com/' },
    irok: { driver: 'IROK Web', web: 'https://hub.irok.cn/', support: 'https://www.irok.cn/' },
    everglide: { driver: '江湾 Web', web: 'https://hub.everglide.cn/', support: 'https://hub.everglide.cn/' },
    wobkey: { driver: 'VIA 改键', web: 'https://usevia.app/', support: 'https://www.wobkey.com/pages/downloads' },
  };

  const GAMES = [
    { id: 'valorant', name: '无畏契约 Valorant', short: '无畏契约', yaw: 0.07, dec: 3 },
    { id: 'cs2', name: 'CS2 (反恐精英 2)', short: 'CS2', yaw: 0.022, dec: 3 },
    { id: 'apex', name: 'Apex 英雄', short: 'Apex 英雄', yaw: 0.022, dec: 2 },
    { id: 'deltaforce', name: '三角洲行动', short: '三角洲行动', yaw: 0.0197, dec: 2 },
    { id: 'ow2', name: '守望先锋 2', short: '守望先锋 2', yaw: 0.0066, dec: 2 },
    { id: 'r6', name: '彩虹六号 R6', short: '彩虹六号', yaw: 0.005729578, dec: 1 },
    { id: 'cod', name: '使命召唤 COD', short: 'COD 战区', yaw: 0.0066, dec: 2 },
    { id: 'pubg', name: 'PUBG 绝地求生', short: 'PUBG', isPubg: true, dec: 1 },
  ];

  // Curated Appearance Presets (Linear Obsidian Studio Default + Apple Pure Light + Liquid Glass Wallpapers!)
  const WEB_STYLES = [
    { id: 'obsidian', name: '曜黑高定', img: '', theme: 'dark', dot: 'linear-gradient(135deg,#08090B,#1D2230)' },
    { id: 'apple-light', name: '苹果纯白', img: '', theme: 'light', dot: 'linear-gradient(135deg,#FFFFFF,#E5E7EB)' },
    { id: 'cobalt', name: '液态钴蓝', img: './wallpapers/cobalt.jpg', theme: 'light', dot: 'linear-gradient(135deg,#2563EB,#93C5FD)' },
    { id: 'aurora', name: '极光曜黑', img: './wallpapers/aurora.jpg', theme: 'dark', dot: 'linear-gradient(135deg,#0B1120,#4F8CFF)' },
    { id: 'silk', name: '银翼丝绸', img: './wallpapers/silk.jpg', theme: 'light', dot: 'linear-gradient(135deg,#E2E8F0,#A78BFA)' },
    { id: 'anime-cyber', name: '二次元暮光', img: './wallpapers/anime-cyber.jpg', theme: 'dark', dot: 'linear-gradient(135deg,#3B2F7A,#F472B6)' },
    { id: 'esports-lime', name: '机甲电竞', img: './wallpapers/esports-lime.jpg', theme: 'dark', dot: 'linear-gradient(135deg,#0B1116,#38BDF8)' },
    { id: 'sunset', name: '日落氛围', img: './wallpapers/sunset.jpg', theme: 'dark', dot: 'linear-gradient(135deg,#9333EA,#FB923C)' },
  ];

  const VALID_VIEWS = ['home', 'library', 'converter', 'studio', 'about', 'download'];

  const appState = {
    route: 'home',
    catalog: [],
    activeCdn: CDN_PRIMARY,
    wbIdx: 0,
    kind: 'mouse',
    query: '',
    driverFilter: 'all',
    sort: 'users',
    pageSize: 32,
    pickedSlugs: [],
    playerHandle: '@K ONE 外设玩家',
    playerAvatar: '',
    playerQq: '',
    cardTitle: 'MY DESK SETUP',
    cardSubtitle: '2026 主力外设清单',
    cardTagline: 'FPS 竞技桌搭',
    cardLayout: 'bento',
    cardTheme: 'obsidian',
    cardAccent: '#5E9EFF',
    cardShowDate: true,
    cardPolling: '4000 Hz',
    gameId: 'valorant',
    dpi: 800,
    sens: 0.35,
    targetDpi: 800,
    showSensOnCard: true,
  };

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function showToast(msg) {
    const el = document.getElementById('webToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function computeSlug(brandId, model) {
    const raw = `${String(brandId || '').trim().toLowerCase()}_${String(model || '').trim().toLowerCase()}`;
    let slug = '';
    for (const ch of raw) {
      if (/[a-z0-9]/.test(ch)) slug += ch;
      else if (/[\p{L}\p{N}]/u.test(ch)) slug += ch.codePointAt(0).toString(16);
      else slug += '_';
    }
    return slug.slice(0, 72);
  }
  function imgUrlsForItem(item) {
    const slug = computeSlug(item.brandId, item.model);
    const localPlaceholder = item.kind === 'mousepad'
      ? './featured/mousepad-pending.png'
      : `./featured/${item.kind || 'mouse'}.png`;
    if (Array.isArray(appState.imageSlugs) && appState.imageSlugs.length > 0 && !appState.imageSlugs.includes(slug)) {
      return { primary: localPlaceholder, fallback: localPlaceholder, slug };
    }
    return {
      primary: `${appState.activeCdn}/images/${slug}.png`,
      fallback: localPlaceholder,
      slug,
    };
  }
  function getDriverMeta(item) {
    if (item.kind === 'mousepad' || item.kind === 'chair' || item.kind === 'monitor_arm') return { type: 'passive', label: '物理免驱', url: '', name: '物理免驱' };
    const b = BRAND_DRIVERS[item.brandId];
    if (b && b.web && item.kind !== 'headset' && item.kind !== 'monitor') {
      return { type: 'web', label: '⚡ 网页驱动 ↗', url: b.web, name: b.driver };
    }
    if (b && b.support) {
      return { type: item.kind === 'monitor' ? 'passive' : 'client', label: `↓ ${b.driver} ↗`, url: b.support, name: b.driver };
    }
    if (item.kind === 'monitor') return { type: 'passive', label: 'OSD 免驱', url: '', name: 'OSD 免驱' };
    return {
      type: 'client', label: '官驱检索 ↗',
      url: `https://cn.bing.com/search?q=${encodeURIComponent(`${item.brand} ${item.model} 官方驱动 下载`)}`,
      name: '官方驱动检索',
    };
  }
  function computeCm360(g, dpi, sens) {
    const d = Math.max(100, Number(dpi) || 800);
    const s = Math.max(0.0001, Number(sens) || 0.35);
    if (g.isPubg) return (360 / (d * 0.002 * Math.pow(10, (s - 50) / 50))) * 2.54;
    return (360 / (d * s * g.yaw)) * 2.54;
  }
  function sensFromCm360(g, dpi, cm) {
    const d = Math.max(100, Number(dpi) || 800);
    const deg = (360 * 2.54) / (Math.max(2, cm) * d);
    if (g.isPubg) return Math.max(1, Math.min(100, 50 + 50 * Math.log10(deg / 0.002)));
    return deg / g.yaw;
  }

  // ==================== APPEARANCE & LIQUID GLASS ENGINE ====================
  function getStyleCfg() {
    const mode = localStorage.getItem('kone_web_style_v3') || 'obsidian';
    const frost = Number(localStorage.getItem('kone_web_frost_v3'));
    const blur = Number(localStorage.getItem('kone_web_blur_v3'));
    return {
      mode,
      frost: Number.isFinite(frost) && frost >= 28 && frost <= 88 ? frost : 62,
      blur: Number.isFinite(blur) && blur >= 0 && blur <= 24 ? blur : 6,
      custom: localStorage.getItem('kone_web_custom_wp') || '',
    };
  }

  function applyAppearance() {
    const cfg = getStyleCfg();
    let mode = cfg.mode;
    if (mode === 'custom' && !cfg.custom) mode = 'obsidian';
    const preset = WEB_STYLES.find(x => x.id === mode);
    const theme = preset ? preset.theme : 'dark';
    const hasWp = mode === 'custom' ? Boolean(cfg.custom) : Boolean(preset && preset.img);

    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-backdrop', mode);
    document.documentElement.setAttribute('data-has-wp', hasWp ? 'true' : 'false');
    document.documentElement.style.setProperty('--glass-frost', (cfg.frost / 100).toFixed(2));
    document.documentElement.style.setProperty('--wp-blur', `${cfg.blur}px`);

    const layer = document.getElementById('webBgLayer');
    if (layer) {
      if (mode === 'custom' && cfg.custom) layer.style.backgroundImage = `url("${cfg.custom}")`;
      else layer.style.backgroundImage = (preset && preset.img) ? `url("${preset.img}")` : 'none';
    }
    const lbl = document.getElementById('wpCurrentLabel');
    if (lbl) lbl.textContent = mode === 'custom' ? '自定义壁纸' : (preset?.name || '曜黑高定');
    const clearBtn = document.getElementById('wpClearCustomBtn');
    if (clearBtn) clearBtn.style.display = cfg.custom ? 'inline-flex' : 'none';
    const fs = document.getElementById('wpFrostSlider');
    const fv = document.getElementById('wpFrostVal');
    if (fs && fv) { fs.value = String(cfg.frost); fv.textContent = `${cfg.frost}%`; }
    const bs = document.getElementById('wpBlurSlider');
    const bv = document.getElementById('wpBlurVal');
    if (bs && bv) { bs.value = String(cfg.blur); bv.textContent = `${cfg.blur}px`; }
    if (appState.route === 'studio') renderWebPoster();
  }

  function renderStylePopover() {
    const grid = document.getElementById('wpThumbGrid');
    if (!grid) return;
    const cfg = getStyleCfg();
    const list = cfg.custom
      ? [{ id: 'custom', name: '我的壁纸', img: cfg.custom, dot: '' }, ...WEB_STYLES]
      : WEB_STYLES;
    grid.innerHTML = list.map(p => `
      <button type="button" class="wp-thumb ${cfg.mode === p.id ? 'active' : ''}" data-wp-id="${esc(p.id)}" style="background-image:${p.img ? `url('${p.img}')` : p.dot}">
        <span class="wp-thumb-label">${esc(p.name)}</span>
        <span class="wp-thumb-check">✓</span>
      </button>
    `).join('');
    grid.querySelectorAll('[data-wp-id]').forEach(btn => {
      btn.onclick = () => {
        localStorage.setItem('kone_web_style_v3', btn.dataset.wpId);
        applyAppearance();
        renderStylePopover();
        const p = WEB_STYLES.find(x => x.id === btn.dataset.wpId);
        showToast(`已切换外观：${p ? p.name : '我的壁纸'}`);
      };
    });
  }

  // ==================== ROUTER ====================
  function navigateTo(view, pushHash = true) {
    const next = VALID_VIEWS.includes(view) ? view : 'home';
    appState.route = next;
    document.querySelectorAll('.view-pane').forEach(p => p.classList.toggle('active', p.dataset.view === next));
    document.querySelectorAll('.nav-item').forEach(a => {
      const active = a.dataset.route === next;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    updateLoadoutBadge();
    if (pushHash && location.hash !== `#${next}`) history.pushState(null, '', `#${next}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (next === 'studio') renderWebPoster();
  }

  // ==================== VIEW 1: 0ms INTERACTIVE WORKBENCH + APPLE SHELF ====================
  function renderHeroWorkbench() {
    const rail = document.getElementById('heroWbRail');
    const main = document.getElementById('heroWbMain');
    if (!rail || !main) return;

    const cur = FEATURED_WORKBENCH_ITEMS[appState.wbIdx] || FEATURED_WORKBENCH_ITEMS[0];

    rail.innerHTML = `
      <div class="wb-rail-label">已连接外设 · 点击切换</div>
      ${FEATURED_WORKBENCH_ITEMS.map((it, idx) => `
        <button type="button" class="wb-rail-item ${idx === appState.wbIdx ? 'active' : ''}" data-wb-idx="${idx}">
          <div class="wb-rail-thumb"><img src="${esc(it.img)}" alt="${esc(it.model)}" /></div>
          <div style="min-width:0">
            <div class="wb-rail-name">${esc(it.model)}</div>
            <div class="wb-rail-sub">${esc(it.brand)} · ${esc(KIND_LABELS[it.kind])}</div>
          </div>
        </button>
      `).join('')}
    `;

    rail.querySelectorAll('[data-wb-idx]').forEach(btn => {
      btn.onclick = () => {
        appState.wbIdx = Number(btn.dataset.wbIdx);
        renderHeroWorkbench();
      };
    });

    main.innerHTML = `
      <div>
        <div class="wb-meta-row">
          <span class="wb-pill online"><span class="live-led"></span>在线</span>
          <span class="wb-pill">${esc(KIND_LABELS[cur.kind])}</span>
        </div>
        <div class="wb-brand-kicker">${esc(cur.brand)} / ${esc(cur.driver)}</div>
        <h2 class="wb-model-title">${esc(cur.model)}</h2>

        <div class="wb-telemetry">
          <div>
            <div class="wb-tel-k">驱动入口</div>
            <div class="wb-tel-v">${esc(cur.status)}</div>
            <div class="wb-tel-k" style="margin-top:3px">${esc(cur.detail)}</div>
          </div>
          <div>
            <div class="wb-tel-k">连接状态</div>
            <div class="wb-tel-v">${esc(cur.conn)}</div>
            <div class="wb-tel-k" style="margin-top:3px">复合接口已自动归并</div>
          </div>
        </div>

        <div class="wb-actions">
          <a href="${esc(cur.url)}" target="_blank" rel="noopener" class="pill-btn pill-primary pill-md">
            ${cur.driverType === 'web' ? `打开 ${esc(cur.driver)} ↗` : `前往 ${esc(cur.driver)} ↗`}
          </a>
          <button type="button" class="pill-btn pill-outline pill-md" id="wbJumpLibBtn">查看同品类外设</button>
        </div>
      </div>

      <div class="wb-stage-visual">
        <div class="wb-stage-halo" aria-hidden="true"></div>
        <img src="${esc(cur.img)}" alt="${esc(cur.model)}" />
      </div>
    `;

    const jBtn = document.getElementById('wbJumpLibBtn');
    if (jBtn) {
      jBtn.onclick = () => {
        appState.kind = cur.kind;
        appState.query = '';
        renderKindRail();
        renderGearGrid();
        navigateTo('library');
      };
    }
  }

  function renderAppleShelf() {
    const shelf = document.getElementById('appleHardwareShelf');
    if (!shelf) return;
    const counts = {};
    KIND_ORDER.forEach(k => { counts[k] = SHELF_DEFAULTS[k]?.cnt || 0; });
    if (appState.catalog.length > 0) {
      KIND_ORDER.forEach(k => { counts[k] = 0; });
      appState.catalog.forEach(i => { if (counts[i.kind] !== undefined) counts[i.kind]++; });
    }

    shelf.innerHTML = DEFAULT_KIND_ORDER.map(k => `
      <button type="button" class="shelf-item" data-shelf-kind="${k}">
        <div class="shelf-img"><img src="${esc(SHELF_DEFAULTS[k].img)}" alt="${esc(KIND_LABELS[k])}" /></div>
        <span class="shelf-name">${esc(KIND_LABELS[k])}</span>
        <span class="shelf-cnt">${counts[k]} 款</span>
      </button>
    `).join('');

    shelf.querySelectorAll('[data-shelf-kind]').forEach(btn => {
      btn.onclick = () => {
        appState.kind = btn.dataset.shelfKind;
        appState.query = '';
        const inp = document.getElementById('libSearchInput');
        if (inp) inp.value = '';
        renderKindRail();
        renderGearGrid();
        navigateTo('library');
      };
    });
  }

  function renderBrandStrip() {
    const strip = document.getElementById('homeBrandStrip');
    if (!strip) return;
    strip.innerHTML = QUICK_BRANDS.map(b => `
      <a href="${esc(b.url)}" target="_blank" rel="noopener" class="brand-inline-cell">
        <span class="bi-name">${esc(b.name)}</span>
        <span class="bi-drv">${esc(b.driver)} ↗</span>
      </a>
    `).join('');
  }

  // ==================== CLOUD CATALOG LOADER (CHINA CDN PRIORITY + FAST FAILOVER) ====================
  async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const r = await fetch(url, { cache: 'no-cache', signal: ctrl ? ctrl.signal : undefined });
      if (!r.ok) return null;
      return await r.json();
    } catch (_) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function loadCloudCatalog() {
    const localBase = '../K-ONE-Assets';
    const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const bases = isLocal ? [localBase, ...CDN_CHAIN] : [...CDN_CHAIN, localBase];
    for (const base of bases) {
      const data = await fetchJsonWithTimeout(`${base}/catalog.json`, base.includes('k-one.top') ? 3500 : 5000);
      if (data && Array.isArray(data.items) && data.items.length > 0) {
        appState.catalog = data.items;
        appState.imageSlugs = Array.isArray(data.imageSlugs) ? data.imageSlugs : [];
        appState.activeCdn = base;
        return true;
      }
    }
    return false;
  }

  function applySiteConfigToDom() {
    const dlBtn = document.getElementById('dlPrimaryBtn');
    const dlLabel = document.getElementById('dlPrimaryLabel');
    const dlSub = document.getElementById('dlSpecSub');
    if (dlBtn) {
      const href = USE_CHINA_CDN
        ? (SITE_CFG.chinaDownloadUrl || 'https://cdn.k-one.top/downloads/K-ONE-Setup.exe')
        : (SITE_CFG.fallbackDownloadUrl || 'https://github.com/sky273634-code/k-one-desktop');
      dlBtn.href = href;
      if (USE_CHINA_CDN) {
        dlBtn.removeAttribute('target');
        dlBtn.setAttribute('download', 'K-ONE-Setup.exe');
      }
    }
    if (dlLabel && USE_CHINA_CDN) {
      dlLabel.textContent = `极速下载 Windows 版 (${SITE_CFG.desktopVersion || 'v1.0.0'})`;
    }
    if (dlSub && SITE_CFG.desktopSizeLabel) {
      dlSub.textContent = `仅 ${SITE_CFG.desktopSizeLabel} 原生 Rust + WebView2 轻量客户端 · 纯净克制 · 断网秒开 ${appState.catalog.length || 806} 款图库。`;
    }

    const legalLinks = document.getElementById('footerLegalLinks');
    if (legalLinks) {
      const parts = [];
      const icp = String(SITE_CFG.icpNumber || '').trim();
      const psb = String(SITE_CFG.psbNumber || '').trim();
      const psbCode = String(SITE_CFG.psbCode || '').trim();
      if (icp) {
        parts.push(`<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">${esc(icp)}</a>`);
      }
      if (psb) {
        const psbHref = psbCode
          ? `https://beian.mps.gov.cn/#/query/webSearch?code=${encodeURIComponent(psbCode)}`
          : 'https://beian.mps.gov.cn/';
        parts.push(`<a href="${psbHref}" target="_blank" rel="noopener noreferrer">${esc(psb)}</a>`);
      }
      legalLinks.innerHTML = parts.join('<span class="legal-dot">·</span>');
    }
  }

  function initMobileDownloadGuide() {
    const mobile = navigator.userAgentData?.mobile ||
      /Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (!mobile) return;
    const guide = document.getElementById('dlMobileGuide');
    const siteField = document.getElementById('dlCopySiteFallback');
    guide.hidden = false;
    document.getElementById('dlWindowsActions').style.display = 'none';
    siteField.value = SITE_CFG.siteUrl || 'https://k-one.top';
    document.getElementById('dlCopySiteBtn').onclick = async () => {
      try {
        await navigator.clipboard.writeText(siteField.value);
        siteField.hidden = true;
        showToast('已复制官网链接');
      } catch (_) {
        siteField.hidden = false;
        siteField.focus({ preventScroll: true });
        siteField.select();
        siteField.setSelectionRange(0, siteField.value.length);
        let copied = false;
        try { copied = document.execCommand('copy'); } catch (_) {}
        if (copied) siteField.hidden = true;
        showToast(copied ? '已复制官网链接' : '请长按链接手动复制');
      }
    };
  }

  // ==================== VIEW 2: GEAR LIBRARY ====================
  function updateLoadoutBadge() {
    const count = appState.pickedSlugs.length;
    for (const id of ['loadoutCountBadge', 'mobileLoadoutCountBadge']) {
      const badge = document.getElementById(id);
      if (!badge) continue;
      badge.textContent = String(count);
      badge.classList.toggle('has-items', count > 0);
      badge.hidden = count === 0;
    }
    const dock = document.getElementById('gearPickDock');
    const visible = appState.route === 'library' && count > 0;
    dock.inert = !visible;
    dock.classList.toggle('is-visible', visible);
    document.body.classList.toggle('has-gear-pick-dock', visible);
    if (!visible) return;

    document.getElementById('gearPickCount').textContent = '已选 ' + count + '/6';
    const thumbs = getSelectedCatalogItems().map(item => {
      const urls = imgUrlsForItem(item);
      const img = document.createElement('img');
      img.alt = item.model;
      img.title = item.model;
      img.addEventListener('error', () => { img.src = urls.fallback; }, { once: true });
      img.src = item.localImg || urls.primary;
      return img;
    });
    document.getElementById('gearPickThumbs').replaceChildren(...thumbs);
  }

  function togglePickSlug(slug, modelName) {
    const idx = appState.pickedSlugs.indexOf(slug);
    if (idx >= 0) {
      appState.pickedSlugs.splice(idx, 1);
      showToast(`已从外设卡移除「${modelName}」`);
    } else {
      if (appState.pickedSlugs.length >= 6) { showToast('单张外设卡最多精选 6 件外设'); return; }
      appState.pickedSlugs.push(slug);
      showToast(`已加入「${modelName}」到在线外设卡`);
    }
    updateLoadoutBadge();
    renderGearGrid();
    if (appState.route === 'studio') renderWebPoster();
  }

  function renderKindRail() {
    const rail = document.getElementById('kindRail');
    const meta = document.getElementById('libKindMeta');
    const statsMeta = document.getElementById('libStatsMeta');
    if (!rail) return;
    const counts = { all: appState.catalog.length };
    KIND_ORDER.forEach(k => { counts[k] = 0; });
    appState.catalog.forEach(i => { if (counts[i.kind] !== undefined) counts[i.kind]++; });

    if (statsMeta && appState.catalog.length) {
      const brands = new Set(appState.catalog.map(i => i.brandId || i.brand)).size;
      statsMeta.textContent = `${appState.catalog.length} 个型号 · ${brands} 个品牌 · ${DEFAULT_KIND_ORDER.length} 大桌面品类`;
    }
    if (meta) {
      meta.innerHTML = isKindOrderCustom()
        ? `<button type="button" class="kind-reset-btn" id="webKindResetBtn">重置</button>`
        : `<span style="font-size:10.5px;opacity:.7">可拖拽</span>`;
      const rb = document.getElementById('webKindResetBtn');
      if (rb) rb.onclick = () => { resetWebKinds(); renderKindRail(); showToast('已恢复默认顺序'); };
    }

    rail.innerHTML = `
      <button type="button" class="kind-pill ${appState.kind === 'all' ? 'active' : ''}" data-kind="all">
        <span class="kind-left">全部外设</span><span class="cnt">${counts.all}</span>
      </button>
      ${KIND_ORDER.map(k => `
        <button type="button" class="kind-pill ${appState.kind === k ? 'active' : ''}" data-kind="${k}" draggable="true" title="点击筛选 · 拖拽排序">
          <span class="kind-left"><span class="kind-grip">⋮⋮</span><span>${KIND_LABELS[k]}</span></span>
          <span class="cnt">${counts[k]}</span>
        </button>
      `).join('')}
    `;

    let draggingKind = null;
    rail.querySelectorAll('[data-kind]').forEach(btn => {
      btn.onclick = () => { appState.kind = btn.dataset.kind; appState.pageSize = 32; renderKindRail(); renderGearGrid(); };
      if (btn.dataset.kind !== 'all') {
        btn.addEventListener('dragstart', (e) => { draggingKind = btn.dataset.kind; btn.classList.add('is-dragging'); e.dataTransfer.effectAllowed = 'move'; });
        btn.addEventListener('dragover', (e) => {
          if (!draggingKind || draggingKind === btn.dataset.kind) return;
          e.preventDefault();
          const rect = btn.getBoundingClientRect();
          const after = (e.clientY - rect.top) > rect.height / 2;
          btn.classList.toggle('drag-over-after', after);
          btn.classList.toggle('drag-over-before', !after);
        });
        btn.addEventListener('dragleave', () => btn.classList.remove('drag-over-before', 'drag-over-after'));
        btn.addEventListener('drop', (e) => {
          if (!draggingKind || draggingKind === btn.dataset.kind) return;
          e.preventDefault();
          const rect = btn.getBoundingClientRect();
          const after = (e.clientY - rect.top) > rect.height / 2;
          if (reorderWebKinds(draggingKind, btn.dataset.kind, after)) { renderKindRail(); showToast('已保存品类顺序'); }
        });
        btn.addEventListener('dragend', () => { draggingKind = null; rail.querySelectorAll('.kind-pill').forEach(p => p.classList.remove('is-dragging', 'drag-over-before', 'drag-over-after')); });
      }
    });
  }

  function renderGearGrid() {
    const grid = document.getElementById('gearGrid');
    const titleEl = document.getElementById('libKindTitle');
    const countEl = document.getElementById('libResultCount');
    const moreBar = document.getElementById('loadMoreBar');
    const moreInfo = document.getElementById('loadMoreInfo');
    if (!grid) return;

    const q = appState.query.trim().toLowerCase();
    let list = appState.catalog.filter(item => {
      if (appState.kind !== 'all' && item.kind !== appState.kind) return false;
      const drv = getDriverMeta(item);
      if (appState.driverFilter !== 'all' && drv.type !== appState.driverFilter) return false;
      if (q) {
        const hay = `${item.brand || ''} ${item.model || ''} ${item.alias || ''} ${item.tags || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (appState.sort === 'users') list.sort((a, b) => (b.users || 0) - (a.users || 0));
    else if (appState.sort === 'light') list.sort((a, b) => (a.weightG || 999) - (b.weightG || 999));
    else if (appState.sort === 'brand') list.sort((a, b) => String(a.brand || '').localeCompare(String(b.brand || ''), 'zh-CN'));

    if (titleEl) titleEl.textContent = appState.kind === 'all' ? '全部核心外设' : (KIND_LABELS[appState.kind] || '外设');
    if (countEl) countEl.textContent = `${list.length} 个型号`;

    if (!list.length) {
      grid.innerHTML = `<div class="loading-box">${appState.catalog.length ? '未找到匹配外设，试试换个关键词。' : '正在加载云端 806 款外设库…'}</div>`;
      if (moreBar) moreBar.style.display = 'none';
      return;
    }

    const slice = list.slice(0, appState.pageSize);
    grid.innerHTML = slice.map((item, idx) => {
      const u = imgUrlsForItem(item);
      const drv = getDriverMeta(item);
      const picked = appState.pickedSlugs.includes(u.slug);
      const isWireless = isWirelessCharging(item);
      const dots = (item.colors || ['#18181B', '#F4F4F5']).slice(0, 4).map(c => `<i style="background:${esc(c)}"></i>`).join('');
      return `
        <article class="gear-card ${picked ? 'picked' : ''}" data-card-idx="${idx}">
          <div class="gear-thumb">
            ${isWireless ? `<span class="wireless-charge-pill" title="支持无线充电 / 磁吸充电底座">⚡ 无线充</span>` : ''}
            <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(item.model)}" loading="lazy" />
            <button type="button" class="pick-fab ${picked ? 'active' : ''}" data-pick-slug="${esc(u.slug)}" data-pick-name="${esc(item.model)}" aria-label="外设卡选品：${esc(item.model)}" aria-pressed="${picked}"><span aria-hidden="true">${picked ? '✓' : '＋'}</span></button>
          </div>
          <div class="gear-brand-row"><span>${esc(item.brand || '')}</span><span class="color-dots">${dots}</span></div>
          <div class="gear-model" title="${esc(item.model)}">${esc(item.model)}</div>
          <div class="gear-tags" title="${esc(item.tags || '')}">${esc(item.tags || KIND_LABELS[item.kind])}</div>
          <div class="gear-foot">
            <span class="gear-users"><strong>${(item.users || 800).toLocaleString()}</strong> 人在用</span>
            ${drv.url
              ? `<a href="${esc(drv.url)}" target="_blank" rel="noopener" class="drv-btn ${drv.type === 'web' ? 'is-web' : ''}" data-stop="1">${esc(drv.label)}</a>`
              : `<span class="drv-btn">${esc(drv.label)}</span>`
            }
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-stop="1"]').forEach(a => { a.onclick = (e) => e.stopPropagation(); });
    grid.querySelectorAll('[data-pick-slug]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const { pickSlug, pickName } = btn.dataset;
        togglePickSlug(pickSlug, pickName);
        if (!btn.isConnected && e.detail === 0) {
          grid.querySelector('[data-pick-slug="' + CSS.escape(pickSlug) + '"]')?.focus({ preventScroll: true });
        }
      };
    });
    grid.querySelectorAll('[data-card-idx]').forEach(card => {
      card.onclick = () => { const it = slice[Number(card.dataset.cardIdx)]; if (it) openDetailDrawer(it); };
    });

    const rem = list.length - slice.length;
    if (moreBar && moreInfo) {
      moreBar.style.display = rem > 0 ? 'flex' : 'none';
      moreInfo.textContent = `已展示 ${slice.length} / ${list.length} 款`;
    }
  }

  // ==================== DETAIL DRAWER & CTRL+K ====================
  function openDetailDrawer(item) {
    const bd = document.getElementById('detailBackdrop');
    const drawer = document.getElementById('detailDrawer');
    if (!bd || !drawer) return;
    const u = imgUrlsForItem(item);
    const drv = getDriverMeta(item);
    const picked = appState.pickedSlugs.includes(u.slug);
    const isWireless = isWirelessCharging(item);
    sendWebTelemetry('gear', { brand: item.brand, model: item.model });

    drawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
        <div>
          <span style="font-size:12px;color:var(--ink-3)">${esc(item.brand)} · ${esc(KIND_LABELS[item.kind])}${isWireless ? ' · <strong style="color:#34D399">⚡ 支持无线充电</strong>' : ''}</span>
          <h2 style="margin:4px 0 0;font-size:24px;font-weight:700;letter-spacing:-0.025em">${esc(item.model)}</h2>
          ${item.alias ? `<div style="margin-top:4px;font-size:12px;color:var(--ink-3)">别称：${esc(item.alias)}</div>` : ''}
        </div>
        <button type="button" class="nav-ghost-btn" id="closeDrawerBtn" style="font-size:18px">×</button>
      </div>
      <div class="drawer-stage">
        <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(item.model)}" />
      </div>
      <p style="margin:0 0 18px;font-size:13.5px;color:var(--ink-2);line-height:1.65">${esc(item.tags || 'K ONE 官方云端定稿素材')}</p>
      <div style="padding:14px 16px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--border);margin-bottom:16px">
        <div style="font-size:11.5px;color:var(--ink-3)">官方驱动直达</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px">
          <strong style="font-size:14.5px">${esc(drv.name)}</strong>
          ${drv.url ? `<a href="${esc(drv.url)}" target="_blank" rel="noopener" class="pill-btn pill-primary pill-sm">${esc(drv.label)}</a>` : `<span style="font-size:12px;color:var(--ink-3)">物理免驱</span>`}
        </div>
      </div>
      <button type="button" class="pill-btn ${picked ? 'pill-outline' : 'pill-primary'} pill-md" style="width:100%" id="drawerPickBtn">
        ${picked ? '✓ 已加入外设卡（点击移除）' : '＋ 加入我的在线外设卡'}
      </button>
    `;
    bd.classList.add('open');
    bd.setAttribute('aria-hidden', 'false');
    document.getElementById('closeDrawerBtn').onclick = () => closeDetailDrawer();
    document.getElementById('drawerPickBtn').onclick = () => { togglePickSlug(u.slug, item.model); openDetailDrawer(item); };
  }
  function closeDetailDrawer() {
    const bd = document.getElementById('detailBackdrop');
    if (bd) { bd.classList.remove('open'); bd.setAttribute('aria-hidden', 'true'); }
  }

  function openCmdModal() {
    const bd = document.getElementById('cmdBackdrop');
    const inp = document.getElementById('cmdInput');
    if (!bd || !inp) return;
    bd.classList.add('open');
    bd.setAttribute('aria-hidden', 'false');
    inp.value = '';
    renderCmdResults('');
    setTimeout(() => inp.focus(), 20);
  }
  function closeCmdModal() {
    const bd = document.getElementById('cmdBackdrop');
    if (bd) { bd.classList.remove('open'); bd.setAttribute('aria-hidden', 'true'); }
  }
  function renderCmdResults(rawQ) {
    const box = document.getElementById('cmdResults');
    if (!box) return;
    const q = String(rawQ || '').trim().toLowerCase();
    const matches = (q
      ? appState.catalog.filter(it => `${it.brand} ${it.model} ${it.alias || ''} ${it.tags || ''}`.toLowerCase().includes(q))
      : appState.catalog.slice().sort((a, b) => (b.users || 0) - (a.users || 0))
    ).slice(0, 10);
    if (!matches.length) {
      box.innerHTML = `<div style="padding:24px;text-align:center;font-size:13px;color:var(--ink-3)">未找到匹配外设</div>`;
      return;
    }
    box.innerHTML = matches.map((it, idx) => {
      const u = imgUrlsForItem(it);
      const drv = getDriverMeta(it);
      return `
        <button type="button" class="cmd-item" data-cmd-idx="${idx}">
          <div class="cmd-item-left">
            <div class="cmd-thumb"><img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="" /></div>
            <div><div class="cmd-title">${esc(it.model)}</div><div class="cmd-sub">${esc(it.brand)} · ${esc(KIND_LABELS[it.kind])}</div></div>
          </div>
          <span class="drv-btn ${drv.type === 'web' ? 'is-web' : ''}">${esc(drv.label)}</span>
        </button>
      `;
    }).join('');
    box.querySelectorAll('[data-cmd-idx]').forEach(btn => {
      btn.onclick = () => { const it = matches[Number(btn.dataset.cmdIdx)]; closeCmdModal(); if (it) openDetailDrawer(it); };
    });
  }

  // ==================== VIEW 3: CONVERTER ====================
  function renderConverter() {
    const root = document.getElementById('converterRoot');
    if (!root) return;
    const g = GAMES.find(x => x.id === appState.gameId) || GAMES[0];
    const cm = computeCm360(g, appState.dpi, appState.sens);
    const edpi = Math.round(appState.dpi * appState.sens);
    const padW = Number(appState.padWidthCm) || 45;
    const turn180 = cm / 2;
    const padRatio = Math.max(6, Math.min(100, (turn180 / Math.max(15, padW)) * 100));
    const padOk = turn180 <= padW * 0.88;
    const valMin = (360 * 2.54 / (0.07 * Math.max(100, appState.dpi) * (padW * 1.85))).toFixed(3);
    const valMax = (360 * 2.54 / (0.07 * Math.max(100, appState.dpi) * Math.max(22, padW * 0.72))).toFixed(3);
    const tier = cm < 25 ? '手腕流 · 高敏' : (cm <= 42 ? '均衡流 · 主流竞技' : (cm <= 60 ? '手臂流 · 精准控枪' : '超低敏 · 极稳定位'));

    root.innerHTML = `
      <div class="conv-panel">
        <div class="conv-hero-metrics">
          <div class="conv-metric"><span>等效 eDPI</span><strong>${edpi}</strong></div>
          <div class="conv-metric"><span>360° 移动距离</span><strong style="color:var(--accent)">${cm.toFixed(1)} <small style="font-size:15px">cm</small></strong></div>
          <div class="conv-tier">${tier}</div>
        </div>
        <div class="f-group">
          <label>当前主玩游戏</label>
          <select id="cvGame">${GAMES.map(x => `<option value="${x.id}" ${x.id === appState.gameId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
        </div>
        <div class="field-row-2">
          <div class="f-group">
            <label>鼠标 DPI</label>
            <input type="number" id="cvDpi" min="100" max="30000" step="50" value="${appState.dpi}" />
            <div class="mini-chips">${[400, 800, 1600, 3200].map(v => `<button type="button" class="mini-chip ${appState.dpi === v ? 'active' : ''}" data-cdpi="${v}">${v}</button>`).join('')}</div>
          </div>
          <div class="f-group">
            <label>游戏内灵敏度</label>
            <input type="number" id="cvSens" min="0.01" max="100" step="0.01" value="${appState.sens}" />
            <div class="mini-chips">${(g.id === 'valorant' ? [0.25, 0.35, 0.45] : (g.id === 'pubg' ? [35, 42, 50] : [0.8, 1.2, 1.8])).map(v => `<button type="button" class="mini-chip" data-csens="${v}">${v}</button>`).join('')}</div>
          </div>
        </div>

        <div class="conv-pad-box">
          <div class="conv-pad-head">
            <span>鼠标垫可用宽度：<strong class="mono">${padW} cm</strong></span>
            <span class="mono" style="color:${padOk ? '#34D399' : '#FBBF24'}">180° 需 ${turn180.toFixed(1)} cm ${padOk ? '· 一划够转 ✓' : '· 偏紧凑'}</span>
          </div>
          <input type="range" id="cvPadSlider" min="25" max="80" step="1" value="${padW}" style="width:100%;margin:6px 0" />
          <div class="conv-pad-track"><div class="conv-pad-fill ${padOk ? '' : 'warn'}" style="width:${padRatio}%"></div></div>
          <div class="conv-pad-note">按 ${padW}cm 可用空间，无畏契约推荐区间 <strong class="mono">${valMin} ~ ${valMax}</strong>（@ ${appState.dpi} DPI）</div>
        </div>

        <div class="studio-pro-upsell" style="margin-top:4px">
          <div class="studio-pro-head">
            <strong>🎯 想要 1:1 无畏契约找敏 + 磁轴 RT 急停双实验室？</strong>
          </div>
          <div class="studio-pro-perks">
            <span>✦ 0.01ms 原生 Windows Raw Input · 零反作弊风险</span>
            <span>✦ 6 轮 PSA 智能找敏 + 4 阶段单枪轨迹回放</span>
            <span>✦ 磁轴 RT 急停实测 + SOCD / 断触体检 + 一键跳官驱</span>
            <span>✦ 10cm 真 DPI 补偿 + 8000Hz 示波 + 系统鼠标体检</span>
          </div>
          <div class="studio-pro-foot">
            <span>瞬驱桌面客户端免费内置 · 不碰游戏进程</span>
            <a href="#download" class="pill-btn pill-primary pill-sm" id="cvLabDlBtn">免费下载桌面客户端 →</a>
          </div>
        </div>
      </div>
      <div class="conv-results">
        <div class="conv-res-head">
          <span>8 款热门射击游戏 1:1 等效换算</span>
          <label style="font-size:12px;color:var(--ink-3);font-weight:500">目标 DPI <input type="number" id="cvTargetDpi" value="${appState.targetDpi}" style="width:72px;height:28px;border-radius:7px;border:1px solid var(--border-strong);background:var(--bg-card-solid);color:var(--ink);padding:0 7px;font-family:var(--font-mono)" /></label>
        </div>
        ${GAMES.map(t => {
          const val = sensFromCm360(t, appState.targetDpi, cm);
          const str = val.toFixed(t.dec);
          const isSelf = t.id === g.id && appState.targetDpi === appState.dpi;
          return `
            <div class="conv-row ${isSelf ? 'self' : ''}">
              <div>
                <div class="conv-row-name">${esc(t.short)} ${isSelf ? '<span style="font-size:11px;color:var(--accent)">· 当前</span>' : ''}</div>
                <div class="conv-row-sub">eDPI ${Math.round(appState.targetDpi * val)} · ${cm.toFixed(1)} cm/360°</div>
              </div>
              <div style="display:flex;align-items:center">
                <span class="conv-row-val">${str}</span>
                <button type="button" class="drv-btn" data-copy-sens="${str}" data-copy-game="${esc(t.short)}">复制</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    document.getElementById('cvGame').onchange = (e) => { appState.gameId = e.target.value; renderConverter(); };
    document.getElementById('cvDpi').oninput = (e) => { const v = Number(e.target.value); if (v >= 100) { appState.dpi = v; appState.targetDpi = v; renderConverter(); } };
    document.getElementById('cvSens').oninput = (e) => { const v = Number(e.target.value); if (v > 0) { appState.sens = v; renderConverter(); } };
    document.getElementById('cvTargetDpi').oninput = (e) => { const v = Number(e.target.value); if (v >= 100) { appState.targetDpi = v; renderConverter(); } };
    const padSlider = document.getElementById('cvPadSlider');
    if (padSlider) padSlider.oninput = (e) => { appState.padWidthCm = Number(e.target.value) || 45; renderConverter(); };
    const labDl = document.getElementById('cvLabDlBtn');
    if (labDl) labDl.onclick = (e) => { e.preventDefault(); navigateTo('download'); };
    root.querySelectorAll('[data-cdpi]').forEach(b => b.onclick = () => { appState.dpi = Number(b.dataset.cdpi); appState.targetDpi = appState.dpi; renderConverter(); });
    root.querySelectorAll('[data-csens]').forEach(b => b.onclick = () => { appState.sens = Number(b.dataset.csens); renderConverter(); });
    root.querySelectorAll('[data-copy-sens]').forEach(b => b.onclick = () => { navigator.clipboard?.writeText(b.dataset.copySens); showToast(`已复制 ${b.dataset.copyGame} 等效灵敏度：${b.dataset.copySens}`); });
  }

  // ==================== VIEW 4: ONLINE 3:4 DESK CARD STUDIO ====================
  function loadCorsImage(url, fallback) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => {
        if (fallback && fallback !== url) {
          const img2 = new Image();
          img2.crossOrigin = 'anonymous';
          img2.onload = () => resolve(img2);
          img2.onerror = () => resolve(null);
          img2.src = fallback;
        } else resolve(null);
      };
      img.src = url;
    });
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  const WEB_POSTER_LAYOUTS = [
    { id: 'bento', name: '画廊 Bento', pro: false },
    { id: 'grid', name: '全景网格', pro: false },
    { id: 'spec', name: '极客规格单', pro: false },
    { id: 'mosaic', name: '错落拼贴', pro: true },
    { id: 'hero', name: 'C 位展台', pro: true },
    { id: 'editorial', name: '单品杂志', pro: true },
  ];
  const WEB_POSTER_THEMES = [
    { id: 'obsidian', name: '曜黑磨砂', light: false, img: '' },
    { id: 'pure', name: '极简纯白', light: true, img: '' },
    { id: 'cobalt', name: '液态钴蓝', light: false, img: './wallpapers/cobalt.jpg' },
    { id: 'aurora', name: '极光幕布', light: false, img: './wallpapers/aurora.jpg' },
    { id: 'sunset', name: '日落氛围', light: false, img: './wallpapers/sunset.jpg' },
  ];
  const WEB_POSTER_ACCENTS = ['#5E9EFF', '#34D399', '#38BDF8', '#FB923C', '#F472B6', '#F8FAFC', '#64748B'];
  const WEB_POSTER_PRESETS = [
    { name: '极客黑金 FPS', cardTheme: 'obsidian', cardLayout: 'bento', cardAccent: '#5E9EFF', cardTagline: 'FPS 竞技桌搭' },
    { name: '纯白极简桌搭', cardTheme: 'pure', cardLayout: 'bento', cardAccent: '#64748B', cardTagline: '极简桌面美学' },
    { name: '液态赛博光影', cardTheme: 'cobalt', cardLayout: 'grid', cardAccent: '#38BDF8', cardTagline: '赛博桌面' },
    { name: '日落氛围大片', cardTheme: 'sunset', cardLayout: 'grid', cardAccent: '#FB923C', cardTagline: '氛围感桌搭' },
  ];
  let webPosterRenderVersion = 0;

  function syncWebPresetButtons(controls) {
    controls.querySelectorAll('[data-wp-preset]').forEach(button => {
      const preset = WEB_POSTER_PRESETS[Number(button.dataset.wpPreset)];
      const active = ['cardTheme', 'cardLayout', 'cardAccent', 'cardTagline'].every(key => appState[key] === preset[key]);
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function getSelectedCatalogItems() {
    const bySlug = new Map(appState.catalog.map(i => [computeSlug(i.brandId, i.model), i]));
    return appState.pickedSlugs.map(s => bySlug.get(s)).filter(Boolean);
  }

  function getPickedItems() {
    const picked = getSelectedCatalogItems();
    if (picked.length > 0) return picked;
    return FEATURED_WORKBENCH_ITEMS.slice(0, 5).map(f => ({
      brandId: f.brandId, brand: f.brand, model: f.model, kind: f.kind, tags: f.detail, localImg: f.img,
    }));
  }

  function highlightUpsell(featureName) {
    const card = document.getElementById('webStudioUpsell');
    if (card) {
      card.classList.remove('pulse');
      void card.offsetWidth;
      card.classList.add('pulse');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    showToast(`「${featureName}」在 K ONE 瞬驱 Windows 客户端免费开放，体验更完整！`);
  }

  async function renderWebPoster() {
    const canvas = document.getElementById('webPosterCanvas');
    const controls = document.getElementById('webPosterControls');
    if (!canvas || !controls) return;
    const items = getPickedItems();
    const isUsingUserPicks = appState.pickedSlugs.length > 0;

    controls.innerHTML = `
      <div class="studio-presets">
        <div class="studio-sec-head"><span class="studio-sec-title">一键风格预设</span></div>
        <div class="studio-chip-grid">
          ${WEB_POSTER_PRESETS.map((preset, index) => `<button type="button" class="studio-chip" data-wp-preset="${index}" aria-pressed="false">${preset.name}</button>`).join('')}
        </div>
      </div>
      <div>
        <div class="studio-sec-head">
          <span class="studio-sec-title">出镜装备与展示顺序（${items.length}/6）</span>
          <button type="button" class="pill-btn pill-outline pill-sm" id="wpGoPickBtn">＋ 去外设库选装备</button>
        </div>
        <div class="picked-list">
          ${items.map((it, i) => {
            const s = computeSlug(it.brandId, it.model);
            const isHero = i === 0;
            return `
              <span class="picked-tag ${isHero ? 'is-hero' : ''}">
                <span>${isHero ? '★ ' : ''}${esc(it.model)}</span>
                ${isUsingUserPicks && i > 0 ? `<button type="button" data-mv-slug="${esc(s)}" data-mv-dir="-1" title="往前排">‹</button>` : ''}
                ${isUsingUserPicks && i < items.length - 1 ? `<button type="button" data-mv-slug="${esc(s)}" data-mv-dir="1" title="往后排">›</button>` : ''}
                ${isUsingUserPicks ? `<button type="button" data-rm-slug="${esc(s)}" title="移除">×</button>` : ''}
              </span>
            `;
          }).join('')}
        </div>
      </div>

      <div>
        <div class="studio-sec-head">
          <span class="studio-sec-title">排版风格</span>
          <span class="studio-sec-sub">网页开放 3 套 · 客户端解锁全部 6 套</span>
        </div>
        <div class="studio-chip-grid">
          ${WEB_POSTER_LAYOUTS.map(l => `
            <button type="button" class="studio-chip ${appState.cardLayout === l.id ? 'active' : ''} ${l.pro ? 'is-pro' : ''}" data-wp-layout="${l.id}" data-wp-pro="${l.pro ? '1' : '0'}" data-wp-name="${esc(l.name)}">
              <span>${esc(l.name)}</span>
              ${l.pro ? `<span class="studio-pro-tag">客户端</span>` : ''}
            </button>
          `).join('')}
        </div>
      </div>

      <div>
        <div class="studio-sec-head">
          <span class="studio-sec-title">海报底图与光影材质</span>
          <button type="button" class="studio-chip is-pro" style="padding:3px 9px;font-size:11px" id="wpCustomBgProBtn">＋ 导入壁纸 / AI 底图 <span class="studio-pro-tag">客户端</span></button>
        </div>
        <div class="studio-chip-grid">
          ${WEB_POSTER_THEMES.map(t => `
            <button type="button" class="studio-chip ${appState.cardTheme === t.id ? 'active' : ''}" data-wp-theme="${t.id}">${esc(t.name)}</button>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div>
          <div class="studio-sec-title" style="margin-bottom:6px">点缀主题色</div>
          <div class="studio-swatches">
            ${WEB_POSTER_ACCENTS.map(c => `<button type="button" class="studio-swatch ${appState.cardAccent === c ? 'active' : ''}" data-wp-accent="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}
          </div>
        </div>
        <div class="studio-toggles">
          <label><input type="checkbox" id="wpShowSens" ${appState.showSensOnCard ? 'checked' : ''} /> <span>灵敏度参数</span></label>
          <label><input type="checkbox" id="wpShowDate" ${appState.cardShowDate ? 'checked' : ''} /> <span>日期水印</span></label>
        </div>
      </div>

      <div>
        <div class="studio-sec-title" style="margin-bottom:6px">主玩游戏 &amp; 竞技参数</div>
        <div class="studio-chip-grid" style="margin-bottom:8px">
          ${GAMES.slice(0, 5).map(g => `<button type="button" class="studio-chip ${appState.gameId === g.id ? 'active' : ''}" data-wp-game="${g.id}" style="padding:4px 10px;font-size:11.5px">${esc(g.short)}</button>`).join('')}
        </div>
        <div class="studio-row-3">
          <div class="f-group"><label>灵敏度</label><input type="number" id="wpSensInp" step="0.01" value="${appState.sens}" /></div>
          <div class="f-group"><label>DPI</label><input type="number" id="wpDpiInp" step="50" value="${appState.dpi}" /></div>
          <div class="f-group"><label>回报率</label><input type="text" id="wpPollInp" value="${esc(appState.cardPolling)}" placeholder="4000 Hz" /></div>
        </div>
      </div>

      <div class="field-row-2">
        <div class="f-group"><label>海报主标题</label><input type="text" id="wpTitle" value="${esc(appState.cardTitle)}" /></div>
        <div class="f-group"><label>个人署名 / 抖音号</label><input type="text" id="wpHandle" value="${esc(appState.playerHandle)}" /></div>
      </div>
      <div class="field-row-2">
        <div class="f-group"><label>副标题 / 主题语</label><input type="text" id="wpSubtitle" value="${esc(appState.cardSubtitle)}" /></div>
        <div class="f-group"><label>右上角风格标签</label><input type="text" id="wpTagline" value="${esc(appState.cardTagline)}" /></div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="pill-btn pill-outline pill-md" style="flex:1" id="wpCopyBtn">复制 3:4 原图</button>
        <button type="button" class="pill-btn pill-primary pill-md" style="flex:1.35" id="wpDownloadBtn">保存 1620×2160 高清 PNG</button>
      </div>

      <div class="studio-pro-upsell" id="webStudioUpsell">
        <div class="studio-pro-head">
          <strong>⚡ 想要更强大的自定义外设卡与自动识别？试试 K ONE 瞬驱客户端</strong>
        </div>
        <div class="studio-pro-perks">
          <span>✦ 2160×2880（2.5K 视网膜）四比例超清导出</span>
          <span>✦ 解锁全部 6 套杂志排版 + 8 款 AI 高定光影底图</span>
          <span>✦ 导入自定义壁纸、毛玻璃浓淡精调、最多 9 台同框</span>
          <span>✦ USB 插上自动识别全套外设，告别手动挑选</span>
        </div>
        <div class="studio-pro-foot">
          <span>原生轻量 12.7 MB · 免费使用 · 离线秒开</span>
          <a href="#download" class="pill-btn pill-primary pill-sm" id="wpUpsellDlBtn">免费下载 Windows 客户端 →</a>
        </div>
      </div>
    `;

    syncWebPresetButtons(controls);
    controls.querySelectorAll('[data-wp-preset]').forEach(button => {
      const index = Number(button.dataset.wpPreset);
      button.onclick = () => {
        const { cardTheme, cardLayout, cardAccent, cardTagline } = WEB_POSTER_PRESETS[index];
        Object.assign(appState, { cardTheme, cardLayout, cardAccent, cardTagline });
        renderWebPoster();
        controls.querySelector('[data-wp-preset="' + index + '"]').focus({ preventScroll: true });
      };
    });
    controls.querySelectorAll('[data-rm-slug]').forEach(b => {
      b.onclick = () => { appState.pickedSlugs = appState.pickedSlugs.filter(x => x !== b.dataset.rmSlug); updateLoadoutBadge(); renderGearGrid(); renderWebPoster(); };
    });
    controls.querySelectorAll('[data-mv-slug]').forEach(b => {
      b.onclick = () => {
        const s = b.dataset.mvSlug, dir = Number(b.dataset.mvDir);
        const idx = appState.pickedSlugs.indexOf(s);
        const target = idx + dir;
        if (idx >= 0 && target >= 0 && target < appState.pickedSlugs.length) {
          const tmp = appState.pickedSlugs[idx];
          appState.pickedSlugs[idx] = appState.pickedSlugs[target];
          appState.pickedSlugs[target] = tmp;
          renderWebPoster();
        }
      };
    });
    controls.querySelectorAll('[data-wp-layout]').forEach(b => {
      b.onclick = () => {
        if (b.dataset.wpPro === '1') { highlightUpsell(`${b.dataset.wpName} 排版`); return; }
        appState.cardLayout = b.dataset.wpLayout;
        renderWebPoster();
      };
    });
    controls.querySelectorAll('[data-wp-theme]').forEach(b => {
      b.onclick = () => { appState.cardTheme = b.dataset.wpTheme; renderWebPoster(); };
    });
    controls.querySelectorAll('[data-wp-accent]').forEach(b => {
      b.onclick = () => { appState.cardAccent = b.dataset.wpAccent; renderWebPoster(); };
    });
    controls.querySelectorAll('[data-wp-game]').forEach(b => {
      b.onclick = () => { appState.gameId = b.dataset.wpGame; renderConverter(); renderWebPoster(); };
    });
    document.getElementById('wpCustomBgProBtn').onclick = () => highlightUpsell('导入自定义壁纸 & 8 款 AI 高定底图');
    document.getElementById('wpUpsellDlBtn').onclick = (e) => { e.preventDefault(); navigateTo('download'); };
    document.getElementById('wpTitle').oninput = (e) => { appState.cardTitle = e.target.value; drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpHandle').oninput = (e) => { appState.playerHandle = e.target.value; saveWebProfile(true); drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpSubtitle').oninput = (e) => { appState.cardSubtitle = e.target.value; drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpTagline').oninput = (e) => {
      appState.cardTagline = e.target.value;
      syncWebPresetButtons(controls);
      drawWebPosterCanvas(canvas, items);
    };
    document.getElementById('wpSensInp').oninput = (e) => { const v = Number(e.target.value); if (v > 0) { appState.sens = v; drawWebPosterCanvas(canvas, items); } };
    document.getElementById('wpDpiInp').oninput = (e) => { const v = Number(e.target.value); if (v >= 100) { appState.dpi = v; drawWebPosterCanvas(canvas, items); } };
    document.getElementById('wpPollInp').oninput = (e) => { appState.cardPolling = e.target.value; drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpShowSens').onchange = (e) => { appState.showSensOnCard = e.target.checked; drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpShowDate').onchange = (e) => { appState.cardShowDate = e.target.checked; drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpGoPickBtn').onclick = () => navigateTo('library');
    document.getElementById('wpCopyBtn').onclick = () => {
      if (!navigator.clipboard || typeof ClipboardItem === 'undefined') { showToast('当前浏览器不支持直接复制图片，请点右侧保存 PNG'); return; }
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        try {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          sendWebTelemetry('card');
          showToast('已复制 3:4 原图到剪贴板，去微信/抖音直接粘贴即可！');
        } catch (_) { showToast('复制受浏览器权限限制，请点右侧保存高清 PNG'); }
      }, 'image/png');
    };
    document.getElementById('wpDownloadBtn').onclick = () => {
      try {
        const a = document.createElement('a');
        a.download = `K-ONE-外设卡-${new Date().toISOString().slice(0, 10)}.png`;
        a.href = canvas.toDataURL('image/png', 1.0);
        a.click();
        sendWebTelemetry('card');
        showToast('已开始下载 1620×2160 高清外设卡');
      } catch (_) { showToast('导出失败，请重试'); }
    };
    await drawWebPosterCanvas(canvas, items);
  }

  async function drawWebPosterCanvas(canvas, items) {
    const version = ++webPosterRenderVersion;
    const exportButtons = ['wpCopyBtn', 'wpDownloadBtn'].map(id => document.getElementById(id));
    exportButtons.forEach(button => { button.disabled = true; });
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const theme = WEB_POSTER_THEMES.find(t => t.id === appState.cardTheme) || WEB_POSTER_THEMES[0];
    const isLight = Boolean(theme.light);
    const [wpImg, loaded, avImg] = await Promise.all([
      theme.img ? loadCorsImage(theme.img, '') : null,
      Promise.all(items.map(it => {
        if (it.localImg) return loadCorsImage(it.localImg, '');
        const u = imgUrlsForItem(it);
        return loadCorsImage(u.primary, u.fallback);
      })),
      appState.playerAvatar ? loadCorsImage(appState.playerAvatar, '') : null,
    ]);
    if (version !== webPosterRenderVersion) return;
    exportButtons.forEach(button => { button.disabled = false; });

    // 1. Background (Solid Editorial or Real Optical Wallpaper)
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    if (isLight) { bgGrad.addColorStop(0, '#FFFFFF'); bgGrad.addColorStop(1, '#EFF2F7'); }
    else { bgGrad.addColorStop(0, '#07090C'); bgGrad.addColorStop(1, '#101520'); }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    if (wpImg) {
        const sc = Math.max(W / wpImg.width, H / wpImg.height);
        const dw = wpImg.width * sc, dh = wpImg.height * sc;
        ctx.save();
        ctx.drawImage(wpImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
        ctx.fillStyle = 'rgba(7, 10, 16, 0.56)';
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
    }

    const accent = appState.cardAccent || (isLight ? '#0066CC' : '#5E9EFF');
    const ink1 = isLight ? '#18181B' : '#F7F8F8';
    const ink2 = isLight ? '#52525B' : '#A1A8B3';
    const cardBg = isLight ? 'rgba(255,255,255,0.92)' : (theme.img ? 'rgba(13, 17, 26, 0.64)' : 'rgba(255,255,255,0.045)');
    const cardStroke = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.13)';

    const pad = 80;
    // Top K ONE | 瞬驱 Editorial Masthead
    ctx.fillStyle = accent;
    ctx.beginPath(); ctx.arc(pad + 10, 96, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = ink1;
    ctx.font = '800 32px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('K ONE  |  瞬驱', pad + 32, 107);

    if (appState.cardTagline) {
      ctx.textAlign = 'right';
      ctx.fillStyle = ink2;
      ctx.font = '600 24px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(appState.cardTagline.slice(0, 18), W - pad, 106);
      ctx.textAlign = 'left';
    }

    // Main Headline & Subtitle
    ctx.fillStyle = ink1;
    ctx.font = '800 82px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText((appState.cardTitle || 'MY DESK SETUP').slice(0, 18), pad, 206);
    if (appState.cardSubtitle) {
      ctx.fillStyle = ink2;
      ctx.font = '500 27px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(appState.cardSubtitle.slice(0, 32), pad, 252);
    }

    const g = GAMES.find(x => x.id === appState.gameId) || GAMES[0];
    const cm = computeCm360(g, appState.dpi, appState.sens);
    const edpi = Math.round(appState.dpi * appState.sens);
    const contentTop = appState.cardSubtitle ? 294 : 254;
    const footerY = H - 72;
    const availH = H - contentTop - 160;
    const gap = 26;

    const drawGearCard = (it, img, x, y, w, h, isHeroCard) => {
      roundRect(ctx, x, y, w, h, 28);
      ctx.fillStyle = cardBg; ctx.fill();
      ctx.strokeStyle = isHeroCard ? accent : cardStroke;
      ctx.lineWidth = isHeroCard ? 2.5 : 2;
      ctx.stroke();

      if (isHeroCard && w > 900) {
        // Wide Hero Bento Card: Left large product photo, Right model & telemetry
        const leftW = Math.round(w * 0.48);
        if (img) {
          const bw = leftW - 72, bh = h - 84;
          const sc = Math.min(bw / img.width, bh / img.height);
          const dw = img.width * sc, dh = img.height * sc;
          ctx.save();
          ctx.shadowColor = isLight ? 'rgba(0,0,0,0.14)' : 'rgba(0,0,0,0.58)';
          ctx.shadowBlur = 32; ctx.shadowOffsetY = 14;
          ctx.drawImage(img, x + (leftW - dw) / 2, y + (h - dh) / 2, dw, dh);
          ctx.restore();
        }
        const rx = x + leftW + 20;
        const rw = w - leftW - 56;
        ctx.fillStyle = accent;
        ctx.font = '700 23px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
        ctx.fillText(`★ 主力${KIND_LABELS[it.kind] || '外设'}  ·  ${it.brand || ''}`, rx, y + 66);
        ctx.fillStyle = ink1;
        ctx.font = '800 50px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
        ctx.fillText(it.model.length > 16 ? it.model.slice(0, 15) + '…' : it.model, rx, y + 132);
        ctx.fillStyle = ink2;
        ctx.font = '500 23px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
        ctx.fillText((it.tags || '主力桌搭装备').slice(0, 28), rx, y + 174);

        if (appState.showSensOnCard) {
          const rows = [
            [`${g.short} 灵敏度`, String(appState.sens)],
            ['DPI / eDPI', `${appState.dpi} / ${edpi}`],
            ['回报率', appState.cardPolling || '4000 Hz'],
            ['cm / 360°', `${cm.toFixed(1)} cm`],
          ];
          const rowStart = y + Math.max(216, h - 224);
          rows.forEach(([k, v], ri) => {
            const ry = rowStart + ri * 46;
            ctx.fillStyle = ink2; ctx.font = '500 22px "Segoe UI", "Microsoft YaHei", sans-serif'; ctx.fillText(k, rx, ry);
            ctx.textAlign = 'right';
            ctx.fillStyle = ri === 3 ? accent : ink1; ctx.font = '700 24px "JetBrains Mono", "Segoe UI", monospace'; ctx.fillText(v, rx + rw, ry);
            ctx.textAlign = 'left';
            if (ri < rows.length - 1) {
              ctx.strokeStyle = cardStroke; ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(rx, ry + 14); ctx.lineTo(rx + rw, ry + 14); ctx.stroke();
            }
          });
        }
        return;
      }

      ctx.fillStyle = ink2; ctx.font = '600 22px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(`${KIND_LABELS[it.kind] || '外设'}  ·  ${it.brand || ''}`, x + 32, y + 48);
      if (img) {
        const boxW = w - 76, boxH = h - 178;
        const scale = Math.min(boxW / img.width, boxH / img.height);
        const dw = img.width * scale, dh = img.height * scale;
        ctx.save();
        ctx.shadowColor = isLight ? 'rgba(0,0,0,0.14)' : 'rgba(0,0,0,0.55)';
        ctx.shadowBlur = 26; ctx.shadowOffsetY = 12;
        ctx.drawImage(img, x + (w - dw) / 2, y + 64 + (boxH - dh) / 2, dw, dh);
        ctx.restore();
      }
      ctx.fillStyle = ink1; ctx.font = '700 32px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(it.model.length > 20 ? it.model.slice(0, 19) + '…' : it.model, x + 32, y + h - 56);
      ctx.fillStyle = ink2; ctx.font = '500 21px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText((it.tags || '').slice(0, 28), x + 32, y + h - 22);
    };

    const fullW = W - pad * 2;
    if (appState.cardLayout === 'bento' && items.length >= 2) {
      // Adaptive Gallery Bento: Row 1 Full-Width Hero + Balanced Bottom Rows (Zero Empty Holes!)
      const rest = items.slice(1);
      const heroRatio = rest.length <= 2 ? 0.48 : (rest.length <= 4 ? 0.36 : 0.32);
      const heroH = Math.round(availH * heroRatio);
      drawGearCard(items[0], loaded[0], pad, contentTop, fullW, heroH, true);

      const restTop = contentTop + heroH + gap;
      const restH = availH - heroH - gap;
      const rowSpec = rest.length === 1 ? [1]
        : rest.length === 2 ? [2]
        : rest.length === 3 ? [2, 1]
        : rest.length === 4 ? [2, 2]
        : [2, 3];
      const rowH = (restH - gap * (rowSpec.length - 1)) / rowSpec.length;
      let cursor = 1;
      rowSpec.forEach((colsInRow, rIdx) => {
        const ry = restTop + rIdx * (rowH + gap);
        const cw = (fullW - gap * (colsInRow - 1)) / colsInRow;
        for (let c = 0; c < colsInRow && cursor < items.length; c++, cursor++) {
          drawGearCard(items[cursor], loaded[cursor], pad + c * (cw + gap), ry, cw, rowH, false);
        }
      });
    } else if (appState.cardLayout === 'spec') {
      // Geek Dossier Spec Sheet
      let topY = contentTop;
      if (appState.showSensOnCard) {
        roundRect(ctx, pad, topY, fullW, 96, 22);
        ctx.fillStyle = cardBg; ctx.fill(); ctx.strokeStyle = cardStroke; ctx.lineWidth = 2; ctx.stroke();
        const cells = [['主玩游戏', g.short], ['DPI', String(appState.dpi)], ['灵敏度', String(appState.sens)], ['回报率', appState.cardPolling || '4000 Hz'], ['cm / 360°', `${cm.toFixed(1)} cm`]];
        const cw = fullW / cells.length;
        cells.forEach(([k, v], i) => {
          const cx = pad + i * cw + 26;
          ctx.fillStyle = ink2; ctx.font = '500 20px "Segoe UI", "Microsoft YaHei", sans-serif'; ctx.fillText(k, cx, topY + 34);
          ctx.fillStyle = i === 4 ? accent : ink1; ctx.font = '700 28px "JetBrains Mono", "Segoe UI", sans-serif'; ctx.fillText(v, cx, topY + 74);
        });
        topY += 122;
      }
      const listH = H - topY - 160;
      const rowGap = 18;
      const rowH = (listH - rowGap * (items.length - 1)) / Math.max(1, items.length);
      items.forEach((it, idx) => {
        const y = topY + idx * (rowH + rowGap);
        roundRect(ctx, pad, y, fullW, rowH, 24);
        ctx.fillStyle = cardBg; ctx.fill(); ctx.strokeStyle = idx === 0 ? accent : cardStroke; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = accent; ctx.font = '700 28px "JetBrains Mono", monospace';
        ctx.fillText(String(idx + 1).padStart(2, '0'), pad + 34, y + rowH / 2 + 10);
        const img = loaded[idx];
        if (img) {
          const bw = 200, bh = rowH - 36;
          const sc = Math.min(bw / img.width, bh / img.height);
          const dw = img.width * sc, dh = img.height * sc;
          ctx.drawImage(img, pad + 110 + (bw - dw) / 2, y + (rowH - dh) / 2, dw, dh);
        }
        ctx.fillStyle = ink2; ctx.font = '600 22px "Segoe UI", "Microsoft YaHei", sans-serif';
        ctx.fillText(`${KIND_LABELS[it.kind] || '外设'}  ·  ${it.brand || ''}`, pad + 346, y + rowH / 2 - 22);
        ctx.fillStyle = ink1; ctx.font = '700 36px "Segoe UI", "Microsoft YaHei", sans-serif';
        ctx.fillText(it.model.slice(0, 26), pad + 346, y + rowH / 2 + 22);
        ctx.fillStyle = ink2; ctx.font = '500 22px "Segoe UI", "Microsoft YaHei", sans-serif';
        ctx.fillText((it.tags || '').slice(0, 42), pad + 346, y + rowH / 2 + 56);
      });
    } else {
      // Classic Balanced Grid (Odd last row auto-spans full width!)
      let gridTop = contentTop;
      if (appState.showSensOnCard) {
        roundRect(ctx, pad, gridTop, fullW, 92, 20);
        ctx.fillStyle = cardBg; ctx.fill(); ctx.strokeStyle = cardStroke; ctx.lineWidth = 2; ctx.stroke();
        const cells = [['主玩游戏', g.short], ['DPI', String(appState.dpi)], ['灵敏度', String(appState.sens)], ['eDPI', String(edpi)], ['cm / 360°', `${cm.toFixed(1)} cm`]];
        const cw = fullW / cells.length;
        cells.forEach(([k, v], i) => {
          const cx = pad + i * cw + 26;
          ctx.fillStyle = ink2; ctx.font = '500 20px "Segoe UI", "Microsoft YaHei", sans-serif'; ctx.fillText(k, cx, gridTop + 34);
          ctx.fillStyle = i === 4 ? accent : ink1; ctx.font = '700 28px "JetBrains Mono", "Segoe UI", sans-serif'; ctx.fillText(v, cx, gridTop + 74);
        });
        gridTop += 120;
      }
      const gridAvailH = H - gridTop - 160;
      const cols = items.length <= 2 ? 1 : 2;
      const rows = Math.max(1, Math.ceil(items.length / cols));
      const cardH = (gridAvailH - gap * (rows - 1)) / rows;
      items.forEach((it, idx) => {
        const r = Math.floor(idx / cols);
        const isLastAlone = cols === 2 && idx === items.length - 1 && items.length % 2 === 1;
        const c = isLastAlone ? 0 : (idx % cols);
        const w = isLastAlone ? fullW : (fullW - gap) / 2;
        const x = pad + c * (w + gap), y = gridTop + r * (cardH + gap);
        drawGearCard(it, loaded[idx], x, y, w, cardH, isLastAlone);
      });
    }

    // Bottom-Left Owner Avatar + Signature & Bottom-Right Brand Stamp
    let footTextX = pad;
    if (avImg) {
        const avSz = 54;
        const avY = footerY - avSz * 0.68;
        ctx.save();
        ctx.beginPath();
        ctx.arc(pad + avSz / 2, avY + avSz / 2, avSz / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(avImg, pad, avY, avSz, avSz);
        ctx.restore();
        footTextX = pad + avSz + 16;
    }
    ctx.fillStyle = ink1; ctx.font = '600 28px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(appState.playerHandle || '@K ONE 外设玩家', footTextX, footerY);
    ctx.textAlign = 'right'; ctx.fillStyle = ink2; ctx.font = '500 22px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    const stamp = appState.cardShowDate
      ? `k-one.top  ·  ${new Date().toISOString().slice(0, 10).replace(/-/g, '.')}`
      : 'K ONE 瞬驱 · 所有外设，一个入口';
    ctx.fillText(stamp, W - pad, footerY);
    ctx.textAlign = 'left';
  }

  // ==================== WEB PLAYER PROFILE (LOCAL AVATAR + 1-CLICK QQ AVATAR + PORTABLE BACKUP) ====================
  const WEB_PROF_KEY = 'kone_player_profile_v1';
  function loadWebProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(WEB_PROF_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        if (saved.nickname) appState.playerHandle = saved.nickname;
        if (saved.avatarData) appState.playerAvatar = saved.avatarData;
        if (saved.qq) appState.playerQq = saved.qq;
      }
    } catch (_) {}
  }
  function saveWebProfile(skipStudio) {
    try {
      localStorage.setItem(WEB_PROF_KEY, JSON.stringify({
        nickname: appState.playerHandle,
        avatarData: appState.playerAvatar,
        qq: appState.playerQq,
        updatedAt: new Date().toISOString(),
      }));
    } catch (_) {}
    renderWebProfileUI();
    if (!skipStudio && appState.route === 'studio') renderWebPoster();
  }
  function renderWebProfileUI() {
    const btn = document.getElementById('webProfileBtn');
    const prev = document.getElementById('webPpPreview');
    const clr = document.getElementById('webPpClearAv');
    const nickInp = document.getElementById('webPpNick');
    const qqInp = document.getElementById('webPpQq');
    const initCh = (String(appState.playerHandle || 'K').replace(/^@+/, '').trim()[0] || 'K').toUpperCase();
    const imgHtml = appState.playerAvatar ? `<img src="${esc(appState.playerAvatar)}" alt="头像" />` : `<span class="web-avatar-init">${esc(initCh)}</span>`;
    if (btn) {
      btn.innerHTML = imgHtml;
      btn.title = `${appState.playerHandle || '我的玩家名片'} · 点击设置专属头像与档案`;
    }
    if (prev) prev.innerHTML = imgHtml;
    if (clr) clr.style.display = appState.playerAvatar ? 'inline-flex' : 'none';
    if (nickInp && document.activeElement !== nickInp) nickInp.value = appState.playerHandle || '';
    if (qqInp && document.activeElement !== qqInp) qqInp.value = appState.playerQq || '';
    const badgesEl = document.getElementById('webPpBadges');
    if (badgesEl) {
      badgesEl.innerHTML = WEB_GEEK_BADGES.map(b => `
        <button type="button" class="web-pp-badge ${appState.playerAvatar === b.src ? 'active' : ''}" data-web-badge="${b.id}" title="${esc(b.name)}">
          <img src="${b.src}" alt="${esc(b.name)}" />
        </button>
      `).join('');
      badgesEl.querySelectorAll('[data-web-badge]').forEach(el => {
        el.onclick = () => {
          const found = WEB_GEEK_BADGES.find(x => x.id === el.dataset.webBadge);
          if (!found) return;
          appState.playerAvatar = found.src;
          saveWebProfile();
          showToast(`已切换预设徽章「${found.name}」`);
        };
      });
    }
  }

  // ==================== INIT ====================
  async function init() {
    loadWebProfile();
    applySiteConfigToDom();
    applyAppearance();
    renderWebProfileUI();
    renderHeroWorkbench();   // 0ms immediate render! NEVER blank!
    renderAppleShelf();      // 0ms immediate render!
    renderBrandStrip();
    renderConverter();

    // Player Profile popover
    const profBtn = document.getElementById('webProfileBtn');
    const profPop = document.getElementById('webProfilePopover');
    if (profBtn && profPop) {
      profBtn.onclick = (e) => {
        e.stopPropagation();
        const open = !profPop.classList.contains('open');
        if (open) renderWebProfileUI();
        profPop.classList.toggle('open', open);
        profPop.setAttribute('aria-hidden', open ? 'false' : 'true');
      };
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#profileMenuWrap')) { profPop.classList.remove('open'); profPop.setAttribute('aria-hidden', 'true'); }
      });
    }
    const webPpNick = document.getElementById('webPpNick');
    if (webPpNick) webPpNick.oninput = (e) => { appState.playerHandle = e.target.value; saveWebProfile(); };
    const webPpFile = document.getElementById('webPpFileInput');
    const applyAvatarBlob = (dataUrl, toastText) => {
      const im = new Image();
      im.onload = () => {
        const c = document.createElement('canvas'); c.width = 240; c.height = 240;
        const sc = Math.max(240 / im.width, 240 / im.height);
        c.getContext('2d').drawImage(im, (240 - im.width * sc) / 2, (240 - im.height * sc) / 2, im.width * sc, im.height * sc);
        appState.playerAvatar = c.toDataURL('image/jpeg', 0.9);
        saveWebProfile(); showToast(toastText || '专属头像已全局同步');
      };
      im.src = String(dataUrl || '');
    };
    if (webPpFile) {
      webPpFile.onchange = (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => applyAvatarBlob(r.result, '专属头像已全局同步');
        r.readAsDataURL(f);
        e.target.value = '';
      };
    }
    window.addEventListener('paste', (e) => {
      if (!profPop || !profPop.classList.contains('open')) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type && item.type.startsWith('image/')) {
          const f = item.getAsFile();
          if (!f) continue;
          e.preventDefault();
          const r = new FileReader();
          r.onload = () => applyAvatarBlob(r.result, '已从剪贴板秒贴微信/抖音头像！');
          r.readAsDataURL(f);
          return;
        }
      }
    });
    const webPpClear = document.getElementById('webPpClearAv');
    if (webPpClear) webPpClear.onclick = () => { appState.playerAvatar = ''; saveWebProfile(); showToast('已恢复默认字母头像'); };
    const webPpFetch = document.getElementById('webPpFetchQq');
    if (webPpFetch) {
      webPpFetch.onclick = () => {
        const qq = (document.getElementById('webPpQq')?.value || '').replace(/[^\d]/g, '').trim();
        if (qq.length < 5) { showToast('请输入至少 5 位数字 QQ 号'); return; }
        appState.playerQq = qq;
        appState.playerAvatar = `https://q1.qlogo.cn/g?b=qq&nk=${encodeURIComponent(qq)}&s=640`;
        saveWebProfile(); showToast('已拉取 QQ 高清头像');
      };
    }
    const webPpExport = document.getElementById('webPpExport');
    if (webPpExport) {
      webPpExport.onclick = () => {
        const payload = {
          schema: 'kone-portable-profile-v1',
          app: 'K ONE 瞬驱 Web',
          exportedAt: new Date().toISOString(),
          profile: { nickname: appState.playerHandle, qq: appState.playerQq, avatarData: appState.playerAvatar },
          pickedSlugs: appState.pickedSlugs,
          sens: { gameId: appState.gameId, dpi: appState.dpi, sens: appState.sens },
        };
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
        a.download = `K-ONE-档案-${new Date().toISOString().slice(0, 10)}.kone.json`;
        a.click();
        showToast('已导出可迁移档案 (.kone.json)');
      };
    }
    const webPpImport = document.getElementById('webPpImport');
    if (webPpImport) {
      webPpImport.onchange = (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const d = JSON.parse(String(r.result || '{}'));
            if (d.profile) {
              if (d.profile.nickname) appState.playerHandle = d.profile.nickname;
              if (d.profile.avatarData) appState.playerAvatar = d.profile.avatarData;
              if (d.profile.qq) appState.playerQq = d.profile.qq;
            }
            if (Array.isArray(d.pickedSlugs)) appState.pickedSlugs = d.pickedSlugs.slice(0, 6);
            saveWebProfile(); updateLoadoutBadge(); renderGearGrid();
            showToast('已导入 K ONE 档案，头像与配置同步成功！');
          } catch (_) { showToast('档案文件解析失败'); }
        };
        r.readAsText(f, 'utf-8');
        e.target.value = '';
      };
    }

    // Appearance popover
    const wpBtn = document.getElementById('wpToggleBtn');
    const wpPop = document.getElementById('wpPopover');
    if (wpBtn && wpPop) {
      wpBtn.onclick = (e) => {
        e.stopPropagation();
        const open = !wpPop.classList.contains('open');
        if (open) renderStylePopover();
        wpPop.classList.toggle('open', open);
        wpPop.setAttribute('aria-hidden', open ? 'false' : 'true');
      };
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#wpMenuWrap')) { wpPop.classList.remove('open'); wpPop.setAttribute('aria-hidden', 'true'); }
      });
    }
    const fs = document.getElementById('wpFrostSlider');
    if (fs) fs.oninput = (e) => { localStorage.setItem('kone_web_frost_v3', String(e.target.value)); applyAppearance(); };
    const bs = document.getElementById('wpBlurSlider');
    if (bs) bs.oninput = (e) => { localStorage.setItem('kone_web_blur_v3', String(e.target.value)); applyAppearance(); };
    const wpFile = document.getElementById('wpFileInput');
    if (wpFile) {
      wpFile.onchange = (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            localStorage.setItem('kone_web_custom_wp', String(r.result || ''));
            localStorage.setItem('kone_web_style_v3', 'custom');
            applyAppearance(); renderStylePopover(); showToast('已导入专属毛玻璃底图');
          } catch (_) { showToast('图片文件过大，请换一张小于 2MB 的图片'); }
        };
        r.readAsDataURL(f);
      };
    }
    const wpClear = document.getElementById('wpClearCustomBtn');
    if (wpClear) wpClear.onclick = () => { localStorage.removeItem('kone_web_custom_wp'); localStorage.setItem('kone_web_style_v3', 'obsidian'); applyAppearance(); renderStylePopover(); showToast('已恢复默认外观'); };

    document.querySelectorAll('[data-route]').forEach(el => {
      el.addEventListener('click', (e) => { e.preventDefault(); navigateTo(el.dataset.route); });
    });
    document.querySelectorAll('[data-jump-kind]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        appState.kind = el.dataset.jumpKind; appState.query = '';
        renderKindRail(); renderGearGrid(); navigateTo('library');
      });
    });
    document.getElementById('heroGoLibraryBtn').onclick = () => navigateTo('library');

    const ssBtn = document.getElementById('dlSmartScreenToggle');
    const ssBox = document.getElementById('dlSmartScreenBox');
    if (ssBtn && ssBox) ssBtn.onclick = () => { ssBox.style.display = ssBox.style.display === 'none' ? 'block' : 'none'; };
    initMobileDownloadGuide();
    document.getElementById('gearPickClear').onclick = () => {
      appState.pickedSlugs = [];
      updateLoadoutBadge();
      renderGearGrid();
      document.getElementById('libSearchInput').focus({ preventScroll: true });
      showToast('已清空外设卡选品');
    };

    document.getElementById('cmdOpenBtn').onclick = openCmdModal;
    document.getElementById('cmdBackdrop').onclick = (e) => { if (e.target.id === 'cmdBackdrop') closeCmdModal(); };
    document.getElementById('cmdInput').oninput = (e) => renderCmdResults(e.target.value);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmdModal(); }
      else if (e.key === 'Escape') { closeCmdModal(); closeDetailDrawer(); }
    });

    const libInput = document.getElementById('libSearchInput');
    const libClear = document.getElementById('libClearBtn');
    libInput.oninput = (e) => { appState.query = e.target.value; appState.pageSize = 32; if (libClear) libClear.style.display = appState.query ? 'inline-block' : 'none'; renderGearGrid(); };
    if (libClear) libClear.onclick = () => { appState.query = ''; libInput.value = ''; libClear.style.display = 'none'; renderGearGrid(); };
    document.querySelectorAll('[data-lib-hot]').forEach(btn => {
      btn.onclick = () => { appState.kind = 'all'; appState.query = btn.dataset.libHot; libInput.value = appState.query; if (libClear) libClear.style.display = 'inline-block'; renderKindRail(); renderGearGrid(); };
    });
    document.getElementById('libDriverFilter').onchange = (e) => { appState.driverFilter = e.target.value; appState.pageSize = 32; renderGearGrid(); };
    document.getElementById('libSortSelect').onchange = (e) => { appState.sort = e.target.value; renderGearGrid(); };
    document.getElementById('loadMoreBtn').onclick = () => { appState.pageSize += 32; renderGearGrid(); };
    document.getElementById('detailBackdrop').onclick = (e) => { if (e.target.id === 'detailBackdrop') closeDetailDrawer(); };

    window.addEventListener('hashchange', () => {
      const h = location.hash.replace(/^#/, '') || 'home';
      if (VALID_VIEWS.includes(h) && h !== appState.route) navigateTo(h, false);
    });
    const initHash = location.hash.replace(/^#/, '');
    if (VALID_VIEWS.includes(initHash)) navigateTo(initHash, false);

    const dlPrimary = document.getElementById('dlPrimaryBtn');
    if (dlPrimary) dlPrimary.addEventListener('click', () => sendWebTelemetry('download'));
    sendWebTelemetry('visit');

    // Hydrate full 806-model catalog in background without ever blocking the Hero!
    const ok = await loadCloudCatalog();
    if (ok) {
      const total = appState.catalog.length;
      const heroBtn = document.getElementById('heroGoLibraryBtn');
      if (heroBtn) heroBtn.textContent = `探索 ${total} 款外设库`;
      const wbTab = document.getElementById('wbLibTabCount');
      if (wbTab) wbTab.textContent = `外设库 · ${total}`;
      const mfCnt = document.getElementById('manifestoCountVal');
      if (mfCnt) mfCnt.textContent = `${total}+`;
      const ftLink = document.getElementById('footerLibLink');
      if (ftLink) ftLink.textContent = `${total} 款外设库`;
      const dlSub = document.getElementById('dlSpecSub');
      if (dlSub && SITE_CFG.desktopSizeLabel) {
        dlSub.textContent = `仅 ${SITE_CFG.desktopSizeLabel} 原生 Rust + WebView2 轻量客户端 · 纯净克制 · 断网秒开 ${total} 款图库。`;
      }
      renderAppleShelf();
      renderKindRail();
      renderGearGrid();
      updateLoadoutBadge();
      if (appState.route === 'studio') renderWebPoster();
    }
  }

  init();
})();
