export interface NavChild {
  label: string;
  href: string;
  badge?: string;
}

export interface NavGroup {
  id: string;
  code: string;
  label: string;
  href: string;
  icon:
    | 'compass'
    | 'award'
    | 'layers'
    | 'sliders'
    | 'file-text'
    | 'activity'
    | 'git-branch'
    | 'shield-check'
    | 'book-open'
    | 'terminal'
    | 'help-circle'
    | 'clock';
  children: NavChild[];
}

export const SIDEBAR_NAV: NavGroup[] = [
  {
    id: 'recommendation',
    code: '01',
    label: '机场推荐',
    href: '/recommendation/',
    icon: 'compass',
    children: [
      { label: '2026–2027 机场推荐', href: '/recommendation/#y2026' },
      { label: '高速机场推荐', href: '/recommendation/#high-speed' },
      { label: '稳定机场推荐', href: '/recommendation/#stability' },
      { label: '高性价比机场推荐', href: '/recommendation/#value' },
      { label: '最新机场推荐', href: '/recommendation/#latest' },
    ],
  },
  {
    id: 'ranking',
    code: '02',
    label: '机场排行榜',
    href: '/ranking/',
    icon: 'award',
    children: [
      { label: '综合推荐榜', href: '/ranking/' },
      { label: '品牌展示顺序', href: '/ranking/#methodology' },
      { label: '榜单评价标准', href: '/blog/airport-ranking-evaluation-standards/' },
      { label: '品牌资料核验', href: '/ranking/#verification' },
    ],
  },
  {
    id: 'brands',
    code: '03',
    label: '机场品牌库',
    href: '/brands/',
    icon: 'layers',
    children: [
      { label: '边缘节点', href: '/brands/edgenova/', badge: '主推' },
      { label: '极连云', href: '/brands/jilianyun/' },
      { label: '光年梯', href: '/brands/guangnianti/' },
      { label: '速界', href: '/brands/sujie/' },
      { label: '快狸', href: '/brands/kuaili/' },
      { label: '可信云', href: '/brands/kexinyun/' },
      { label: '云界线', href: '/brands/yunjiexian/' },
      { label: '大佬云', href: '/brands/dalaoyun/' },
      { label: '环球梯', href: '/brands/huanqiuti/' },
      { label: '闪电鼠', href: '/brands/shandianshu/' },
      { label: '榴莲云', href: '/brands/liulianyun/' },
      { label: '神行加速', href: '/brands/shenxing/' },
    ],
  },
  {
    id: 'compare',
    code: '04',
    label: '机场套餐对比',
    href: '/compare/',
    icon: 'sliders',
    children: [
      { label: '月付对比', href: '/compare/#monthly' },
      { label: '季付对比', href: '/compare/#quarterly' },
      { label: '半年付对比', href: '/compare/#halfyear' },
      { label: '年付对比', href: '/compare/#annual' },
      { label: '一次性套餐', href: '/blog/one-time-traffic-package-analysis/' },
      { label: '流量规格对比', href: '/compare/#traffic' },
      { label: '倍率对比', href: '/compare/#multiplier' },
      { label: '多设备并发对比', href: '/compare/#devices' },
    ],
  },
  {
    id: 'reviews',
    code: '05',
    label: '机场深度评测',
    href: '/reviews/',
    icon: 'file-text',
    children: [
      { label: '品牌深度评测', href: '/reviews/' },
      { label: '机场线路评测', href: '/blog/direct-vs-transit-vs-dedicated-line/' },
      { label: '套餐性价比分析', href: '/blog/cost-effective-airport-packages/' },
      { label: '购买前注意事项', href: '/blog/airport-pre-purchase-checklist/' },
    ],
  },
  {
    id: 'stability',
    code: '06',
    label: '高速与稳定',
    href: '/stability/',
    icon: 'activity',
    children: [
      { label: '高速机场选择', href: '/blog/high-speed-airport-metrics/' },
      { label: '稳定性判断', href: '/blog/stable-airport-line-selection/' },
      { label: '延迟与丢包', href: '/blog/delay-jitter-loss-speed-difference/' },
      { label: '线路质量', href: '/stability/' },
      { label: '网络体验影响因素', href: '/blog/how-to-judge-airport-line/' },
    ],
  },
  {
    id: 'protocols',
    code: '07',
    label: '线路与协议',
    href: '/protocols/',
    icon: 'git-branch',
    children: [
      { label: 'IPLC', href: '/blog/what-is-iplc-line/' },
      { label: 'IEPL', href: '/blog/what-is-iepl-line/' },
      { label: 'BGP 中转', href: '/blog/what-is-bgp-transit/' },
      { label: '直连线路', href: '/blog/direct-vs-transit-vs-dedicated-line/' },
      { label: '节点地区', href: '/blog/how-to-choose-node-regions/' },
      { label: '协议类型', href: '/protocols/' },
    ],
  },
  {
    id: 'buying-guide',
    code: '08',
    label: '机场选购指南',
    href: '/buying-guide/',
    icon: 'shield-check',
    children: [
      { label: '新手选购', href: '/blog/airport-recommendation-beginner-guide/' },
      { label: '套餐选择', href: '/blog/how-to-choose-monthly-airport-plan/' },
      { label: '价格分析', href: '/blog/airport-package-cost-calculation/' },
      { label: '退款政策', href: '/blog/airport-trial-and-refund-policy/' },
      { label: '风险识别', href: '/blog/long-term-airport-package-risks/' },
    ],
  },
  {
    id: 'knowledge',
    code: '09',
    label: '机场知识库',
    href: '/knowledge/',
    icon: 'book-open',
    children: [
      { label: '机场是什么', href: '/knowledge/#basics' },
      { label: '流量倍率', href: '/blog/what-is-airport-multiplier/' },
      { label: '订阅机制', href: '/knowledge/#subscription' },
      { label: '流量计算', href: '/blog/how-to-read-airport-traffic-quota/' },
      { label: '设备并发', href: '/blog/airport-multi-device-concurrency/' },
    ],
  },
  {
    id: 'guides',
    code: '10',
    label: '使用教程',
    href: '/guides/',
    icon: 'terminal',
    children: [
      { label: 'Windows', href: '/blog/windows-airport-subscription-import/' },
      { label: 'macOS', href: '/blog/macos-airport-subscription-import/' },
      { label: 'iOS', href: '/blog/ios-airport-subscription-import/' },
      { label: 'Android', href: '/blog/android-airport-subscription-import/' },
      { label: 'Clash Verge Rev', href: '/blog/clash-verge-rev-subscription-guide/' },
      { label: 'Mihomo', href: '/blog/mihomo-config-subscription-guide/' },
      { label: 'Shadowrocket', href: '/blog/shadowrocket-subscription-guide/' },
      { label: 'sing-box', href: '/blog/sing-box-subscription-guide/' },
    ],
  },
  {
    id: 'faq',
    code: '11',
    label: '常见问题',
    href: '/faq/',
    icon: 'help-circle',
    children: [
      { label: '品牌问题', href: '/faq/#brand-faq' },
      { label: '套餐问题', href: '/faq/#package-faq' },
      { label: '线路问题', href: '/faq/#line-faq' },
      { label: '订阅问题', href: '/faq/#sub-faq' },
      { label: '客户端问题', href: '/faq/#client-faq' },
    ],
  },
  {
    id: 'updates',
    code: '12',
    label: '最新更新',
    href: '/blog/',
    icon: 'clock',
    children: [
      { label: '最新文章', href: '/blog/' },
      { label: '品牌资料更新', href: '/#changelog' },
      { label: '套餐资料更新', href: '/compare/' },
      { label: '网站更新日志', href: '/#changelog' },
    ],
  },
];

export const TOP_HEADER_LINKS = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/recommendation/' },
  { label: '排行榜', href: '/ranking/' },
  { label: '品牌库', href: '/brands/' },
  { label: '套餐对比', href: '/compare/' },
  { label: '深度评测', href: '/reviews/' },
  { label: '专栏文章', href: '/blog/' },
];
