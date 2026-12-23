export type VerificationStatus = '官方已确认' | '第三方参考' | '暂待核实' | '官方未公开';

export interface VerifiedField<T = string> {
  value: T;
  status: VerificationStatus;
  note?: string;
}

export interface BrandFaqItem {
  question: string;
  answer: string;
}

export interface AirportBrand {
  rank: number;
  slug: string;
  name: string;
  englishName?: string;
  code: string;
  isFeaturedTop: boolean;
  featuredLabel?: string;
  logo: string;
  logoNote: string;
  summary: string;
  positioning: VerifiedField;
  features: VerifiedField<string[]>;
  packageSummary: VerifiedField;
  monthlyPrice: VerifiedField;
  quarterlyPrice: VerifiedField;
  halfYearPrice: VerifiedField;
  annualPrice: VerifiedField;
  oneTimePackage: VerifiedField;
  trafficQuota: VerifiedField;
  trafficResetCycle: VerifiedField;
  multiplierRule: VerifiedField;
  lineArchitecture: VerifiedField;
  nodeRegions: VerifiedField;
  protocols: VerifiedField;
  clientSupport: VerifiedField;
  deviceConcurrency: VerifiedField;
  trialPolicy: VerifiedField;
  refundPolicy: VerifiedField;
  couponCode: VerifiedField;
  registerUrl: string;
  registerUrls?: string[];
  registerDomain: string;
  portalTitleObserved: string;
  sources: string[];
  verifiedDate: string;
  transparencyScore: number;
  checkChecklist: string[];
  faqs: BrandFaqItem[];
}

export const VERIFIED_DATE = '2026-12-15';

