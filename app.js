// K ONE Web V1 · Player-First Cloud Gear Hub + Official Driver Portal + cm/360° Converter + Online 3:4 Setup Card
// 100% Unified with K ONE Desktop Cloud Fixed Asset Database (change CDN_PRIMARY once when migrating to Aliyun OSS / Tencent COS!)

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
    mouse: '鼠标', mousepad: '鼠标垫', keyboard: '键盘', headset: '耳机',
    monitor: '显示器', soundcard: '声卡', microphone: '麦克风', speaker: '音箱', controller: '手柄',
  };

  // Unified Official Brand Driver Directory (China-first + Global Official)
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
    iqunix: { driver: 'IQUNIX 网页驱动', web: 'https://ez.iqunix.com/', support: 'https://iqunix.com/pages/downloads' },
    melgeek: { driver: 'Hive 网页驱动', web: 'https://hive.melgeek.com/', support: 'https://www.melgeek.com/pages/download' },
    drunkdeer: { driver: 'Antler 网页驱动', web: 'https://drunkdeer-antler.com/', support: 'https://drunkdeer.com/pages/download' },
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
    hm_xu: { driver: 'HM 网页驱动', web: 'https://hub.hmxu.com/', support: 'https://hub.hmxu.com/' },
    irok: { driver: 'IROK Web', web: 'https://hub.irok.cn/', support: 'https://www.irok.cn/' },
    everglide: { driver: '江湾网页驱动', web: 'https://hub.everglide.cn/', support: 'https://hub.everglide.cn/' },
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

  const appState = {
    catalog: [],
    imageSlugs: new Set(),
    activeCdn: CDN_PRIMARY,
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
    el._t = setTimeout(() => el.classList.remove('show'), 2400);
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
    if (item.kind === 'mousepad') return { type: 'passive', label: '物理免驱', url: '' };
    const b = BRAND_DRIVERS[item.brandId];
    if (b && b.web && item.kind !== 'headset' && item.kind !== 'monitor') {
      return { type: 'web', label: '⚡ 网页驱动 ↗', url: b.web, name: b.driver };
    }
    if (b && b.support) {
      return { type: item.kind === 'monitor' ? 'passive' : 'client', label: `↓ ${b.driver} ↗`, url: b.support, name: b.driver };
    }
    if (item.kind === 'monitor') return { type: 'passive', label: 'OSD 免驱', url: '' };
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

  function renderHeroShowcase() {
    const grid = document.getElementById('heroShowcaseGrid');
    if (!grid || !appState.catalog.length) return;
    const picks = [
      appState.catalog.find(i => i.model === 'PRO X SUPERLIGHT 2'),
      appState.catalog.find(i => i.model === '80HE'),
      appState.catalog.find(i => i.model === 'PRO X 2 LIGHTSPEED'),
      appState.catalog.find(i => i.model === 'Scarlett 2i2 4th Gen'),
    ].filter(Boolean);

    grid.innerHTML = picks.map(item => {
      const u = imgUrlsForItem(item);
      return `
        <div class="hero-show-card" data-hero-slug="${esc(u.slug)}">
          <div class="hero-show-img">
            <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(item.model)}" />
          </div>
          <div class="hero-show-meta">
            <span>${esc(item.brand)}</span>
            <span>${esc(KIND_LABELS[item.kind])}</span>
          </div>
          <div class="hero-show-name">${esc(item.model)}</div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-hero-slug]').forEach(el => {
      el.onclick = () => {
        const item = appState.catalog.find(i => computeSlug(i.brandId, i.model) === el.dataset.heroSlug);
        if (item) openDetailDrawer(item);
      };
    });

    const kicker = document.getElementById('heroStatsKicker');
    if (kicker) {
      const brands = new Set(appState.catalog.map(i => i.brandId || i.brand)).size;
      kicker.textContent = `云端实时同步 · ${appState.catalog.length} 款核心外设 · ${appState.imageSlugs.size} 张高清定稿图 · ${brands} 个品牌`;
    }
  }

  function renderKindRail() {
    const rail = document.getElementById('kindRail');
    const meta = document.getElementById('kindRailMeta');
    if (!rail) return;
    const counts = { all: appState.catalog.length };
    KIND_ORDER.forEach(k => { counts[k] = 0; });
    appState.catalog.forEach(i => { if (counts[i.kind] !== undefined) counts[i.kind]++; });

    rail.innerHTML = `
      <button type="button" class="kind-pill ${appState.kind === 'all' ? 'active' : ''}" data-kind="all">
        全部外设 <span class="cnt">${counts.all}</span>
      </button>
      ${KIND_ORDER.map(k => `
        <button type="button" class="kind-pill ${appState.kind === k ? 'active' : ''}" data-kind="${k}" draggable="true" title="点击筛选 · 拖拽调整品类顺序">
          <span class="kind-grip" aria-hidden="true">⋮⋮</span>
          <span>${KIND_LABELS[k]}</span>
          <span class="cnt">${counts[k]}</span>
        </button>
      `).join('')}
    `;

    if (meta) {
      meta.innerHTML = isKindOrderCustom()
        ? `<button type="button" class="kind-reset-btn" id="webKindResetBtn">重置品类顺序</button>`
        : `<span>⋮⋮ 品类标签支持拖拽排序</span>`;
      const resetBtn = document.getElementById('webKindResetBtn');
      if (resetBtn) {
        resetBtn.onclick = () => {
          resetWebKinds();
          renderKindRail();
          showToast('已恢复默认顺序（鼠标 → 键盘 → 耳机…）');
        };
      }
    }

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
          const after = (e.clientX - rect.left) > rect.width / 2;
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
          const after = (e.clientX - rect.left) > rect.width / 2;
          if (reorderWebKinds(draggingKind, btn.dataset.kind, after)) {
            renderKindRail();
            showToast('已保存新的品类排列顺序');
          }
        });
        btn.addEventListener('dragend', () => {
          draggingKind = null;
          rail.querySelectorAll('.kind-pill').forEach(p => p.classList.remove('is-dragging', 'drag-over-before', 'drag-over-after'));
        });
      }
    });
  }

  function togglePickSlug(slug, modelName) {
    const idx = appState.pickedSlugs.indexOf(slug);
    if (idx >= 0) {
      appState.pickedSlugs.splice(idx, 1);
      showToast(`已从在线桌搭清单移除「${modelName}」`);
    } else {
      if (appState.pickedSlugs.length >= 6) {
        showToast('在线 3:4 桌搭名片最多支持勾选 6 件主力外设');
        return;
      }
      appState.pickedSlugs.push(slug);
      showToast(`已加入在线桌搭名片：${modelName}`);
    }
    localStorage.setItem('kone_web_picked', JSON.stringify(appState.pickedSlugs));
    updateLoadoutBadge();
    renderGearGrid();
    renderOnlinePoster();
  }

  function updateLoadoutBadge() {
    const el = document.getElementById('loadoutCountBadge');
    if (el) el.textContent = String(appState.pickedSlugs.length);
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
        const hay = `${item.brand} ${item.model} ${item.alias || ''} ${item.tags || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (appState.sort === 'users') list.sort((a, b) => (b.users || 0) - (a.users || 0));
    else if (appState.sort === 'light') list.sort((a, b) => (a.weightG || 999) - (b.weightG || 999));
    else list.sort((a, b) => String(a.brand || '').localeCompare(String(b.brand || ''), 'zh-CN'));

    if (titleEl) titleEl.textContent = appState.kind === 'all' ? '全部核心外设' : KIND_LABELS[appState.kind];
    if (countEl) countEl.textContent = `共 ${list.length} 款型号`;

    if (list.length === 0) {
      grid.innerHTML = `<div class="loading-box">没有找到匹配「${esc(appState.query)}」的型号，试试换个关键词或品牌名。</div>`;
      if (moreBar) moreBar.style.display = 'none';
      return;
    }

    const slice = list.slice(0, appState.pageSize);
    grid.innerHTML = slice.map((item) => {
      const u = imgUrlsForItem(item);
      const drv = getDriverMeta(item);
      const picked = appState.pickedSlugs.includes(u.slug);
      const cols = Array.isArray(item.colors) ? item.colors : [];
      return `
        <article class="gear-card ${picked ? 'selected' : ''}" data-card-slug="${esc(u.slug)}">
          <div class="gear-thumb">
            <button type="button" class="pick-fab ${picked ? 'picked' : ''}" data-pick-slug="${esc(u.slug)}" title="${picked ? '已加入桌搭名片（点击取消）' : '加入在线桌搭名片'}">${picked ? '✓' : '＋'}</button>
            <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(item.model)}" loading="lazy" />
          </div>
          <div class="card-brand-row">
            <span>${esc(item.brand)}</span>
            ${cols.length ? `<span class="color-dots">${cols.slice(0, 4).map(h => `<span class="color-dot" style="background:${h}"></span>`).join('')}</span>` : ''}
          </div>
          <div class="card-model" title="${esc(item.model)}">${esc(item.model)}</div>
          <div class="card-tags" title="${esc(item.tags || '')}">${esc(item.tags || KIND_LABELS[item.kind])}</div>
          <div class="card-foot">
            <span class="users-txt"><strong>${(item.users || 800).toLocaleString()}</strong> 人在用</span>
            ${drv.url
              ? `<a href="${esc(drv.url)}" target="_blank" rel="noopener" class="drv-btn ${drv.type === 'web' ? 'is-web' : ''}" data-stop="1">${esc(drv.label)}</a>`
              : `<span class="users-txt">物理免驱</span>`
            }
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-stop]').forEach(a => a.addEventListener('click', e => e.stopPropagation()));
    grid.querySelectorAll('[data-pick-slug]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const sl = btn.dataset.pickSlug;
        const item = appState.catalog.find(i => computeSlug(i.brandId, i.model) === sl);
        if (item) togglePickSlug(sl, item.model);
      };
    });
    grid.querySelectorAll('[data-card-slug]').forEach(card => {
      card.onclick = () => {
        const sl = card.dataset.cardSlug;
        const item = appState.catalog.find(i => computeSlug(i.brandId, i.model) === sl);
        if (item) openDetailDrawer(item);
      };
    });

    const rem = list.length - slice.length;
    if (moreBar) {
      if (rem > 0) {
        moreBar.style.display = 'flex';
        moreInfo.textContent = `已展示 ${slice.length} / ${list.length} 款`;
      } else {
        moreBar.style.display = 'none';
      }
    }
  }

  function openDetailDrawer(item) {
    const bd = document.getElementById('detailBackdrop');
    const drawer = document.getElementById('detailDrawer');
    if (!bd || !drawer) return;
    const u = imgUrlsForItem(item);
    const drv = getDriverMeta(item);
    const picked = appState.pickedSlugs.includes(u.slug);

    drawer.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px">
        <div>
          <div style="font-size:12px;color:var(--ink-3);font-weight:700">${esc(item.brand)} · ${esc(KIND_LABELS[item.kind])}</div>
          <h3 style="margin:4px 0 0;font-size:21px;font-weight:850">${esc(item.model)}</h3>
          ${item.alias ? `<div style="font-size:12px;color:var(--ink-3);margin-top:3px">别名：${esc(item.alias)}</div>` : ''}
        </div>
        <button type="button" class="icon-pill" id="closeDrawerBtn">×</button>
      </div>
      <div class="drawer-stage">
        <img src="${esc(u.primary)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(u.fallback)}';}" alt="${esc(item.model)}" />
      </div>
      <div style="font-size:13px;color:var(--ink-2)">${esc(item.tags || '')}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--accent-border)">
        <div>
          <div style="font-size:11px;color:var(--ink-3)">官方驱动直达</div>
          <strong style="font-size:14px">${esc(drv.name || drv.label)}</strong>
        </div>
        ${drv.url
          ? `<a href="${esc(drv.url)}" target="_blank" rel="noopener" class="btn btn-accent btn-sm">${esc(drv.label)}</a>`
          : `<span style="font-size:12px;color:var(--ink-3)">物理免驱</span>`
        }
      </div>
      <div style="display:flex;gap:10px;margin-top:auto">
        <button type="button" class="btn ${picked ? 'btn-secondary' : 'btn-primary'}" style="flex:1;height:42px" id="drawerPickBtn">
          ${picked ? '✓ 已在在线桌搭名片中（点击移除）' : '＋ 加入我的在线桌搭名片'}
        </button>
      </div>
    `;
    bd.classList.add('open');
    bd.setAttribute('aria-hidden', 'false');
    document.getElementById('closeDrawerBtn').onclick = () => {
      bd.classList.remove('open');
      bd.setAttribute('aria-hidden', 'true');
    };
    document.getElementById('drawerPickBtn').onclick = () => {
      togglePickSlug(u.slug, item.model);
      openDetailDrawer(item);
    };
  }

  function renderConverter() {
    const root = document.getElementById('converterRoot');
    if (!root) return;
    const g = GAMES.find(x => x.id === appState.gameId) || GAMES[0];
    const cm = computeCm360(g, appState.dpi, appState.sens);
    const edpi = g.isPubg ? appState.sens.toFixed(1) : Math.round(appState.dpi * appState.sens).toLocaleString();

    root.innerHTML = `
      <div>
        <div class="conv-metrics">
          <div class="conv-metric"><span>当前 ${esc(g.short)} eDPI</span><strong>${esc(edpi)}</strong></div>
          <div class="conv-metric"><span>物理转身距离 (cm/360°)</span><strong style="color:var(--accent)">${cm.toFixed(1)} cm</strong></div>
        </div>
        <label class="w-field">
          <span>当前主玩游戏</span>
          <select id="wGameSel">
            ${GAMES.map(x => `<option value="${x.id}" ${x.id === appState.gameId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}
          </select>
        </label>
        <div class="field-row">
          <div class="w-field">
            <span>鼠标 DPI</span>
            <input type="number" id="wDpiInp" min="100" max="30000" step="50" value="${appState.dpi}" />
            <div class="conv-chips">
              ${[400, 800, 1600, 3200].map(v => `<button type="button" class="conv-chip ${appState.dpi === v ? 'active' : ''}" data-wdpi="${v}">${v}</button>`).join('')}
            </div>
          </div>
          <div class="w-field">
            <span>游戏内灵敏度</span>
            <input type="number" id="wSensInp" min="0.01" max="100" step="0.01" value="${appState.sens}" />
            <div class="conv-chips">
              <button type="button" class="conv-chip" data-wsens="0.25">0.25</button>
              <button type="button" class="conv-chip" data-wsens="0.35">0.35</button>
              <button type="button" class="conv-chip" data-wsens="0.45">0.45</button>
            </div>
          </div>
        </div>
        <div class="w-field">
          <span>换算目标 DPI（支持换鼠标 DPI 同步折算）</span>
          <input type="number" id="wTargetDpiInp" min="100" max="30000" step="50" value="${appState.targetDpi}" />
        </div>
      </div>

      <div class="conv-table">
        ${GAMES.map(item => {
          const val = sensFromCm360(item, appState.targetDpi, cm).toFixed(item.dec);
          const isCur = item.id === g.id && appState.targetDpi === appState.dpi;
          return `
            <div class="conv-item ${isCur ? 'is-cur' : ''}">
              <div>
                <div style="font-size:13px;font-weight:700">${esc(item.short)}</div>
                <div style="font-size:11px;color:var(--ink-3);font-family:var(--font-mono)">${appState.targetDpi} DPI · ${cm.toFixed(1)} cm/360°</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px">
                <span class="conv-item-val">${val}</span>
                <button type="button" class="btn btn-ghost btn-sm" style="height:28px;padding:0 10px" data-wcopy="${val}" data-wg="${esc(item.short)}">复制</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('wGameSel').onchange = (e) => {
      const oldCm = computeCm360(g, appState.dpi, appState.sens);
      appState.gameId = e.target.value;
      const ng = GAMES.find(x => x.id === appState.gameId) || GAMES[0];
      appState.sens = Number(sensFromCm360(ng, appState.dpi, oldCm).toFixed(ng.dec));
      renderConverter();
      renderOnlinePoster();
    };
    document.getElementById('wDpiInp').onchange = (e) => {
      appState.dpi = Math.max(100, Number(e.target.value) || 800);
      appState.targetDpi = appState.dpi;
      renderConverter();
      renderOnlinePoster();
    };
    document.getElementById('wSensInp').onchange = (e) => {
      appState.sens = Math.max(0.001, Number(e.target.value) || 0.35);
      renderConverter();
      renderOnlinePoster();
    };
    document.getElementById('wTargetDpiInp').onchange = (e) => {
      appState.targetDpi = Math.max(100, Number(e.target.value) || appState.dpi);
      renderConverter();
    };
    root.querySelectorAll('[data-wdpi]').forEach(b => b.onclick = () => {
      appState.dpi = Number(b.dataset.wdpi);
      appState.targetDpi = appState.dpi;
      renderConverter();
      renderOnlinePoster();
    });
    root.querySelectorAll('[data-wsens]').forEach(b => b.onclick = () => {
      appState.sens = Number(b.dataset.wsens);
      renderConverter();
      renderOnlinePoster();
    });
    root.querySelectorAll('[data-wcopy]').forEach(b => b.onclick = () => {
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.wcopy).catch(() => {});
      showToast(`已复制 ${b.dataset.wg} 灵敏度：${b.dataset.wcopy}`);
    });
  }

  function loadImgCors(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function renderOnlinePoster() {
    const canvas = document.getElementById('webPosterCanvas');
    const controls = document.getElementById('webPosterControls');
    if (!canvas || !controls) return;

    const pickedItems = appState.pickedSlugs
      .map(sl => appState.catalog.find(i => computeSlug(i.brandId, i.model) === sl))
      .filter(Boolean);

    const g = GAMES.find(x => x.id === appState.gameId) || GAMES[0];
    const cm = computeCm360(g, appState.dpi, appState.sens);
    const edpi = g.isPubg ? appState.sens.toFixed(1) : Math.round(appState.dpi * appState.sens);

    controls.innerHTML = `
      <div style="font-size:13px;font-weight:700;margin-bottom:4px">已入选桌搭外设（${pickedItems.length} / 6）</div>
      <div class="studio-picked-list">
        ${pickedItems.map(it => {
          const sl = computeSlug(it.brandId, it.model);
          return `<span class="picked-tag">${esc(it.model)} <button type="button" data-rm-pick="${esc(sl)}">×</button></span>`;
        }).join('') || `<span style="font-size:12px;color:var(--ink-3)">暂未勾选，请去上方外设库点「＋」勾选你的同款外设</span>`}
      </div>
      <div class="field-row">
        <label class="w-field">
          <span>名片标题</span>
          <input type="text" id="wpTitleInp" value="${esc(appState.cardTitle)}" />
        </label>
        <label class="w-field">
          <span>玩家署名 / 抖音号</span>
          <input type="text" id="wpHandleInp" value="${esc(appState.playerHandle)}" />
        </label>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink-2);margin-bottom:16px;cursor:pointer">
        <input type="checkbox" id="wpShowSensChk" ${appState.showSensOnCard ? 'checked' : ''} />
        <span>展示电竞灵敏度铭牌（${esc(g.short)} · ${appState.dpi} DPI · ${cm.toFixed(1)} cm/360°）</span>
      </label>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="btn btn-accent btn-lg" id="wpDownloadBtn">⬇ 保存 3:4 高清 PNG 桌搭名片</button>
        <a href="#library" class="btn btn-secondary btn-lg">去外设库选装备</a>
      </div>
    `;

    controls.querySelectorAll('[data-rm-pick]').forEach(b => b.onclick = () => {
      const it = appState.catalog.find(i => computeSlug(i.brandId, i.model) === b.dataset.rmPick);
      if (it) togglePickSlug(b.dataset.rmPick, it.model);
    });
    document.getElementById('wpTitleInp').onchange = (e) => { appState.cardTitle = e.target.value; renderOnlinePoster(); };
    document.getElementById('wpHandleInp').onchange = (e) => { appState.playerHandle = e.target.value; renderOnlinePoster(); };
    document.getElementById('wpShowSensChk').onchange = (e) => { appState.showSensOnCard = e.target.checked; renderOnlinePoster(); };
    document.getElementById('wpDownloadBtn').onclick = () => {
      try {
        const a = document.createElement('a');
        a.download = `K-ONE-Desk-Card-${Date.now()}.png`;
        a.href = canvas.toDataURL('image/png');
        a.click();
        showToast('已导出 1620×2160 高清 K ONE 桌搭名片！');
      } catch (_) {
        showToast('导出受浏览器跨域限制，请使用 K ONE 桌面旗舰端导出 2.5K 无损原图');
      }
    };

    // Render 1620×2160 Obsidian Glass Setup Card
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#070B12');
    bgGrad.addColorStop(0.5, '#0F1824');
    bgGrad.addColorStop(1, '#06090F');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.2, H * 0.12, 20, W * 0.2, H * 0.12, W * 0.7);
    glow.addColorStop(0, 'rgba(183, 244, 59, 0.16)');
    glow.addColorStop(1, 'rgba(183, 244, 59, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const padX = 88;
    ctx.fillStyle = '#B7F43B';
    ctx.font = '800 32px "Inter", sans-serif';
    ctx.fillText('K ONE  ·  外设工作台', padX, 108);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '900 84px "Inter", "Noto Sans SC", sans-serif';
    ctx.fillText(appState.cardTitle || 'MY DESK SETUP', padX, 224);

    let bodyTop = 278;
    if (appState.showSensOnCard) {
      rr(ctx, padX, bodyTop, W - padX * 2, 92, 24);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(183,244,59,0.42)';
      ctx.lineWidth = 2;
      ctx.stroke();

      const cells = [
        ['主玩游戏', g.short],
        ['DPI', String(appState.dpi)],
        ['灵敏度', String(appState.sens)],
        ['eDPI', String(edpi)],
        ['cm / 360°', `${cm.toFixed(1)} cm`],
      ];
      const cw = (W - padX * 2) / cells.length;
      cells.forEach(([k, v], i) => {
        ctx.fillStyle = '#8B9AB2';
        ctx.font = '600 20px "Noto Sans SC", sans-serif';
        ctx.fillText(k, padX + i * cw + 24, bodyTop + 34);
        ctx.fillStyle = i === 4 ? '#B7F43B' : '#F8FAFC';
        ctx.font = '800 28px "JetBrains Mono", sans-serif';
        ctx.fillText(v, padX + i * cw + 24, bodyTop + 72);
      });
      bodyTop += 120;
    }

    const list = pickedItems.slice(0, 6);
    const cols = list.length <= 2 ? 1 : 2;
    const rows = Math.max(1, Math.ceil(list.length / cols));
    const gap = 28;
    const footH = 160;
    const availH = H - bodyTop - footH - 28;
    const cardW = (W - padX * 2 - gap * (cols - 1)) / cols;
    const cardH = (availH - gap * (rows - 1)) / rows;

    const imgs = await Promise.all(list.map(it => {
      const u = imgUrlsForItem(it);
      return loadImgCors(u.primary).then(im => im || loadImgCors(u.fallback));
    }));

    list.forEach((it, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      const x = padX + c * (cardW + gap);
      const y = bodyTop + r * (cardH + gap);
      rr(ctx, x, y, cardW, cardH, 32);
      ctx.fillStyle = 'rgba(255,255,255,0.055)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 24px "Noto Sans SC", sans-serif';
      ctx.fillText(`${it.brand} · ${KIND_LABELS[it.kind]}`, x + 32, y + 52);

      const im = imgs[idx];
      if (im) {
        const bw = cardW - 64;
        const bh = cardH - 180;
        const sc = Math.min(bw / im.width, bh / im.height);
        const dw = im.width * sc;
        const dh = im.height * sc;
        ctx.drawImage(im, x + (cardW - dw) / 2, y + 72 + (bh - dh) / 2, dw, dh);
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '800 34px "Inter", "Noto Sans SC", sans-serif';
      ctx.fillText(it.model.slice(0, 22), x + 32, y + cardH - 64);
      ctx.fillStyle = '#B7F43B';
      ctx.font = '600 22px "JetBrains Mono", "Noto Sans SC", sans-serif';
      ctx.fillText((it.tags || '').slice(0, 28), x + 32, y + cardH - 28);
    });

    // Footer Signature
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.moveTo(padX, H - footH);
    ctx.lineTo(W - padX, H - footH);
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '800 36px "Inter", "Noto Sans SC", sans-serif';
    ctx.fillText(appState.playerHandle || '@K ONE 外设玩家', padX, H - 78);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#B7F43B';
    ctx.font = '800 28px "Inter", sans-serif';
    ctx.fillText('POWERED BY K ONE', W - padX, H - 86);
    ctx.fillStyle = '#8B9AB2';
    ctx.font = '600 22px "Noto Sans SC", sans-serif';
    ctx.fillText('所有外设，一个入口', W - padX, H - 50);
    ctx.textAlign = 'left';
  }

  async function init() {
    // Theme toggle
    const savedTheme = localStorage.getItem('kone_web_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☀' : '☾';
    document.getElementById('themeBtn').onclick = () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('kone_web_theme', next);
      if (themeIcon) themeIcon.textContent = next === 'dark' ? '☀' : '☾';
    };

    // Hero search & quick chips
    document.getElementById('heroSearchForm').onsubmit = (e) => {
      e.preventDefault();
      appState.kind = 'all';
      appState.query = document.getElementById('heroSearchInput').value.trim();
      document.getElementById('libSearchInput').value = appState.query;
      document.getElementById('libClearBtn').style.display = appState.query ? 'inline-block' : 'none';
      renderKindRail();
      renderGearGrid();
      document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
    };
    document.querySelectorAll('[data-jump-q]').forEach(btn => {
      btn.onclick = () => {
        appState.kind = 'all';
        appState.query = btn.dataset.jumpQ;
        document.getElementById('libSearchInput').value = appState.query;
        document.getElementById('libClearBtn').style.display = 'inline-block';
        renderKindRail();
        renderGearGrid();
        document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
      };
    });

    const libSearch = document.getElementById('libSearchInput');
    const clearBtn = document.getElementById('libClearBtn');
    libSearch.oninput = (e) => {
      appState.query = e.target.value;
      appState.pageSize = 32;
      clearBtn.style.display = appState.query ? 'inline-block' : 'none';
      renderGearGrid();
    };
    clearBtn.onclick = () => {
      appState.query = '';
      libSearch.value = '';
      clearBtn.style.display = 'none';
      renderGearGrid();
    };
    document.getElementById('libDriverFilter').onchange = (e) => { appState.driverFilter = e.target.value; appState.pageSize = 32; renderGearGrid(); };
    document.getElementById('libSortSelect').onchange = (e) => { appState.sort = e.target.value; renderGearGrid(); };
    document.getElementById('loadMoreBtn').onclick = () => { appState.pageSize += 32; renderGearGrid(); };

    const dbd = document.getElementById('detailBackdrop');
    dbd.addEventListener('click', (e) => {
      if (e.target === dbd) { dbd.classList.remove('open'); dbd.setAttribute('aria-hidden', 'true'); }
    });

    const ok = await loadCloudCatalog();
    if (!ok) {
      document.getElementById('gearGrid').innerHTML = `<div class="loading-box">云端素材库暂时连接缓慢，请刷新重试。</div>`;
      return;
    }

    // Restore or pre-pick 4 flagship defaults for instant online Setup Card showcase
    try {
      const saved = JSON.parse(localStorage.getItem('kone_web_picked') || '[]');
      if (Array.isArray(saved) && saved.length) appState.pickedSlugs = saved;
    } catch (_) {}
    if (appState.pickedSlugs.length === 0) {
      ['PRO X SUPERLIGHT 2', 'Win68HE', 'PRO X 2 LIGHTSPEED', 'XL2566X+'].forEach(m => {
        const hit = appState.catalog.find(i => i.model === m);
        if (hit) appState.pickedSlugs.push(computeSlug(hit.brandId, hit.model));
      });
    }

    updateLoadoutBadge();
    renderHeroShowcase();
    renderKindRail();
    renderGearGrid();
    renderConverter();
    renderOnlinePoster();
  }

  init();
})();
