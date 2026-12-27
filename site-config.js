// K ONE 官网商用上线配置（备案通过后只需改这里 2 行即可全站切换国内 0.1s 秒开！）
window.KONE_SITE_CONFIG = {
  // 正式主站域名
  siteUrl: 'https://k-one.top',

  // 【备案通过并绑定 cdn.k-one.top 后改为 true】
  // 注意：当访问域名本身就是 k-one.top 时，也会自动启用国内 CDN 优先
  chinaCdnEnabled: false,

  // 国内腾讯云 COS + CDN 加速源（0.1s 秒开 806 款图库与客户端安装包）
  chinaCdnUrl: 'https://cdn.k-one.top',

  // 备用全球/镜像 CDN（自动容灾，确保永不裂图）
  fallbackCdns: [
    'https://cdn.jsdelivr.net/gh/sky273634-code/k-one-assets@main',
    'https://ghfast.top/https://raw.githubusercontent.com/sky273634-code/k-one-assets/main',
  ],

  // 客户端下载地址（国内 CDN 启用后直连满速下载，未启用时走 GitHub 发布页）
  chinaDownloadUrl: 'https://cdn.k-one.top/downloads/K-ONE-Setup.exe',
  fallbackDownloadUrl: 'https://github.com/sky273634-code/k-one-desktop',
  desktopVersion: 'v1.0.0',
  desktopSizeLabel: '12.7 MB',

  // 【备案通过后填入工信部下发的备案号，例如 '浙ICP备2026xxxxxx号-1'，页脚自动合规展示】
  icpNumber: '',

  // 【上线后 30 天内办完公安联网备案后可选填入】
  psbNumber: '',
  psbCode: '',

  // 自建零隐私匿名统计网关（当托管在 k-one.top 时自动开启，无需第三方统计脚本）
  analyticsEnabled: false,
  analyticsUrl: 'https://api.k-one.top/ping',
};