export const BRANDS: AirportBrand[] = [
  {
    rank: 1,
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    code: 'EN-01',
    isFeaturedTop: true,
    featuredLabel: '全站唯一重点主推',
    logo: '/brands/edgenova.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '边缘节点（EdgeNova）定位高端全线 IPLC 专线机场，全站唯一重点主推。提供 200+ 全球节点、全系 1x 流量倍率且不限同时在线设备数，涵盖 120GB 月付（¥22/月，8 折 ¥17.6）、限时年付（¥89/年）以及不限时流量套餐（¥168/200GB），兼顾晚高峰稳定性、4K 流媒体与 AI 服务访问。',
    positioning: {
      value: '全站唯一重点主推品牌，高端全线 IPLC 专线机场，不限设备并发。',
      status: '官方已确认',
    },
    features: {
      value: [
        '全线 IPLC 跨境专线传输，晚高峰低抖动不限速',
        '200+ 全球节点，全节点统一 1x 流量倍率',
        '不限同时在线设备数，支持多端与家庭共享',
        '支持解锁 Netflix、Disney+ 及主流 AI 工具（建议避开香港节点）',
      ],
      status: '官方已确认',
    },
    packageSummary: {
      value: '极界·标准套餐 120GB/月（¥22/月）；限时年付 ¥89/年；不限时 ¥168/200GB',
      status: '官方已确认',
    },
    monthlyPrice: { value: '¥22/月起（8 折码 xk808 折后 ¥17.6）', status: '官方已确认' },
    quarterlyPrice: { value: '支持季付周期（以官网结算为准）', status: '官方已确认' },
    halfYearPrice: { value: '支持半年付周期（以官网结算为准）', status: '官方已确认' },
    annualPrice: { value: '限时年付 ¥89/年（常规年付以官网结算为准）', status: '官方已确认' },
    oneTimePackage: { value: '¥168 / 200GB 不限时流量包（不按月重置）', status: '官方已确认' },
    trafficQuota: { value: '120 GB/月起（含 200GB 不限时大包）', status: '官方已确认' },
    trafficResetCycle: { value: '月付按周期重置；不限时套餐一次性购买不重置', status: '官方已确认' },
    multiplierRule: { value: '全节点统一 1x 倍率，高峰不设高倍扣流', status: '官方已确认' },
    lineArchitecture: { value: '全线 IPLC 跨境专线', status: '官方已确认' },
    nodeRegions: { value: '200+ 全球节点（香港、日本、新加坡、美国等主流地区）', status: '官方已确认' },
    protocols: { value: 'V2Ray / Trojan / Shadowsocks', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '不限同时在线设备数', status: '官方已确认' },
    trialPolicy: { value: '无免费试用（建议 ¥22 月付起步实测）', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'xk808（8 折优惠码，注册参数 WWiIvxL9）', status: '官方已确认' },
    registerUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrls: [
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    registerDomain: 'vip01 / vip02 / vip03.edgenovaaff.cc',
    portalTitleObserved: 'edgenova 线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（WWiIvxL9）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 98,
    checkChecklist: [
      '下单月付 120GB 极界·标准套餐时，记得在结算页输入优惠码 xk808（享 8 折 ¥17.6）。',
      '若低频使用或作备用线路，可直接选择 ¥168/200GB 不限时流量套餐。',
      '访问 ChatGPT/Claude 等 AI 服务时，优先选用日本、新加坡或美国节点。',
    ],
    faqs: [
      {
        question: '边缘节点（EdgeNova）有哪些套餐档位？',
        answer: '目前核心包含极界·标准套餐（120GB/月，原价 ¥22，使用优惠码 xk808 后 ¥17.6）、限时年付套餐（¥89/年）以及不限时流量套餐（¥168/200GB）。',
      },
      {
        question: '边缘节点限制同时在线设备数吗？',
        answer: '不限同时在线设备数，全节点统一 1x 倍率，适合多设备个人用户及家庭共享使用。',
      },
      {
        question: '边缘节点的注册邀请码参数是什么？',
        answer: '本站保留的官方指定注册入口为以下三个节点随机跳转：https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9、https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9、https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9。',
      },
    ],
  },
  {
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JiLianYun',
    code: 'JL-02',
    isFeaturedTop: false,
    logo: '/brands/jilianyun.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '极连云（JiLianYun）采用全 IPLC 专线（最高 2.5Gbps 带宽）配合多站 BGP 中转架构，提供 150+ 节点、全系 1x 倍率且不限同时使用客户端数量。套餐梯度完整，从 100GB/月（¥18）到 1TB/月（¥122）及 600GB 不限时大包（¥399）一应俱全。',
    positioning: { value: '全 IPLC 专线 + 多站 BGP 中转，大带宽多档位梯度机场。', status: '官方已确认' },
    features: {
      value: [
        '全 IPLC 专线（最高 2.5Gbps）结合多站 BGP 入口优化',
        '150+ 全球主流节点，晚高峰不限速、1x 倍率',
        '套餐从 100GB 到 1TB/月及 600GB 不限时全覆盖',
        '不限同时使用客户端数量',
      ],
      status: '官方已确认',
    },
    packageSummary: {
      value: '基础 100GB ¥18/月；进阶 200GB ¥32/月；旗舰 500GB ¥61/月；尊享 1TB ¥122/月；不限时 600GB ¥399',
      status: '官方已确认',
    },
    monthlyPrice: { value: '¥18/月起（100GB/月，支持优惠码 JLY888）', status: '官方已确认' },
    quarterlyPrice: { value: '支持季付周期（以官网实时折算为准）', status: '官方已确认' },
    halfYearPrice: { value: '支持半年付周期（以官网实时折算为准）', status: '官方已确认' },
    annualPrice: { value: '¥172.8/年起（另有 ¥96 限时年付 60GB/月体验档）', status: '官方已确认' },
    oneTimePackage: { value: '¥399 / 600GB 不限时套餐（不自动重置）', status: '官方已确认' },
    trafficQuota: { value: '100 GB – 1.0 TB / 月（含 600GB 不限时）', status: '官方已确认' },
    trafficResetCycle: { value: '月付按月重置；不限时套餐一次性不重置', status: '官方已确认' },
    multiplierRule: { value: '1x 倍率（晚高峰不限速）', status: '官方已确认' },
    lineArchitecture: { value: '全 IPLC 专线 + 多站 BGP 中转（最高 2.5Gbps）', status: '官方已确认' },
    nodeRegions: { value: '150+ 全球主流地区节点', status: '官方已确认' },
    protocols: { value: 'V2Ray / Trojan / Shadowsocks', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、Shadowrocket、Stash、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '不限同时使用客户端数量', status: '官方已确认' },
    trialPolicy: { value: '无免费试用（建议先选 ¥18 基础月付验证）', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'JLY888（邀请参数 Uc4Y2yl5）', status: '官方已确认' },
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    registerDomain: 'vipmjj01.jlyvipaff.com',
    portalTitleObserved: '线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（Uc4Y2yl5）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 95,
    checkChecklist: [
      '轻中度用户可从 ¥18/月（100GB）基础套餐起步，下单时核对优惠码 JLY888。',
      '重度团队或家庭共享可关注 500GB（¥61/月）或 1TB（¥122/月）大流量档位。',
    ],
    faqs: [
      {
        question: '极连云的 600GB 不限时套餐适合谁？',
        answer: '适合月度流量波动大或作为备用线路的用户，¥399 一次性购买 600GB 流量且不按月清零。',
      },
      {
        question: '极连云支持多少台设备同时在线？',
        answer: '不限同时使用客户端数量，全系 1x 倍率且支持 Clash Verge Rev、Mihomo、Shadowrocket 等主流客户端。',
      },
    ],
  },
  {
    rank: 3,
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'Lightyear',
    code: 'GN-03',
    isFeaturedTop: false,
    logo: '/brands/guangnianti.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '光年梯（Lightyear）主打全程 IPLC 物理专线（最高 2.5Gbps）并提供 500GB/月独享私人专线选项。协议栈现代化，全面支持 VLESS、Trojan 与 Hysteria2，120+ 节点统一 1x 倍率且不限设备数，起步月付 ¥18（110GB/月）并支持 8 折码 GNT80。',
    positioning: { value: '全程 IPLC 物理专线 + 可选独享专线，支持 VLESS 与 Hysteria2。', status: '官方已确认' },
    features: {
      value: [
        '全程 IPLC 物理专线（最高 2.5Gbps），可选 500GB 独享私人专线',
        '协议栈现代化：全面支持 VLESS / Trojan / Hysteria2',
        '120+ 节点统一 1x 倍率，不限同时在线客户端数量',
        '已更新至最新指定注册参数 MGibKzrz，支持 8 折码 GNT80',
      ],
      status: '官方已确认',
    },
    packageSummary: {
      value: '入门版 110GB ¥18/月；晋级版 220GB ¥34/月；专业版 450GB ¥68/月；至尊版 900GB；独享专线 ¥680/月',
      status: '官方已确认',
    },
    monthlyPrice: { value: '¥18/月起（110GB/月，8 折码 GNT80）', status: '官方已确认' },
    quarterlyPrice: { value: '按官网实时周期折算', status: '官方已确认' },
    halfYearPrice: { value: '按官网实时周期折算', status: '官方已确认' },
    annualPrice: { value: '¥172.8/年起（另有 ¥89 限时年付档）', status: '官方已确认' },
    oneTimePackage: { value: '暂未主推一次性包（以月/年付及独享专线为主）', status: '官方已确认' },
    trafficQuota: { value: '110 GB – 900 GB / 月（独享专线 500GB/月）', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置配额', status: '官方已确认' },
    multiplierRule: { value: '1x 倍率（晚高峰不限速）', status: '官方已确认' },
    lineArchitecture: { value: '全程 IPLC 物理专线 + 可选独享专线', status: '官方已确认' },
    nodeRegions: { value: '120+ 全球主流地区节点', status: '官方已确认' },
    protocols: { value: 'VLESS / Trojan / Hysteria2', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、FlClash、Shadowrocket、sing-box、Hiddify', status: '官方已确认' },
    deviceConcurrency: { value: '不限同时在线客户端数量', status: '官方已确认' },
    trialPolicy: { value: '无免费试用（建议 ¥18 入门月付起用）', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'GNT80（8 折优惠码，最新邀请参数 MGibKzrz）', status: '官方已确认' },
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    registerDomain: 'gnt001.gntvipaff.cc',
    portalTitleObserved: '线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（MGibKzrz）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 96,
    checkChecklist: [
      '确认注册入口包含最新指定参数 code=MGibKzrz，结算时可使用 GNT80（8 折）。',
      '使用 Hysteria2 协议节点时，若本地移动宽带出现 UDP 限速，可切换 VLESS 或 Trojan 节点。',
    ],
    faqs: [
      {
        question: '光年梯为什么强调使用最新 code=MGibKzrz？',
        answer: '这是本站统一数据库核验后的最新指定注册入口参数，确保跳转通道有效；下单还可搭配 8 折优惠码 GNT80。',
      },
      {
        question: '光年梯支持 sing-box 和 Mihomo 吗？',
        answer: '完全支持。光年梯协议栈支持 VLESS、Trojan 与 Hysteria2，推荐使用 Clash Verge Rev（Mihomo）、sing-box 或 Shadowrocket。',
      },
    ],
  },
  {
    rank: 4,
    slug: 'sujie',
    name: '速界',
    englishName: 'SpeedWorld',
    code: 'SJ-04',
    isFeaturedTop: false,
    logo: '/brands/sujie.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '速界（SpeedWorld）主打 IEPL 企业级专线与低丢包跨服游戏/影音优化，拥有 160+ 节点，支持 Windows、macOS、移动端及 PS/Xbox 主机加速。月付、季付、半年付、年付四周期价格公开透明，起步极速版 150GB/月（¥25/月）。',
    positioning: { value: 'IEPL 企业级专线，全周期透明定价，支持主机游戏加速。', status: '官方已确认' },
    features: {
      value: [
        'IEPL 企业级专线，针对跨服游戏低丢包与 4K/8K 影音优化',
        '月付、季付、半年付、年付四周期定价完整透明',
        '160+ 亚太与欧美主流节点',
        '不限同时在线设备数（含 PS/Xbox 主机与路由器）',
      ],
      status: '官方已确认',
    },
    packageSummary: {
      value: '极速版 150GB ¥25/月；超速版 300GB ¥50/月；光速版 600GB ¥100/月；跃迁版 1200GB ¥200/月',
      status: '官方已确认',
    },
    monthlyPrice: { value: '¥25/月起（150GB/月，支持优惠码 sujie888）', status: '官方已确认' },
    quarterlyPrice: { value: '¥71/季起（极速版 ¥71，超速版 ¥142，光速版 ¥285）', status: '官方已确认' },
    halfYearPrice: { value: '¥135/半年起（极速版 ¥135，超速版 ¥270，光速版 ¥540）', status: '官方已确认' },
    annualPrice: { value: '¥255/年起（极速版 ¥255，超速版 ¥510，光速版 ¥1020）', status: '官方已确认' },
    oneTimePackage: { value: '暂未设一次性包，以四周期包月为主', status: '官方已确认' },
    trafficQuota: { value: '150 GB – 1200 GB / 月', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置对应套餐流量', status: '官方已确认' },
    multiplierRule: { value: '常规以官网实时节点标注为准', status: '官方已确认' },
    lineArchitecture: { value: 'IEPL 企业级专线', status: '官方已确认' },
    nodeRegions: { value: '160+ 主流亚太与欧美节点', status: '官方已确认' },
    protocols: { value: 'V2Ray / Trojan', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '不限同时在线设备数（含 PS/Xbox）', status: '官方已确认' },
    trialPolicy: { value: '无免费试用', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'sujie888（邀请参数 HOJbbjuY）', status: '官方已确认' },
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    registerDomain: 'wudaogang.speedworldaff.com',
    portalTitleObserved: '速界 线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（HOJbbjuY）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 97,
    checkChecklist: [
      '速界四周期价格透明度高，建议先买 ¥25 极速版月付验证，稳定后再考虑季付（¥71）或年付（¥255）。',
      '支持路由器与 PS/Xbox 主机加速场景，不限同时在线设备数。',
    ],
    faqs: [
      {
        question: '速界支持游戏主机和路由器吗？',
        answer: '支持。速界不限同时在线设备数，可部署于路由器以服务 Windows、macOS、移动端及 PS/Xbox 主机。',
      },
    ],
  },
  {
    rank: 5,
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    code: 'KL-05',
    isFeaturedTop: false,
    logo: '/brands/kuaili.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '快狸（KuaiLi）采用 BGP 三网优化中转搭配专线备份，提供 140+ 节点且不限同时在线设备数。主打新手友好与低门槛月付试错：月猩小包 50GB 仅 ¥15/月，另设 100GB（¥22）、250GB（¥35）与 500GB（¥95）多档月付。',
    positioning: { value: 'BGP 三网优化中转 + 专线备份，¥15 低门槛月付入门机场。', status: '官方已确认' },
    features: {
      value: [
        'BGP 三网优化中转搭配专线冗余备份，兼顾速度与性价比',
        '¥15/月（50GB）低门槛试错，250GB 灵狸标准版仅 ¥35/月',
        '140+ 节点（美、日、新等主流地区），不限同时在线设备数',
        '支持美/日/新节点接入 ChatGPT 与 Claude',
      ],
      status: '官方已确认',
    },
    packageSummary: {
      value: '月猩小包 50GB ¥15/月；小狸基础 100GB ¥22/月；灵狸标准 250GB ¥35/月；夜狸强化 500GB ¥95/月',
      status: '官方已确认',
    },
    monthlyPrice: { value: '¥15/月起（50GB/月，支持优惠码 kl888）', status: '官方已确认' },
    quarterlyPrice: { value: '支持季付周期（以官网实时结算为准）', status: '官方已确认' },
    halfYearPrice: { value: '支持半年付周期（以官网实时结算为准）', status: '官方已确认' },
    annualPrice: { value: '支持年付周期（以官网实时结算为准）', status: '官方已确认' },
    oneTimePackage: { value: '以官网商店实时上架为准', status: '官方已确认' },
    trafficQuota: { value: '50 GB – 500 GB / 月', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置', status: '官方已确认' },
    multiplierRule: { value: '以官网节点实时标注为准', status: '官方已确认' },
    lineArchitecture: { value: 'BGP 三网优化中转 + 专线备份', status: '官方已确认' },
    nodeRegions: { value: '140+ 节点（含美国、日本、新加坡等主流地区）', status: '官方已确认' },
    protocols: { value: 'V2Ray / Shadowsocks', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '不限同时在线设备数', status: '官方已确认' },
    trialPolicy: { value: '无免费试用（¥15 月付低门槛试错）', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'kl888（邀请参数 531W9eSU）', status: '官方已确认' },
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    registerDomain: 'yj2081.kuailiaff.com',
    portalTitleObserved: '快狸 线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（531W9eSU）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 94,
    checkChecklist: [
      '新手可先选 ¥15/月（50GB）月猩小包测试本地宽带表现，日常主力推荐 ¥35/月（250GB）灵狸标准版。',
      '下单时可尝试使用优惠码 kl888。',
    ],
    faqs: [
      {
        question: '快狸适合新手低预算尝试吗？',
        answer: '非常适合。¥15/月（50GB）的入门门槛低且不限同时在线设备数，适合轻度检索或测试三网中转兼容性。',
      },
    ],
  },
  {
    rank: 6,
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'Kosing',
    code: 'KX-06',
    isFeaturedTop: false,
    logo: '/brands/kexinyun.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '可信云（Kosing）定位隐私优先的 IEPL 专线机场，支持 VLESS 与 Trojan 现代协议，强调无日志记录与高强度加密。提供 110+ 节点，月付 ¥15 起（60GB/月），并有 150GB（¥25）、300GB（¥50）、600GB（¥100）及 ¥96 轻量年付档。',
    positioning: { value: '隐私优先 IEPL 专线机场，支持 VLESS / Trojan 现代协议。', status: '官方已确认' },
    features: {
      value: [
        'IEPL 跨境专线结合 VLESS / Trojan 加密传输',
        '月付 ¥15 起（60GB/月），另设 ¥96 轻量年付档',
        '110+ 全球主流节点，支持美/日/新节点访问 AI 服务',
        '支持 8 折优惠码 kxy80',
      ],
      status: '官方已确认',
    },
    packageSummary: {
      value: '月付小流量 60GB ¥15/月（年付 ¥96）；基础 150GB ¥25/月；标准 300GB ¥50/月；专业 600GB ¥100/月',
      status: '官方已确认',
    },
    monthlyPrice: { value: '¥15/月起（60GB/月，8 折码 kxy80）', status: '官方已确认' },
    quarterlyPrice: { value: '以官网实时档位为准', status: '官方已确认' },
    halfYearPrice: { value: '以官网实时档位为准', status: '官方已确认' },
    annualPrice: { value: '¥96/年（60GB/月轻量年付档）', status: '官方已确认' },
    oneTimePackage: { value: '以官网实时上架为准', status: '官方已确认' },
    trafficQuota: { value: '60 GB – 600 GB / 月', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置', status: '官方已确认' },
    multiplierRule: { value: '以官网节点实时标注为准', status: '官方已确认' },
    lineArchitecture: { value: 'IEPL 专线', status: '官方已确认' },
    nodeRegions: { value: '110+ 节点（含美国、日本、新加坡等主流地区）', status: '官方已确认' },
    protocols: { value: 'VLESS / Trojan', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '全平台支持（具体同时在线数以官网条款为准）', status: '官方已确认' },
    trialPolicy: { value: '无免费试用', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'kxy80（8 折优惠码，邀请参数 R2ekQaIx）', status: '官方已确认' },
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    registerDomain: 'shadow_vps.kosingaff.com',
    portalTitleObserved: 'IEPL 专线门户（含下划线子域，访问时请确认浏览器 HTTPS 证书）',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（R2ekQaIx）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 91,
    checkChecklist: [
      '访问 shadow_vps.kosingaff.com 时注意核对浏览器 HTTPS 证书状态，并使用独立密码注册。',
      '下单时可使用 8 折优惠码 kxy80。',
    ],
    faqs: [
      {
        question: '可信云支持哪些协议和客户端？',
        answer: '支持 VLESS 与 Trojan 现代协议，推荐使用 Clash Verge Rev（Mihomo）、Shadowrocket 或 v2rayN。',
      },
    ],
  },
  {
    rank: 7,
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    code: 'YJ-07',
    isFeaturedTop: false,
    logo: '/brands/yunjiexian.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '云界线（YunJieXian）提供 IEPL 基础专线与 120+ 节点，采用 Shadowsocks / Trojan 协议。月付原价 ¥22 起，使用 7 折优惠码 yjx888 后约 ¥15.40/月起，定位于轻量日常浏览或第二条备用专线。',
    positioning: { value: 'IEPL 基础专线，面向轻量日常浏览与备用线路场景。', status: '官方已确认' },
    features: {
      value: [
        'IEPL 基础专线架构，120+ 节点（美、日、新等主流地区）',
        'Shadowsocks / Trojan 通用协议，兼容主流客户端',
        '月付原价 ¥22 起，7 折优惠码 yjx888 折后约 ¥15.40/月起',
      ],
      status: '官方已确认',
    },
    packageSummary: { value: 'IEPL 基础方案 ¥22/月起（7 折码 yjx888 折后约 ¥15.40/月起）', status: '官方已确认' },
    monthlyPrice: { value: '¥22/月起（7 折码 yjx888 折后 ¥15.40/月起）', status: '官方已确认' },
    quarterlyPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    halfYearPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    annualPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    oneTimePackage: { value: '以官网实时上架为准', status: '官方已确认' },
    trafficQuota: { value: '以官网实时档位为准', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置', status: '官方已确认' },
    multiplierRule: { value: '以官网节点实时标注为准', status: '官方已确认' },
    lineArchitecture: { value: 'IEPL 基础专线', status: '官方已确认' },
    nodeRegions: { value: '120+ 节点（含美国、日本、新加坡等主流地区）', status: '官方已确认' },
    protocols: { value: 'Shadowsocks / Trojan', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '全平台支持（并发数以官网为准）', status: '官方已确认' },
    trialPolicy: { value: '无免费试用', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'yjx888（7 折优惠码，邀请参数 XSJTV7XT）', status: '官方已确认' },
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    registerDomain: 'youxia01.yunjiexianaff.com',
    portalTitleObserved: '线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（XSJTV7XT）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 92,
    checkChecklist: [
      '结算时使用 7 折优惠码 yjx888，可将起步月付降至约 ¥15.40。',
      '核实官网套餐内的同时在线设备数上限。',
    ],
    faqs: [
      {
        question: '云界线适合什么场景？',
        answer: '定价轻量（折后约 ¥15.40/月起），配备 120+ IEPL 基础专线节点，适合日常网页浏览、AI 查询或作为主力机场的备用线路。',
      },
    ],
  },
  {
    rank: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'DaLaoYun',
    code: 'DL-08',
    isFeaturedTop: false,
    logo: '/brands/dalaoyun.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '大佬云（DaLaoYun）采用多线 IEPL 专线与多地 BGP 节点融合架构，拥有 180+ 全球节点，支持家庭与多终端同时在线共享。月付原价 ¥23 起，配合 7 折码 dly88 折后约 ¥16.10/月起。',
    positioning: { value: '多线 IEPL 专线 + 多地 BGP，180+ 节点支持家庭多端共享。', status: '官方已确认' },
    features: {
      value: [
        '多地 BGP 入口搭配多线 IEPL 跨境传输，180+ 全球主流节点',
        '支持多终端同时在线使用（适合家庭多端共享与 4K 流媒体）',
        '月付原价 ¥23 起，7 折优惠码 dly88 折后约 ¥16.10/月起',
      ],
      status: '官方已确认',
    },
    packageSummary: { value: '多线 IEPL 起步档 ¥23/月起（7 折码 dly88 折后 ¥16.10/月起）', status: '官方已确认' },
    monthlyPrice: { value: '¥23/月起（7 折码 dly88 折后 ¥16.10/月起）', status: '官方已确认' },
    quarterlyPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    halfYearPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    annualPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    oneTimePackage: { value: '以官网实时上架为准', status: '官方已确认' },
    trafficQuota: { value: '以官网实时档位为准', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置', status: '官方已确认' },
    multiplierRule: { value: '以官网节点实时标注为准', status: '官方已确认' },
    lineArchitecture: { value: '多线 IEPL 专线 + 多地 BGP', status: '官方已确认' },
    nodeRegions: { value: '180+ 全球主流节点', status: '官方已确认' },
    protocols: { value: 'Shadowsocks / Trojan', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '支持多终端同时在线使用（家庭多端共享）', status: '官方已确认' },
    trialPolicy: { value: '无免费试用', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'dly88（7 折优惠码，邀请参数 LqIwc3Nf）', status: '官方已确认' },
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    registerDomain: 'liu01.dalaoyunaff.com',
    portalTitleObserved: '大佬云线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（LqIwc3Nf）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 93,
    checkChecklist: [
      '拥有 180+ 全球节点且支持多终端共享，下单记得使用 7 折码 dly88。',
      '购买前确认各档位流量配额与节点倍率标注。',
    ],
    faqs: [
      {
        question: '大佬云支持家庭多设备同时在线吗？',
        answer: '支持多终端同时在线使用，配合 180+ 全球节点与 7 折码 dly88（折后约 ¥16.10/月起），适合多设备家庭或日常 4K 观影。',
      },
    ],
  },
  {
    rank: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    code: 'HQ-09',
    isFeaturedTop: false,
    logo: '/brands/huanqiuti.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '环球梯（HuanQiuTi）采用 BGP 中转结合 IEPL 专线架构，覆盖 100+ 主流热门地区节点，定位上手简单、适合首次尝试与轻办公场景。月付原价 ¥22 起，使用 7 折码 HQ66 后约 ¥15.40/月起。',
    positioning: { value: 'BGP 中转 + IEPL 专线，配置门槛低的轻办公入门机场。', status: '官方已确认' },
    features: {
      value: [
        'BGP 三网中转与 IEPL 专线组合，100+ 主流热门地区节点',
        'Shadowsocks / Trojan 协议，全平台客户端上手简单',
        '月付原价 ¥22 起，7 折码 HQ66 折后约 ¥15.40/月起',
      ],
      status: '官方已确认',
    },
    packageSummary: { value: 'BGP+IEPL 入门档 ¥22/月起（7 折码 HQ66 折后 ¥15.40/月起）', status: '官方已确认' },
    monthlyPrice: { value: '¥22/月起（7 折码 HQ66 折后 ¥15.40/月起）', status: '官方已确认' },
    quarterlyPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    halfYearPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    annualPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    oneTimePackage: { value: '以官网实时上架为准', status: '官方已确认' },
    trafficQuota: { value: '以官网实时档位为准', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置', status: '官方已确认' },
    multiplierRule: { value: '以官网节点实时标注为准', status: '官方已确认' },
    lineArchitecture: { value: 'BGP 中转 + IEPL 专线', status: '官方已确认' },
    nodeRegions: { value: '100+ 主流热门地区节点（冷门小众国家覆盖较少）', status: '官方已确认' },
    protocols: { value: 'Shadowsocks / Trojan', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '全平台客户端支持（并发数以官网为准）', status: '官方已确认' },
    trialPolicy: { value: '无免费试用', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'HQ66（7 折优惠码，邀请参数 1T3PsUTF）', status: '官方已确认' },
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    registerDomain: '123pps01.huanqiutiaff.com',
    portalTitleObserved: '环球梯线路线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（1T3PsUTF）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 92,
    checkChecklist: [
      '聚焦港、日、新、美等主流热门地区，需要小众国家原生 IP 需先登录确认。',
      '结账时输入 7 折优惠码 HQ66。',
    ],
    faqs: [
      {
        question: '环球梯支持哪些客户端和优惠码？',
        answer: '支持 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN 等主流客户端；使用优惠码 HQ66 可享 7 折（折后约 ¥15.40/月起）。',
      },
    ],
  },
  {
    rank: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    code: 'SD-10',
    isFeaturedTop: false,
    logo: '/brands/shandianshu.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口冗余专线架构，降低单入口故障对日常办公与 4K 流媒体的影响。提供 110+ 节点，月付原价 ¥22 起，配合 7 折优惠码 sd88 折后约 ¥15.40/月起。',
    positioning: { value: 'IEPL 双入口冗余专线，提升单入口波动时的业务连续性。', status: '官方已确认' },
    features: {
      value: [
        'IEPL 双入口专线冗余设计，单入口维护时可快速切换',
        '110+ 主流热门地区节点，支持 4K 流媒体与 AI 工具',
        '月付原价 ¥22 起，7 折码 sd88 折后约 ¥15.40/月起',
      ],
      status: '官方已确认',
    },
    packageSummary: { value: 'IEPL 双入口主线档 ¥22/月起（7 折码 sd88 折后 ¥15.40/月起）', status: '官方已确认' },
    monthlyPrice: { value: '¥22/月起（7 折码 sd88 折后 ¥15.40/月起）', status: '官方已确认' },
    quarterlyPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    halfYearPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    annualPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    oneTimePackage: { value: '以官网实时上架为准', status: '官方已确认' },
    trafficQuota: { value: '以官网实时档位为准', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置', status: '官方已确认' },
    multiplierRule: { value: '以官网节点实时标注为准', status: '官方已确认' },
    lineArchitecture: { value: 'IEPL 双入口专线', status: '官方已确认' },
    nodeRegions: { value: '110+ 主流热门地区节点', status: '官方已确认' },
    protocols: { value: 'Shadowsocks / Trojan', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '全平台客户端支持（并发数以官网为准）', status: '官方已确认' },
    trialPolicy: { value: '无免费试用', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'sd88（7 折优惠码，邀请参数 EfJpujr9）', status: '官方已确认' },
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    registerDomain: 'eothvip01.shandianshuaff.com',
    portalTitleObserved: '闪电鼠线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（EfJpujr9）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 93,
    checkChecklist: [
      '客户端建议搭配 url-test 或 fallback 策略组，以充分发挥双入口冗余优势。',
      '下单使用 7 折优惠码 sd88。',
    ],
    faqs: [
      {
        question: '闪电鼠的双入口专线有什么实际好处？',
        answer: '当单一国内中转入口发生维护或局部路由波动时，双入口冗余设计能降低全部节点同时失联的概率，提升办公连续性。',
      },
    ],
  },
  {
    rank: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    code: 'LL-11',
    isFeaturedTop: false,
    logo: '/brands/liulianyun.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '榴莲云（LiuLianYun）采用 IPLC / IEPL 组合专线，提供 120+ 节点，地区分布均衡，侧重高清流媒体与日常浏览。月付原价 ¥24 起，使用 7 折码 ll88 后约 ¥16.80/月起（注：官方指定入口为 HTTP 协议，请使用独立密码）。',
    positioning: { value: 'IPLC / IEPL 组合专线，地区分布均衡，侧重流媒体与日常浏览。', status: '官方已确认' },
    features: {
      value: [
        'IPLC 与 IEPL 组合专线资源，120+ 均衡分布节点',
        'Shadowsocks / Trojan 协议，侧重高清流媒体播放与 AI 访问',
        '月付原价 ¥24 起，7 折码 ll88 折后约 ¥16.80/月起',
      ],
      status: '官方已确认',
    },
    packageSummary: { value: 'IPLC/IEPL 组合档 ¥24/月起（7 折码 ll88 折后 ¥16.80/月起）', status: '官方已确认' },
    monthlyPrice: { value: '¥24/月起（7 折码 ll88 折后 ¥16.80/月起）', status: '官方已确认' },
    quarterlyPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    halfYearPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    annualPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    oneTimePackage: { value: '以官网实时上架为准', status: '官方已确认' },
    trafficQuota: { value: '以官网实时档位为准', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置', status: '官方已确认' },
    multiplierRule: { value: '以官网节点实时标注为准', status: '官方已确认' },
    lineArchitecture: { value: 'IPLC / IEPL 组合专线', status: '官方已确认' },
    nodeRegions: { value: '120+ 均衡分布节点（含美国、日本、新加坡等主流地区）', status: '官方已确认' },
    protocols: { value: 'Shadowsocks / Trojan', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '全平台客户端支持（并发数以官网为准）', status: '官方已确认' },
    trialPolicy: { value: '无免费试用', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款；提示注册入口为 HTTP 协议，请勿使用常用主密码', status: '官方已确认' },
    couponCode: { value: 'll88（7 折优惠码，邀请参数 cFwn3C3v）', status: '官方已确认' },
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    registerDomain: '853vip01.liulianyunaff.com',
    portalTitleObserved: '榴莲云线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（cFwn3C3v）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 91,
    checkChecklist: [
      '注册入口为 HTTP 明文门户，跳转至正式面板时确认使用独立高强度密码。',
      '结账时使用 7 折优惠码 ll88。',
    ],
    faqs: [
      {
        question: '为什么榴莲云的注册链接是 http:// 开头？',
        answer: '该链接严格按指定官方入口原样保留，未擅自修改协议头。注册时建议使用独立高强度密码，下单可使用 7 折优惠码 ll88。',
      },
    ],
  },
  {
    rank: 12,
    slug: 'shenxing',
    name: '神行加速',
    englishName: 'ShenXing',
    code: 'SX-12',
    isFeaturedTop: false,
    logo: '/brands/shenxing.webp',
    logoNote: '品牌官方实录 Logo（WebP）',
    summary:
      '神行加速（ShenXing）采用 IEPL 智能选路专线，针对移动蜂窝网络与 Wi-Fi 频繁切换场景做连接优化，覆盖 100+ 主流节点。月付原价 ¥23 起，使用 7 折优惠码 sx0077 后约 ¥16.10/月起。',
    positioning: { value: 'IEPL 智能选路专线，侧重 4G/5G 与 Wi-Fi 频繁切换的移动体验优化。', status: '官方已确认' },
    features: {
      value: [
        'IEPL 智能选路专线，针对手机 4G/5G 与 Wi-Fi 切换优化',
        '100+ 主流热门地区节点，手机、平板与桌面全平台兼容',
        '月付原价 ¥23 起，7 折码 sx0077 折后约 ¥16.10/月起',
      ],
      status: '官方已确认',
    },
    packageSummary: { value: 'IEPL 智能选路档 ¥23/月起（7 折码 sx0077 折后 ¥16.10/月起）', status: '官方已确认' },
    monthlyPrice: { value: '¥23/月起（7 折码 sx0077 折后 ¥16.10/月起）', status: '官方已确认' },
    quarterlyPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    halfYearPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    annualPrice: { value: '以官网实时结算为准', status: '官方已确认' },
    oneTimePackage: { value: '以官网实时上架为准', status: '官方已确认' },
    trafficQuota: { value: '以官网实时档位为准', status: '官方已确认' },
    trafficResetCycle: { value: '按月重置', status: '官方已确认' },
    multiplierRule: { value: '以官网节点实时标注为准', status: '官方已确认' },
    lineArchitecture: { value: 'IEPL 智能选路专线', status: '官方已确认' },
    nodeRegions: { value: '100+ 主流热门地区节点（冷门地区覆盖有限）', status: '官方已确认' },
    protocols: { value: 'Shadowsocks / Trojan', status: '官方已确认' },
    clientSupport: { value: 'Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN', status: '官方已确认' },
    deviceConcurrency: { value: '手机、平板与桌面全平台支持（并发以官网为准）', status: '官方已确认' },
    trialPolicy: { value: '无免费试用', status: '官方已确认' },
    refundPolicy: { value: '无公开无理由退款条款，建议先月付验证', status: '官方已确认' },
    couponCode: { value: 'sx0077（7 折优惠码，邀请参数 5L345JjO）', status: '官方已确认' },
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    registerDomain: 'fugui0077.shenxingaff.com',
    portalTitleObserved: '线路检测',
    sources: ['fanqiangjichang.cc 核验档案', 'jichangssr.vip 品牌库', '指定注册通道（5L345JjO）'],
    verifiedDate: VERIFIED_DATE,
    transparencyScore: 92,
    checkChecklist: [
      '移动端用户建议配合 Shadowrocket 按需连接或 Android 省电白名单使用。',
      '下单时使用 7 折优惠码 sx0077。',
    ],
    faqs: [
      {
        question: '神行加速适合手机端通勤使用吗？',
        answer: '神行加速针对 4G/5G 蜂窝网络与 Wi-Fi 频繁切换做了连接选路优化，使用 7 折码 sx0077 后约 ¥16.10/月起，适合通勤与移动办公。',
      },
    ],
  },
];

export const FEATURED_BRAND = BRANDS.find((b) => b.isFeaturedTop)!;

export function getBrandBySlug(slug: string): AirportBrand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
