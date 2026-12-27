// K ONE Web V2.0 · Multi-View Flagship Portal (Home Live Entry · 746 Cloud Gear Library · 8-Game cm/360° · 3:4 Desk Card · Client Download)
// 100% Unified with K ONE Desktop Cloud Fixed Asset Database (change CDN_PRIMARY once when migrating to Aliyun OSS / Tencent COS)

(function () {
  const CDN_PRIMARY = 'https://cdn.jsdelivr.net/gh/sky273634-code/k-one-assets@main';
  const CDN_FALLBACK = 'https://ghfast.top/https://raw.githubusercontent.com/sky273634-code/k-one-assets/main';

  const DEFAULT_KIND_ORDER = ['mouse', 'keyboard', 'headset', 'mousepad', 'monitor', 'soundcard', 'microphone', 'speaker', 'controller'];
  const KIND_ORDER_KEY = 'kone_web_kind_order_v2';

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

  function isKindOrderCustom() {
    return KIND_ORDER.some((k, i) => k !== DEFAULT_KIND_ORDER[i]);
  }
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
    monitor: '显示器', soundcard: '声卡', microphone: '麦克风', speaker: '音箱', controller: '手柄',
  };

  // Official Brand Driver Registry (China-first + Global Official)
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

  const QUICK_BRANDS = [
    { name: 'ATK / VXE', driver: 'ATK HUB', tag: '网页驱动', url: 'https://hub.atkgear.com/' },
    { name: '罗技 G', driver: 'G HUB', tag: '官方客户端', url: 'https://www.logitechg.com.cn/zh-cn/innovation/g-hub.html' },
    { name: '雷蛇 Razer', driver: 'Synapse 雷云 4', tag: '官方客户端', url: 'https://www.razer.cn/synapse-4' },
    { name: 'Wooting', driver: 'Wootility', tag: '网页驱动', url: 'https://wootility.io/' },
    { name: '狼蛛 AULA', driver: 'A HUB', tag: '网页驱动', url: 'https://hub.aulacn.com/' },
    { name: '迈从 MCHOSE', driver: 'M HUB', tag: '网页驱动', url: 'https://www.mchose.com.cn/pages/hub' },
    { name: '达尔优 DAREU', driver: 'DAREU 驱动', tag: '网页驱动', url: 'https://driver.dareu.com/' },
  ];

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

  const VALID_VIEWS = ['home', 'library', 'converter', 'studio', 'about', 'download'];

  const appState = {
    route: 'home',
    catalog: [],
    imageSlugs: new Set(),
    activeCdn: CDN_PRIMARY,
    heroDemoIdx: 0,
    mockupIdx: 0,
    kind: 'mouse',
    query: '',
    driverFilter: 'all',
    sort: 'users',
    pageSize: 32,
    pickedSlugs: [],
    playerHandle: '@K ONE 外设玩家',
    cardTitle: 'MY DESK SETUP',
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
    return {
      primary: `${appState.activeCdn}/images/${slug}.png`,
      fallback: `${CDN_FALLBACK}/images/${slug}.png`,
      slug,
    };
  }

  function getDriverMeta(item) {
    if (item.kind === 'mousepad') return { type: 'passive', label: '物理免驱', url: '', name: '物理免驱' };
    const b = BRAND_DRIVERS[item.brandId];
    if (b && b.web && item.kind !== 'headset' && item.kind !== 'monitor') {
      return { type: 'web', label: '⚡ 网页驱动 ↗', url: b.web, name: b.driver };
    }
    if (b && b.support) {
      return { type: item.kind === 'monitor' ? 'passive' : 'client', label: `↓ ${b.driver} ↗`, url: b.support, name: b.driver };
    }
    if (item.kind === 'monitor') return { type: 'passive', label: 'OSD 免驱', url: '', name: 'OSD 免驱' };
    return {
      type: 'client',
      label: '官驱检索 ↗',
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

  // ==================== MULTI-VIEW ROUTER ====================
  function navigateTo(view, pushHash = true) {
    const next = VALID_VIEWS.includes(view) ? view : 'home';
    appState.route = next;

    document.querySelectorAll('.view-pane').forEach(p => {
      p.classList.toggle('active', p.dataset.view === next);
    });
    document.querySelectorAll('.nav-item').forEach(a => {
      a.classList.toggle('active', a.dataset.route === next);
    });
    document.querySelectorAll('.client-cta-btn').forEach(a => {
      a.classList.toggle('active', next === 'download');
    });

    if (pushHash && location.hash !== `#${next}`) {
      history.pushState(null, '', `#${next}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (next === 'studio') renderWebPoster();
    if (next === 'download') renderDownloadMockup();
  }

  // ==================== CLOUD CATALOG LOADER ====================
  async function loadCloudCatalog() {
    const urls = [
      `${CDN_PRIMARY}/catalog.json`,
      `${CDN_FALLBACK}/catalog.json`,
      '../K-ONE-Assets/catalog.json',
    ];
    for (const u of urls) {
      try {
        const r = await fetch(u, { cache: 'no-cache' });
        if (!r.ok) continue;
        const data = await r.json();
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          appState.catalog = data.items;
          appState.imageSlugs = new Set(Array.isArray(data.imageSlugs) ? data.imageSlugs : []);
          if (u.startsWith('..')) appState.activeCdn = '../K-ONE-Assets';
          else if (u.includes('ghfast.top')) appState.activeCdn = CDN_FALLBACK;
          else appState.activeCdn = CDN_PRIMARY;
          return true;
        }
      } catch (_) {}
    }
    return false;
  }

  // ==================== VIEW 1: HOME LIVE INTERACTIVE DEMO & QUICK BRANDS ====================
  function getDemoItems() {
    const find = (pred) => appState.catalog.find(pred);
    const items = [
      find(i => i.model === 'PRO X SUPERLIGHT 2') || find(i => i.kind === 'mouse'),
      find(i => i.model === '60HE+') || find(i => i.model === '80HE') || find(i => i.kind === 'keyboard'),
      find(i => i.model === 'PRO X 2 LIGHTSPEED') || find(i => i.kind === 'headset'),
      find(i => i.model === 'Scarlett 2i2 4th Gen') || find(i => i.model === 'SM7B') || find(i => i.kind === 'soundcard'),
    ].filter(Boolean);
    return items;
  }

  function renderHeroDemo() {
    const stage = document.getElementById('heroDemoStage');
    const tabs = document.getElementById('heroDemoTabs');
    const lat = document.getElementById('demoLatency');
    if (!stage || !tabs) return;

    const demos = getDemoItems();
    if (!demos.length) {
      stage.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--ink-3);font-size:13px">正在连接 K ONE 云端外设库…</div>`;
      return;
    }

    const active = demos[appState.heroDemoIdx % demos.length];
    const u = imgUrlsForItem(active);
    const drv = getDriverMeta(active);
    const ms = [140, 160, 180, 150][appState.heroDemoIdx % 4];
    if (lat) lat.textContent = `${ms} ms 匹配`;

    stage.innerHTML = `
      <div class="demo-img-box">
        <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(active.model)}" />
      </div>
      <div>
        <div class="demo-info-kicker">
          <span class="demo-tag">${esc(KIND_LABELS[active.kind])}</span>
          <span>${esc(active.brand)}</span>
        </div>
        <h3 class="demo-model">${esc(active.model)}</h3>
        <div class="demo-route-line">
          <span class="demo-dot"></span>
          <span>已直连 <strong>${esc(drv.name)}</strong> · ${drv.type === 'web' ? '免安装网页驱动' : '官方客户端直达'}</span>
        </div>
        <div class="demo-actions">
          ${drv.url
            ? `<a href="${esc(drv.url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">打开 ${esc(drv.name)} ↗</a>`
            : `<span class="btn btn-outline btn-sm">物理免驱</span>`
          }
          <button type="button" class="btn btn-outline btn-sm" id="demoOpenDetailBtn">查看型号详情</button>
        </div>
      </div>
    `;

    const detBtn = document.getElementById('demoOpenDetailBtn');
    if (detBtn) detBtn.onclick = () => openDetailDrawer(active);

    tabs.innerHTML = demos.map((it, idx) => `
      <button type="button" class="demo-tab ${idx === appState.heroDemoIdx ? 'active' : ''}" data-demo-idx="${idx}">
        <span>${esc(it.model.length > 12 ? it.model.slice(0, 12) + '…' : it.model)}</span>
        <small>${esc(KIND_LABELS[it.kind])}</small>
      </button>
    `).join('');

    tabs.querySelectorAll('[data-demo-idx]').forEach(btn => {
      btn.onclick = () => {
        appState.heroDemoIdx = Number(btn.dataset.demoIdx);
        renderHeroDemo();
      };
    });
  }

  function renderHomeQuickBrands() {
    const grid = document.getElementById('homeBrandQuickGrid');
    if (!grid) return;
    grid.innerHTML = QUICK_BRANDS.map((b, i) => `
      <a href="${esc(b.url)}" target="_blank" rel="noopener" class="brand-quick-card">
        <div class="bq-top">
          <span>0${i + 1}</span>
          <span class="bq-pill">${esc(b.tag)}</span>
        </div>
        <div>
          <div class="bq-name">${esc(b.name)}</div>
          <div class="bq-drv">${esc(b.driver)} ↗</div>
        </div>
      </a>
    `).join('');
  }

  // ==================== VIEW 6: LIVE DESKTOP V1.2 MINIATURE PREVIEW ====================
  function renderDownloadMockup() {
    const body = document.getElementById('dkMockupBody');
    if (!body) return;
    const find = (pred) => appState.catalog.find(pred);
    const items = [
      find(i => i.model === 'PRO X SUPERLIGHT 2') || find(i => i.kind === 'mouse'),
      find(i => i.model === '60HE+') || find(i => i.model === '80HE') || find(i => i.kind === 'keyboard'),
      find(i => i.model === 'PRO X 2 LIGHTSPEED') || find(i => i.kind === 'headset'),
      find(i => i.model === 'Scarlett 2i2 4th Gen') || find(i => i.model === 'SM7B') || find(i => i.kind === 'soundcard'),
    ].filter(Boolean);

    if (!items.length) return;
    const cur = items[appState.mockupIdx % items.length];
    const cu = imgUrlsForItem(cur);
    const cdrv = getDriverMeta(cur);

    body.innerHTML = `
      <div class="dk-hero-card">
        <div>
          <div class="dk-hero-badges">
            <span class="dk-badge online">● 在线</span>
            <span class="dk-badge">${esc(KIND_LABELS[cur.kind])}</span>
          </div>
          <div class="dk-hero-brand">${esc(cur.brand)} / ${esc(cdrv.name)}</div>
          <div class="dk-hero-model">${esc(cur.model)}</div>
          <div class="dk-hero-btns">
            <span class="dk-btn-main">${cdrv.type === 'web' ? '打开网页驱动 ↗' : '启动客户端 ↗'}</span>
            <span class="dk-btn-sec">官方支持</span>
            <span class="dk-btn-sec">设备设置</span>
          </div>
        </div>
        <div class="dk-hero-img">
          <img src="${esc(cu.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(cu.fallback)}';}" alt="${esc(cur.model)}" />
        </div>
      </div>

      <div class="dk-dock-grid">
        ${items.map((it, idx) => {
          const u = imgUrlsForItem(it);
          return `
            <div class="dk-dock-item ${idx === appState.mockupIdx ? 'active' : ''}" data-dk-idx="${idx}">
              <div class="dk-dock-kind">${esc(it.brand)} · ${esc(KIND_LABELS[it.kind])}</div>
              <div class="dk-dock-thumb">
                <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(it.model)}" />
              </div>
              <div class="dk-dock-name">${esc(it.model)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    body.querySelectorAll('[data-dk-idx]').forEach(el => {
      el.onclick = () => {
        appState.mockupIdx = Number(el.dataset.dkIdx);
        renderDownloadMockup();
      };
    });
  }

  // ==================== VIEW 2: GEAR LIBRARY + DRAGGABLE SIDEBAR ====================
  function updateLoadoutBadge() {
    const b = document.getElementById('loadoutCountBadge');
    if (b) {
      b.textContent = String(appState.pickedSlugs.length);
      b.classList.toggle('has-items', appState.pickedSlugs.length > 0);
    }
  }

  function togglePickSlug(slug, modelName) {
    const idx = appState.pickedSlugs.indexOf(slug);
    if (idx >= 0) {
      appState.pickedSlugs.splice(idx, 1);
      showToast(`已从桌搭名片移除「${modelName}」`);
    } else {
      if (appState.pickedSlugs.length >= 6) {
        showToast('单张名片最多精选 6 件核心外设');
        return;
      }
      appState.pickedSlugs.push(slug);
      showToast(`已加入「${modelName}」到在线桌搭名片`);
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

    if (statsMeta) {
      const brands = new Set(appState.catalog.map(i => i.brandId || i.brand)).size;
      statsMeta.textContent = `${appState.catalog.length} 个型号 · ${brands} 个品牌 · 9 大核心品类`;
    }

    if (meta) {
      meta.innerHTML = isKindOrderCustom()
        ? `<button type="button" class="kind-reset-btn" id="webKindResetBtn">重置</button>`
        : `<span style="font-size:10.5px;opacity:.75">可拖拽</span>`;
      const resetBtn = document.getElementById('webKindResetBtn');
      if (resetBtn) {
        resetBtn.onclick = () => {
          resetWebKinds();
          renderKindRail();
          showToast('已恢复默认顺序（鼠标 → 键盘 → 耳机…）');
        };
      }
    }

    rail.innerHTML = `
      <button type="button" class="kind-pill ${appState.kind === 'all' ? 'active' : ''}" data-kind="all">
        <span class="kind-left">全部外设</span>
        <span class="cnt">${counts.all}</span>
      </button>
      ${KIND_ORDER.map(k => `
        <button type="button" class="kind-pill ${appState.kind === k ? 'active' : ''}" data-kind="${k}" draggable="true" title="点击筛选 · 拖拽调整顺序">
          <span class="kind-left">
            <span class="kind-grip" aria-hidden="true">⋮⋮</span>
            <span>${KIND_LABELS[k]}</span>
          </span>
          <span class="cnt">${counts[k]}</span>
        </button>
      `).join('')}
    `;

    let draggingKind = null;
    rail.querySelectorAll('[data-kind]').forEach(btn => {
      btn.onclick = () => {
        appState.kind = btn.dataset.kind;
        appState.pageSize = 32;
        renderKindRail();
        renderGearGrid();
      };
      if (btn.dataset.kind !== 'all') {
        btn.addEventListener('dragstart', (e) => {
          draggingKind = btn.dataset.kind;
          btn.classList.add('is-dragging');
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', draggingKind);
        });
        btn.addEventListener('dragover', (e) => {
          if (!draggingKind || draggingKind === btn.dataset.kind) return;
          e.preventDefault();
          const rect = btn.getBoundingClientRect();
          const after = (e.clientY - rect.top) > rect.height / 2;
          btn.classList.toggle('drag-over-after', after);
          btn.classList.toggle('drag-over-before', !after);
        });
        btn.addEventListener('dragleave', () => {
          btn.classList.remove('drag-over-before', 'drag-over-after');
        });
        btn.addEventListener('drop', (e) => {
          if (!draggingKind || draggingKind === btn.dataset.kind) return;
          e.preventDefault();
          const rect = btn.getBoundingClientRect();
          const after = (e.clientY - rect.top) > rect.height / 2;
          if (reorderWebKinds(draggingKind, btn.dataset.kind, after)) {
            renderKindRail();
            showToast('已更新品类排列顺序');
          }
        });
        btn.addEventListener('dragend', () => {
          draggingKind = null;
          rail.querySelectorAll('.kind-pill').forEach(p => p.classList.remove('is-dragging', 'drag-over-before', 'drag-over-after'));
        });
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
      grid.innerHTML = `<div class="loading-box">未找到匹配的外设型号，试试换个关键词或清空筛选条件。</div>`;
      if (moreBar) moreBar.style.display = 'none';
      return;
    }

    const slice = list.slice(0, appState.pageSize);
    grid.innerHTML = slice.map((item, idx) => {
      const u = imgUrlsForItem(item);
      const drv = getDriverMeta(item);
      const picked = appState.pickedSlugs.includes(u.slug);
      const dots = (item.colors || ['#18181B', '#F4F4F5']).slice(0, 4).map(c => `<i style="background:${esc(c)}"></i>`).join('');
      return `
        <article class="gear-card ${picked ? 'picked' : ''}" data-card-idx="${idx}">
          <div class="gear-thumb">
            <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(item.model)}" loading="lazy" />
            <button type="button" class="pick-fab ${picked ? 'active' : ''}" data-pick-slug="${esc(u.slug)}" data-pick-name="${esc(item.model)}" title="${picked ? '从桌搭名片移除' : '加入在线桌搭名片'}">${picked ? '✓' : '＋'}</button>
          </div>
          <div class="gear-brand-row">
            <span>${esc(item.brand || '')}</span>
            <span class="color-dots">${dots}</span>
          </div>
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
        togglePickSlug(btn.dataset.pickSlug, btn.dataset.pickName);
      };
    });
    grid.querySelectorAll('[data-card-idx]').forEach(card => {
      card.onclick = () => {
        const item = slice[Number(card.dataset.cardIdx)];
        if (item) openDetailDrawer(item);
      };
    });

    const rem = list.length - slice.length;
    if (moreBar && moreInfo) {
      if (rem > 0) {
        moreBar.style.display = 'flex';
        moreInfo.textContent = `已展示 ${slice.length} / ${list.length} 款`;
      } else {
        moreBar.style.display = 'none';
      }
    }
  }

  // ==================== DETAIL DRAWER ====================
  function openDetailDrawer(item) {
    const bd = document.getElementById('detailBackdrop');
    const drawer = document.getElementById('detailDrawer');
    if (!bd || !drawer) return;
    const u = imgUrlsForItem(item);
    const drv = getDriverMeta(item);
    const picked = appState.pickedSlugs.includes(u.slug);

    drawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
        <div>
          <span style="font-size:12px;color:var(--ink-3)">${esc(item.brand)} · ${esc(KIND_LABELS[item.kind])}</span>
          <h2 style="margin:4px 0 0;font-size:24px;font-weight:900;letter-spacing:-0.025em">${esc(item.model)}</h2>
          ${item.alias ? `<div style="margin-top:4px;font-size:12px;color:var(--ink-3)">玩家别称：${esc(item.alias)}</div>` : ''}
        </div>
        <button type="button" class="theme-btn" id="closeDrawerBtn">×</button>
      </div>

      <div class="drawer-stage">
        <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(item.model)}" />
      </div>

      <p style="margin:0 0 18px;font-size:13.5px;color:var(--ink-2);line-height:1.65">${esc(item.tags || 'K ONE 官方云端定稿素材')}</p>

      <div style="padding:14px 16px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--border);margin-bottom:16px">
        <div style="font-size:11.5px;color:var(--ink-3)">官方驱动直达</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px">
          <strong style="font-size:14.5px">${esc(drv.name)}</strong>
          ${drv.url
            ? `<a href="${esc(drv.url)}" target="_blank" rel="noopener" class="btn btn-accent btn-sm">${esc(drv.label)}</a>`
            : `<span style="font-size:12px;color:var(--ink-3)">物理免驱</span>`
          }
        </div>
      </div>

      <div style="display:flex;gap:10px">
        <button type="button" class="btn ${picked ? 'btn-outline' : 'btn-primary'} btn-md" style="flex:1" id="drawerPickBtn">
          ${picked ? '✓ 已加入桌搭名片（点击移除）' : '＋ 加入我的在线桌搭名片'}
        </button>
      </div>
    `;

    bd.classList.add('open');
    bd.setAttribute('aria-hidden', 'false');
    document.getElementById('closeDrawerBtn').onclick = () => closeDetailDrawer();
    document.getElementById('drawerPickBtn').onclick = () => {
      togglePickSlug(u.slug, item.model);
      openDetailDrawer(item);
    };
  }

  function closeDetailDrawer() {
    const bd = document.getElementById('detailBackdrop');
    if (bd) {
      bd.classList.remove('open');
      bd.setAttribute('aria-hidden', 'true');
    }
  }

  // ==================== CTRL+K GLOBAL COMMAND PALETTE ====================
  function openCmdModal() {
    const bd = document.getElementById('cmdBackdrop');
    const input = document.getElementById('cmdInput');
    if (!bd || !input) return;
    bd.classList.add('open');
    bd.setAttribute('aria-hidden', 'false');
    input.value = '';
    renderCmdResults('');
    setTimeout(() => input.focus(), 20);
  }

  function closeCmdModal() {
    const bd = document.getElementById('cmdBackdrop');
    if (!bd) return;
    bd.classList.remove('open');
    bd.setAttribute('aria-hidden', 'true');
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
      box.innerHTML = `<div style="padding:26px;text-align:center;font-size:13px;color:var(--ink-3)">未找到匹配外设，试试搜索品牌或简化型号</div>`;
      return;
    }

    box.innerHTML = matches.map((it, idx) => {
      const u = imgUrlsForItem(it);
      const drv = getDriverMeta(it);
      return `
        <button type="button" class="cmd-item" data-cmd-idx="${idx}">
          <div class="cmd-item-left">
            <div class="cmd-thumb">
              <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="" />
            </div>
            <div>
              <div class="cmd-title">${esc(it.model)}</div>
              <div class="cmd-sub">${esc(it.brand)} · ${esc(KIND_LABELS[it.kind])}</div>
            </div>
          </div>
          <span class="drv-btn ${drv.type === 'web' ? 'is-web' : ''}">${esc(drv.label)}</span>
        </button>
      `;
    }).join('');

    box.querySelectorAll('[data-cmd-idx]').forEach(btn => {
      btn.onclick = () => {
        const item = matches[Number(btn.dataset.cmdIdx)];
        closeCmdModal();
        if (item) openDetailDrawer(item);
      };
    });
  }

  // ==================== VIEW 3: 8-GAME CM/360° CONVERTER ====================
  function renderConverter() {
    const root = document.getElementById('converterRoot');
    if (!root) return;
    const g = GAMES.find(x => x.id === appState.gameId) || GAMES[0];
    const cm = computeCm360(g, appState.dpi, appState.sens);
    const edpi = Math.round(appState.dpi * appState.sens);
    const tier = cm < 25 ? '手腕流 · 高敏' : (cm <= 42 ? '均衡流 · 主流竞技' : (cm <= 60 ? '手臂流 · 精准控枪' : '超低敏 · 极稳定位'));

    root.innerHTML = `
      <div class="conv-panel">
        <div class="conv-hero-metrics">
          <div class="conv-metric">
            <span>等效 eDPI</span>
            <strong>${edpi}</strong>
          </div>
          <div class="conv-metric">
            <span>360° 移动距离</span>
            <strong style="color:var(--accent)">${cm.toFixed(1)} <small style="font-size:15px">cm</small></strong>
          </div>
          <div class="conv-tier">${tier}</div>
        </div>

        <div class="f-group">
          <label>当前主玩游戏</label>
          <select id="cvGame">
            ${GAMES.map(x => `<option value="${x.id}" ${x.id === appState.gameId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}
          </select>
        </div>

        <div class="field-row-2">
          <div class="f-group">
            <label>鼠标 DPI</label>
            <input type="number" id="cvDpi" min="100" max="30000" step="50" value="${appState.dpi}" />
            <div class="mini-chips">
              ${[400, 800, 1600, 3200].map(v => `<button type="button" class="mini-chip ${appState.dpi === v ? 'active' : ''}" data-cdpi="${v}">${v}</button>`).join('')}
            </div>
          </div>
          <div class="f-group">
            <label>游戏内灵敏度</label>
            <input type="number" id="cvSens" min="0.01" max="100" step="0.01" value="${appState.sens}" />
            <div class="mini-chips">
              ${(g.id === 'valorant' ? [0.25, 0.35, 0.45] : (g.id === 'pubg' ? [35, 42, 50] : [0.8, 1.2, 1.8])).map(v => `<button type="button" class="mini-chip" data-csens="${v}">${v}</button>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="conv-results">
        <div class="conv-res-head">
          <span>8 款热门射击游戏 1:1 等效换算</span>
          <label style="font-size:12px;color:var(--ink-3);font-weight:500">
            目标 DPI <input type="number" id="cvTargetDpi" value="${appState.targetDpi}" style="width:74px;height:28px;border-radius:7px;border:1px solid var(--border-strong);background:var(--bg-card);color:var(--ink);padding:0 7px;font-family:var(--font-mono)" />
          </label>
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

    document.getElementById('cvGame').onchange = (e) => { appState.gameId = e.target.value; renderConverter(); if (appState.route === 'studio') renderWebPoster(); };
    document.getElementById('cvDpi').oninput = (e) => {
      const v = Number(e.target.value);
      if (v >= 100) { appState.dpi = v; appState.targetDpi = v; renderConverter(); }
    };
    document.getElementById('cvSens').oninput = (e) => {
      const v = Number(e.target.value);
      if (v > 0) { appState.sens = v; renderConverter(); }
    };
    document.getElementById('cvTargetDpi').oninput = (e) => {
      const v = Number(e.target.value);
      if (v >= 100) { appState.targetDpi = v; renderConverter(); }
    };
    root.querySelectorAll('[data-cdpi]').forEach(b => b.onclick = () => {
      appState.dpi = Number(b.dataset.cdpi);
      appState.targetDpi = appState.dpi;
      renderConverter();
    });
    root.querySelectorAll('[data-csens]').forEach(b => b.onclick = () => {
      appState.sens = Number(b.dataset.csens);
      renderConverter();
    });
    root.querySelectorAll('[data-copy-sens]').forEach(b => b.onclick = () => {
      navigator.clipboard?.writeText(b.dataset.copySens);
      showToast(`已复制 ${b.dataset.copyGame} 等效灵敏度：${b.dataset.copySens}`);
    });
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
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function getPickedItems() {
    const bySlug = new Map(appState.catalog.map(i => [computeSlug(i.brandId, i.model), i]));
    const picked = appState.pickedSlugs.map(s => bySlug.get(s)).filter(Boolean);
    if (picked.length > 0) return picked;
    return [
      appState.catalog.find(i => i.model === 'PRO X SUPERLIGHT 2'),
      appState.catalog.find(i => i.model === '60HE+'),
      appState.catalog.find(i => i.model === 'PRO X 2 LIGHTSPEED'),
      appState.catalog.find(i => i.model === 'XL2566X+'),
    ].filter(Boolean);
  }

  async function renderWebPoster() {
    const canvas = document.getElementById('webPosterCanvas');
    const controls = document.getElementById('webPosterControls');
    if (!canvas || !controls) return;

    const items = getPickedItems();
    controls.innerHTML = `
      <div>
        <strong style="font-size:14px">已选装备 (${items.length}/6)</strong>
        <p style="margin:4px 0 10px;font-size:12px;color:var(--ink-3)">在「外设库」点卡片右上角「＋」可自由增减同款装备</p>
        <div class="picked-list">
          ${items.map(it => {
            const s = computeSlug(it.brandId, it.model);
            return `<span class="picked-tag">${esc(it.model)} ${appState.pickedSlugs.includes(s) ? `<button type="button" data-rm-slug="${esc(s)}">×</button>` : ''}</span>`;
          }).join('')}
        </div>
      </div>

      <div class="field-row-2">
        <div class="f-group">
          <label>主标题</label>
          <input type="text" id="wpTitle" value="${esc(appState.cardTitle)}" />
        </div>
        <div class="f-group">
          <label>你的署名 / 抖音号</label>
          <input type="text" id="wpHandle" value="${esc(appState.playerHandle)}" />
        </div>
      </div>

      <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink-2);cursor:pointer">
        <input type="checkbox" id="wpShowSens" ${appState.showSensOnCard ? 'checked' : ''} />
        <span>在顶部附带灵敏度参数条（DPI / eDPI / cm/360°）</span>
      </label>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
        <button type="button" class="btn btn-accent btn-md" style="flex:1" id="wpDownloadBtn">保存 1620×2160 高清 PNG</button>
        <button type="button" class="btn btn-outline btn-md" id="wpGoPickBtn">去外设库选装备</button>
      </div>
    `;

    controls.querySelectorAll('[data-rm-slug]').forEach(b => {
      b.onclick = () => {
        appState.pickedSlugs = appState.pickedSlugs.filter(x => x !== b.dataset.rmSlug);
        updateLoadoutBadge();
        renderGearGrid();
        renderWebPoster();
      };
    });
    document.getElementById('wpTitle').oninput = (e) => { appState.cardTitle = e.target.value; drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpHandle').oninput = (e) => { appState.playerHandle = e.target.value; drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpShowSens').onchange = (e) => { appState.showSensOnCard = e.target.checked; drawWebPosterCanvas(canvas, items); };
    document.getElementById('wpGoPickBtn').onclick = () => navigateTo('library');
    document.getElementById('wpDownloadBtn').onclick = () => {
      try {
        const a = document.createElement('a');
        a.download = `K-ONE-DeskCard-${new Date().toISOString().slice(0, 10)}.png`;
        a.href = canvas.toDataURL('image/png', 1.0);
        a.click();
        showToast('已开始下载 3:4 超清桌搭名片');
      } catch (_) {
        showToast('导出失败，请重试');
      }
    };

    await drawWebPosterCanvas(canvas, items);
  }

  async function drawWebPosterCanvas(canvas, items) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const isLight = document.documentElement.getAttribute('data-theme') !== 'dark';

    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    if (isLight) {
      bgGrad.addColorStop(0, '#F8F9FC');
      bgGrad.addColorStop(0.55, '#EFF3FA');
      bgGrad.addColorStop(1, '#E6EDF8');
    } else {
      bgGrad.addColorStop(0, '#090D16');
      bgGrad.addColorStop(0.5, '#111A2D');
      bgGrad.addColorStop(1, '#080C15');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const accent = isLight ? '#2563EB' : '#4F8CFF';
    const ink1 = isLight ? '#0E131B' : '#F4F7FC';
    const ink2 = isLight ? '#525E70' : '#9AA6BA';
    const cardBg = isLight ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.06)';
    const cardStroke = isLight ? 'rgba(15,23,42,0.09)' : 'rgba(255,255,255,0.14)';

    const pad = 82;
    ctx.fillStyle = accent;
    ctx.font = '800 32px Inter, sans-serif';
    ctx.fillText('K ONE  ·  外设工作台', pad, 108);

    ctx.textAlign = 'right';
    ctx.fillStyle = ink2;
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText(new Date().toISOString().slice(0, 10).replace(/-/g, '.'), W - pad, 108);
    ctx.textAlign = 'left';

    ctx.fillStyle = ink1;
    ctx.font = '900 84px Inter, "Noto Sans SC", sans-serif';
    ctx.fillText((appState.cardTitle || 'MY DESK SETUP').slice(0, 18), pad, 212);

    let gridTop = 272;
    if (appState.showSensOnCard) {
      const g = GAMES.find(x => x.id === appState.gameId) || GAMES[0];
      const cm = computeCm360(g, appState.dpi, appState.sens);
      const edpi = Math.round(appState.dpi * appState.sens);
      roundRect(ctx, pad, 256, W - pad * 2, 92, 22);
      ctx.fillStyle = cardBg;
      ctx.fill();
      ctx.strokeStyle = cardStroke;
      ctx.lineWidth = 2;
      ctx.stroke();

      const cells = [
        ['主玩游戏', g.short],
        ['DPI', String(appState.dpi)],
        ['灵敏度', String(appState.sens)],
        ['eDPI', String(edpi)],
        ['cm / 360°', `${cm.toFixed(1)} cm`],
      ];
      const cw = (W - pad * 2) / cells.length;
      cells.forEach(([k, v], i) => {
        const cx = pad + i * cw + 26;
        ctx.fillStyle = ink2;
        ctx.font = '600 20px "Noto Sans SC", sans-serif';
        ctx.fillText(k, cx, 290);
        ctx.fillStyle = i === 4 ? accent : ink1;
        ctx.font = '800 28px "JetBrains Mono", "Noto Sans SC", sans-serif';
        ctx.fillText(v, cx, 330);
      });
      gridTop = 382;
    }

    const cols = items.length <= 2 ? 1 : 2;
    const rows = Math.max(1, Math.ceil(items.length / cols));
    const gap = 28;
    const availH = H - gridTop - 165;
    const cardW = (W - pad * 2 - gap * (cols - 1)) / cols;
    const cardH = (availH - gap * (rows - 1)) / rows;

    const loaded = await Promise.all(items.map(it => {
      const u = imgUrlsForItem(it);
      return loadCorsImage(u.primary, u.fallback);
    }));

    items.forEach((it, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      const x = pad + c * (cardW + gap);
      const y = gridTop + r * (cardH + gap);

      roundRect(ctx, x, y, cardW, cardH, 30);
      ctx.fillStyle = cardBg;
      ctx.fill();
      ctx.strokeStyle = idx === 0 ? accent : cardStroke;
      ctx.lineWidth = idx === 0 ? 2.5 : 2;
      ctx.stroke();

      ctx.fillStyle = ink2;
      ctx.font = '700 22px "Noto Sans SC", sans-serif';
      ctx.fillText(`${KIND_LABELS[it.kind]}  ·  ${it.brand}`, x + 32, y + 48);

      const img = loaded[idx];
      if (img) {
        const boxW = cardW - 76;
        const boxH = cardH - 178;
        const scale = Math.min(boxW / img.width, boxH / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.save();
        ctx.shadowColor = isLight ? 'rgba(15,23,42,0.16)' : 'rgba(0,0,0,0.52)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 14;
        ctx.drawImage(img, x + (cardW - dw) / 2, y + 64 + (boxH - dh) / 2, dw, dh);
        ctx.restore();
      }

      ctx.fillStyle = ink1;
      ctx.font = '800 34px Inter, "Noto Sans SC", sans-serif';
      ctx.fillText(it.model.length > 18 ? it.model.slice(0, 17) + '…' : it.model, x + 32, y + cardH - 58);

      ctx.fillStyle = ink2;
      ctx.font = '500 21px "Noto Sans SC", sans-serif';
      const sub = (it.tags || '').slice(0, 26);
      ctx.fillText(sub, x + 32, y + cardH - 24);
    });

    ctx.fillStyle = ink1;
    ctx.font = '700 30px "Noto Sans SC", sans-serif';
    ctx.fillText(appState.playerHandle || '@K ONE 外设玩家', pad, H - 72);

    ctx.textAlign = 'right';
    ctx.fillStyle = ink2;
    ctx.font = '600 22px Inter, "Noto Sans SC", sans-serif';
    ctx.fillText('K ONE 外设工作台 · 所有外设，一个入口', W - pad, H - 72);
    ctx.textAlign = 'left';
  }

  // ==================== LIQUID GLASS & WALLPAPER STYLE ENGINE (MATCHING K ONE DESKTOP!) ====================
  const WEB_WALLPAPERS = [
    { id: 'cobalt', name: '液态钴蓝', img: './wallpapers/cobalt.jpg', theme: 'light', dot: 'linear-gradient(135deg,#2563EB,#93C5FD)' },
    { id: 'silk', name: '银翼丝绸', img: './wallpapers/silk.jpg', theme: 'light', dot: 'linear-gradient(135deg,#E2E8F0,#A78BFA)' },
    { id: 'aurora', name: '极光曜黑', img: './wallpapers/aurora.jpg', theme: 'dark', dot: 'linear-gradient(135deg,#0B1120,#4F8CFF)' },
    { id: 'anime-cyber', name: '二次元暮光', img: './wallpapers/anime-cyber.jpg', theme: 'dark', dot: 'linear-gradient(135deg,#3B2F7A,#F472B6)' },
    { id: 'esports-lime', name: '机甲电竞', img: './wallpapers/esports-lime.jpg', theme: 'dark', dot: 'linear-gradient(135deg,#0B1116,#38BDF8)' },
    { id: 'sunset', name: '日落氛围', img: './wallpapers/sunset.jpg', theme: 'dark', dot: 'linear-gradient(135deg,#9333EA,#FB923C)' },
    { id: 'anime-sky', name: '二次元晴空', img: './wallpapers/anime-sky.jpg', theme: 'light', dot: 'linear-gradient(135deg,#0284C7,#FDE68A)' },
    { id: 'minimal', name: '极简陶瓷', img: '', theme: 'light', dot: 'linear-gradient(135deg,#F8F9FB,#E2E8F0)' },
  ];

  function getWebBackdropCfg() {
    const mode = localStorage.getItem('kone_web_backdrop_v21') || 'cobalt';
    const frost = Number(localStorage.getItem('kone_web_frost_v21'));
    const blur = Number(localStorage.getItem('kone_web_blur_v21'));
    return {
      mode,
      frost: Number.isFinite(frost) && frost >= 30 && frost <= 88 ? frost : 62,
      blur: Number.isFinite(blur) && blur >= 0 && blur <= 24 ? blur : 5,
      custom: localStorage.getItem('kone_web_custom_wp') || '',
    };
  }

  function applyWebBackdrop() {
    const cfg = getWebBackdropCfg();
    let mode = cfg.mode;
    if (mode === 'custom' && !cfg.custom) mode = 'cobalt';
    document.documentElement.setAttribute('data-backdrop', mode);
    document.documentElement.style.setProperty('--glass-frost', (cfg.frost / 100).toFixed(2));
    document.documentElement.style.setProperty('--wp-blur', `${cfg.blur}px`);

    const layer = document.getElementById('webBgLayer');
    if (layer) {
      if (mode === 'custom' && cfg.custom) {
        layer.style.backgroundImage = `url("${cfg.custom}")`;
      } else {
        const p = WEB_WALLPAPERS.find(x => x.id === mode);
        layer.style.backgroundImage = (p && p.img) ? `url("${p.img}")` : 'none';
      }
    }
    const lbl = document.getElementById('wpCurrentLabel');
    if (lbl) lbl.textContent = mode === 'custom' ? '自定义壁纸' : (WEB_WALLPAPERS.find(x => x.id === mode)?.name || '液态钴蓝');
    const clearBtn = document.getElementById('wpClearCustomBtn');
    if (clearBtn) clearBtn.style.display = cfg.custom ? 'inline-flex' : 'none';
    const fs = document.getElementById('wpFrostSlider');
    const fv = document.getElementById('wpFrostVal');
    if (fs && fv) { fs.value = String(cfg.frost); fv.textContent = `${cfg.frost}%`; }
    const bs = document.getElementById('wpBlurSlider');
    const bv = document.getElementById('wpBlurVal');
    if (bs && bv) { bs.value = String(cfg.blur); bv.textContent = `${cfg.blur}px`; }
  }

  function renderWebWpPopover() {
    const grid = document.getElementById('wpThumbGrid');
    if (!grid) return;
    const cfg = getWebBackdropCfg();
    const list = cfg.custom
      ? [{ id: 'custom', name: '我的壁纸', img: cfg.custom, dot: '' }, ...WEB_WALLPAPERS]
      : WEB_WALLPAPERS;
    grid.innerHTML = list.map(p => `
      <button type="button" class="wp-thumb ${cfg.mode === p.id ? 'active' : ''}" data-wp-id="${esc(p.id)}" style="background-image:${p.img ? `url('${p.img}')` : p.dot}">
        <span class="wp-thumb-label">${esc(p.name)}</span>
        <span class="wp-thumb-check">✓</span>
      </button>
    `).join('');
    grid.querySelectorAll('[data-wp-id]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.wpId;
        localStorage.setItem('kone_web_backdrop_v21', id);
        const preset = WEB_WALLPAPERS.find(x => x.id === id);
        if (preset && preset.theme) applyTheme(preset.theme);
        applyWebBackdrop();
        renderWebWpPopover();
        showToast(`已切换外观：${preset ? preset.name : '我的壁纸'}`);
      };
    });
  }

  // ==================== INIT & EVENT BINDING ====================
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('kone_web_theme_v2', t); } catch (_) {}
    const icon = document.getElementById('themeIcon');
    if (icon) icon.textContent = t === 'dark' ? '☀' : '☾';
    if (appState.route === 'studio') renderWebPoster();
  }

  async function init() {
    const savedTheme = localStorage.getItem('kone_web_theme_v2') || 'light';
    applyTheme(savedTheme);
    applyWebBackdrop();

    // Wallpaper & Liquid Glass Popover wiring
    const wpBtn = document.getElementById('wpToggleBtn');
    const wpPop = document.getElementById('wpPopover');
    if (wpBtn && wpPop) {
      wpBtn.onclick = (e) => {
        e.stopPropagation();
        const open = !wpPop.classList.contains('open');
        if (open) renderWebWpPopover();
        wpPop.classList.toggle('open', open);
        wpPop.setAttribute('aria-hidden', open ? 'false' : 'true');
      };
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#wpMenuWrap')) {
          wpPop.classList.remove('open');
          wpPop.setAttribute('aria-hidden', 'true');
        }
      });
    }
    const frostSl = document.getElementById('wpFrostSlider');
    if (frostSl) {
      frostSl.oninput = (e) => {
        localStorage.setItem('kone_web_frost_v21', String(e.target.value));
        applyWebBackdrop();
      };
    }
    const blurSl = document.getElementById('wpBlurSlider');
    if (blurSl) {
      blurSl.oninput = (e) => {
        localStorage.setItem('kone_web_blur_v21', String(e.target.value));
        applyWebBackdrop();
      };
    }
    const wpFile = document.getElementById('wpFileInput');
    if (wpFile) {
      wpFile.onchange = (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            localStorage.setItem('kone_web_custom_wp', String(r.result || ''));
            localStorage.setItem('kone_web_backdrop_v21', 'custom');
            applyWebBackdrop();
            renderWebWpPopover();
            showToast('已导入并应用你的专属毛玻璃底图');
          } catch (_) {
            showToast('图片文件偏大，请换一张小于 2MB 的图片');
          }
        };
        r.readAsDataURL(f);
      };
    }
    const wpClear = document.getElementById('wpClearCustomBtn');
    if (wpClear) {
      wpClear.onclick = () => {
        localStorage.removeItem('kone_web_custom_wp');
        localStorage.setItem('kone_web_backdrop_v21', 'cobalt');
        applyWebBackdrop();
        renderWebWpPopover();
        showToast('已清除自定义壁纸');
      };
    }

    document.getElementById('themeBtn').onclick = () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    };

    // Route links
    document.querySelectorAll('[data-route]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(el.dataset.route);
      });
    });

    document.querySelectorAll('[data-jump-kind]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        appState.kind = el.dataset.jumpKind;
        appState.query = '';
        const inp = document.getElementById('libSearchInput');
        if (inp) inp.value = '';
        renderKindRail();
        renderGearGrid();
        navigateTo('library');
      });
    });

    document.getElementById('heroGoLibraryBtn').onclick = () => navigateTo('library');

    // Download page SmartScreen toggle
    const ssBtn = document.getElementById('dlSmartScreenToggle');
    const ssBox = document.getElementById('dlSmartScreenBox');
    if (ssBtn && ssBox) {
      ssBtn.onclick = () => {
        ssBox.style.display = ssBox.style.display === 'none' ? 'block' : 'none';
      };
    }

    // Ctrl+K Global Command Search
    document.getElementById('cmdOpenBtn').onclick = openCmdModal;
    document.getElementById('cmdBackdrop').onclick = (e) => {
      if (e.target.id === 'cmdBackdrop') closeCmdModal();
    };
    document.getElementById('cmdInput').oninput = (e) => renderCmdResults(e.target.value);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCmdModal();
      } else if (e.key === 'Escape') {
        closeCmdModal();
        closeDetailDrawer();
      }
    });

    // Library controls
    const libInput = document.getElementById('libSearchInput');
    const libClear = document.getElementById('libClearBtn');
    libInput.oninput = (e) => {
      appState.query = e.target.value;
      appState.pageSize = 32;
      if (libClear) libClear.style.display = appState.query ? 'inline-block' : 'none';
      renderGearGrid();
    };
    if (libClear) {
      libClear.onclick = () => {
        appState.query = '';
        libInput.value = '';
        libClear.style.display = 'none';
        renderGearGrid();
      };
    }
    document.querySelectorAll('[data-lib-hot]').forEach(btn => {
      btn.onclick = () => {
        appState.kind = 'all';
        appState.query = btn.dataset.libHot;
        libInput.value = appState.query;
        if (libClear) libClear.style.display = 'inline-block';
        renderKindRail();
        renderGearGrid();
      };
    });
    document.getElementById('libDriverFilter').onchange = (e) => { appState.driverFilter = e.target.value; appState.pageSize = 32; renderGearGrid(); };
    document.getElementById('libSortSelect').onchange = (e) => { appState.sort = e.target.value; renderGearGrid(); };
    document.getElementById('loadMoreBtn').onclick = () => { appState.pageSize += 32; renderGearGrid(); };
    document.getElementById('detailBackdrop').onclick = (e) => { if (e.target.id === 'detailBackdrop') closeDetailDrawer(); };

    window.addEventListener('hashchange', () => {
      const h = location.hash.replace(/^#/, '');
      if (VALID_VIEWS.includes(h) && h !== appState.route) navigateTo(h, false);
    });

    renderHomeQuickBrands();
    renderConverter();

    // Respect initial URL hash (#download, #library, etc.)
    const initHash = location.hash.replace(/^#/, '');
    if (VALID_VIEWS.includes(initHash)) navigateTo(initHash, false);

    const ok = await loadCloudCatalog();
    if (!ok) {
      const grid = document.getElementById('gearGrid');
      if (grid) grid.innerHTML = `<div class="loading-box">云端素材库连接超时，请刷新页面重试。</div>`;
      return;
    }

    renderHeroDemo();
    renderKindRail();
    renderGearGrid();
    renderDownloadMockup();
    if (appState.route === 'studio') renderWebPoster();
  }

  init();
})();
