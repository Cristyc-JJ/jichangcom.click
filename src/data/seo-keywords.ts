export interface SeoKeywordEntry {
  url: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  title: string;
  description: string;
  h1: string;
  topic: string;
  internalLinks: string[];
}

export const SEO_KEYWORDS: SeoKeywordEntry[] = [
  {
    url: '/',
    primaryKeyword: '机场推荐',
    secondaryKeywords: ['2026机场推荐', '2027机场推荐', '稳定机场推荐', '高速机场推荐'],
    searchIntent: '综合决策入口：寻找靠谱机场推荐、了解重点主推品牌与横向对比导航',
    title: '机场推荐：高速、稳定、好用的机场品牌与套餐对比 | jichangcom.click',
    description:
      'jichangcom.click 机场推荐控制中心，持续整理 12 家机场品牌档案、套餐价格对比、线路协议知识与客户端订阅教程，重点推荐边缘节点 EdgeNova。',
    h1: '机场推荐：高速、稳定、好用的机场品牌与套餐对比',
    topic: '首页总览',
    internalLinks: ['/recommendation/', '/ranking/', '/brands/edgenova/', '/compare/'],
  },
  {
    url: '/recommendation/',
    primaryKeyword: '高速机场推荐',
    secondaryKeywords: ['稳定机场推荐', '高性价比机场推荐', '好用机场推荐', '2026机场推荐', '2027机场推荐'],
    searchIntent: '按场景挑选机场：对比高速、稳定、高性价比等不同选购维度',
    title: '2026–2027 机场推荐专题：高速、稳定与高性价比选购维度 | 机场',
    description:
      '围绕高速体验、稳定性、高性价比与新手易用性四大维度拆解机场推荐标准，并提供 12 家收录机场的核验状态与选购建议。',
    h1: '2026–2027 机场推荐专题：按高速、稳定与性价比维度挑选',
    topic: '机场推荐',
    internalLinks: ['/ranking/', '/compare/', '/buying-guide/', '/brands/edgenova/'],
  },
  {
    url: '/ranking/',
    primaryKeyword: '机场排行榜',
    secondaryKeywords: ['机场推荐排行', '12家机场榜单', '机场透明度评分'],
    searchIntent: '查看完整机场推荐榜单与各品牌基础核验状态',
    title: '2026 专业机场推荐排行榜：12 家机场品牌档案与透明度核验 | 机场',
    description:
      '展示边缘节点等 12 家机场品牌的完整榜单，明确披露商业主推顺序、资料核验状态与注册入口，拒绝虚构测速跑分。',
    h1: '专业机场推荐排行榜（12 家收录品牌）',
    topic: '机场排行榜',
    internalLinks: ['/brands/', '/compare/', '/brands/edgenova/', '/faq/'],
  },
  {
    url: '/brands/',
    primaryKeyword: '机场品牌',
    secondaryKeywords: ['机场品牌档案', '机场数据库', '边缘节点', '极连云', '光年梯'],
    searchIntent: '检索特定机场品牌资料、核验状态与官方指定入口',
    title: '机场品牌档案库：12 家机场品牌资料与核验状态总览 | 机场',
    description:
      '统一收录边缘节点、极连云、光年梯、速界、快狸、可信云、云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速 12 家品牌档案。',
    h1: '机场品牌档案库（12 家统一数据库）',
    topic: '品牌档案',
    internalLinks: ['/brands/edgenova/', '/ranking/', '/compare/'],
  },
  {
    url: '/reviews/',
    primaryKeyword: '机场评测',
    secondaryKeywords: ['机场深度评测', '机场核验记录', '机场透明度评测'],
    searchIntent: '查看各机场品牌的客观评测框架、核验记录与购前风险提示',
    title: '机场评测中心：12 家机场品牌核验评测与购前检查 | 机场',
    description:
      '基于入口可达性、条款透明度、倍率披露与客户端兼容性建立的机场评测中心，直达 12 家品牌深度档案。',
    h1: '机场评测中心：资料核验与品牌深度档案',
    topic: '机场评测',
    internalLinks: ['/brands/edgenova/', '/ranking/', '/buying-guide/'],
  },
  {
    url: '/compare/',
    primaryKeyword: '机场套餐对比',
    secondaryKeywords: ['机场套餐价格', '机场流量对比', '机场倍率', '机场设备并发'],
    searchIntent: '横向比较月付/季付/半年付/年付、流量配额、倍率与设备限制',
    title: '机场套餐价格与流量倍率对比中心（12 家横向对照）| 机场',
    description:
      '交互式机场套餐对比工具，支持按核验状态、周期支持与倍率说明筛选 12 家机场品牌，辅助计算真实流量单价。',
    h1: '机场套餐价格、流量与倍率对比中心',
    topic: '套餐对比',
    internalLinks: ['/ranking/', '/brands/', '/blog/'],
  },
  {
    url: '/stability/',
    primaryKeyword: '高速与稳定机场',
    secondaryKeywords: ['稳定机场怎么选', '机场晚高峰稳定性', '延迟抖动丢包'],
    searchIntent: '理解决定机场高速与稳定的底层网络指标与测试方法',
    title: '高速与稳定机场评估标准：延迟、抖动、丢包与晚高峰验证 | 机场',
    description:
      '解析机场高速与稳定的技术成因，说明如何区分运营商差异、晚高峰拥塞与真实带宽上限。',
    h1: '高速与稳定机场评估：延迟、抖动与晚高峰实测方法',
    topic: '高速与稳定',
    internalLinks: ['/protocols/', '/recommendation/', '/blog/'],
  },
  {
    url: '/protocols/',
    primaryKeyword: '机场线路与协议',
    secondaryKeywords: ['IPLC', 'IEPL', 'BGP中转', '机场直连与中转区别'],
    searchIntent: '学习 IPLC、IEPL、BGP 中转与主流代理协议的技术原理',
    title: '机场线路与协议专题：IPLC、IEPL、BGP 中转及协议解析 | 机场',
    description:
      '系统讲解 IPLC/IEPL 专线、BGP 多线中转、直连线路的区别，以及主流代理协议在不同网络环境下的特点。',
    h1: '机场线路与协议专题：IPLC、IEPL 与 BGP 中转解析',
    topic: '线路与协议',
    internalLinks: ['/knowledge/', '/stability/', '/guides/'],
  },
  {
    url: '/buying-guide/',
    primaryKeyword: '机场选购指南',
    secondaryKeywords: ['机场怎么选', '机场购买前检查', '机场避坑指南'],
    searchIntent: '获取系统化的机场选购流程、防跑路与风险控制清单',
    title: '机场选购指南：购前 6 项检查清单与避坑原则 | 机场',
    description:
      '从预算规划、流量计算、短周期试用到订阅安全习惯，提供一份可落地的机场选购决策清单。',
    h1: '机场选购指南：如何理性评估并选择适合自己的机场',
    topic: '机场选购指南',
    internalLinks: ['/compare/', '/recommendation/', '/faq/'],
  },
  {
    url: '/knowledge/',
    primaryKeyword: '机场知识库',
    secondaryKeywords: ['机场基础知识', '流量倍率是什么意思', '订阅机制'],
    searchIntent: '查阅机场行业术语、倍率计算、节点地区与订阅更新机制',
    title: '机场知识库：基础概念、流量倍率、地区节点与订阅原理 | 机场',
    description:
      '面向新手与进阶用户的机场知识库，涵盖机场原理、流量倍率、节点地区缩写、订阅机制与并发规则。',
    h1: '机场知识库：核心概念与技术百科',
    topic: '机场知识库',
    internalLinks: ['/protocols/', '/guides/', '/blog/'],
  },
  {
    url: '/guides/',
    primaryKeyword: '机场客户端教程',
    secondaryKeywords: ['Clash Verge Rev教程', 'Shadowrocket教程', 'Mihomo教程', 'sing-box教程'],
    searchIntent: '查找 Windows/macOS/iOS/Android 客户端下载配置与订阅导入教程',
    title: '机场使用教程：Clash Verge Rev、Mihomo、Shadowrocket 与 sing-box 指南 | 机场',
    description:
      '覆盖 Windows、macOS、iOS、Android 全平台主流客户端的机场订阅导入、自动更新与常见故障排查教程。',
    h1: '机场使用教程与全平台客户端配置指南',
    topic: '使用教程',
    internalLinks: ['/knowledge/', '/faq/', '/blog/'],
  },
  {
    url: '/faq/',
    primaryKeyword: '机场常见问题',
    secondaryKeywords: ['机场FAQ', '机场订阅打不开', '机场倍率怎么算'],
    searchIntent: '快速解决机场购买、订阅导入、倍率扣费与账号安全常见疑问',
    title: '机场常见问题解答（FAQ）：选购、订阅、倍率与故障排查 | 机场',
    description:
      '汇总机场推荐、套餐对比、资料核验标准、客户端导入及订阅安全的常见高频问题解答。',
    h1: '机场常见问题解答（FAQ）',
    topic: 'FAQ',
    internalLinks: ['/guides/', '/buying-guide/', '/ranking/'],
  },
  {
    url: '/blog/',
    primaryKeyword: '机场推荐文章',
    secondaryKeywords: ['机场评测文章', '机场线路科普', '机场客户端配置'],
    searchIntent: '浏览全部深度长文、选购专题与技术教程',
    title: '机场推荐与技术专栏：深度指南、线路解析与客户端教程 | 机场',
    description:
      '汇集 30+ 篇原创长文，覆盖机场推荐指南、套餐价格计算、IPLC/IEPL 线路科普、风险控制与全平台客户端教程。',
    h1: '机场推荐与技术专栏文章库',
    topic: '专栏文章',
    internalLinks: ['/recommendation/', '/knowledge/', '/guides/'],
  },
];
