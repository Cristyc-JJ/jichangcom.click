export interface ChangelogEntry {
  date: string;
  category: '品牌档案' | '套餐核验' | '线路资料' | '内容矩阵' | '系统架构';
  title: string;
  detail: string;
  targetUrl?: string;
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: '2026-12-15',
    category: '品牌档案',
    title: '完成 12 家机场品牌统一数据库初始化与注册入口核验',
    detail:
      '建立 src/data/brands.ts 单一数据源，确立边缘节点（EdgeNova）为全站唯一重点主推，更新光年梯指定注册参数为 MGibKzrz，并如实记录可信云 TLS 证书校验提示与榴莲云 HTTP 入口协议特征。',
    targetUrl: '/brands/',
  },
  {
    date: '2026-12-15',
    category: '套餐核验',
    title: '明确未公开静态套餐字段标注规范',
    detail:
      '核验 12 家注册门户均为前端渲染线路检测入口，未公开静态价格表；所有未在公开页面读取到的月付/年付价格与节点数统一标注为“暂待核实”或“官方未公开”，杜绝虚构数据。',
    targetUrl: '/compare/',
  },
  {
    date: '2026-12-15',
    category: '系统架构',
    title: '上线「全球网络航线控制台」原创 UI 与 SVG 品牌标识',
    detail:
      '完成站内原创几何 Logo、12 家品牌展示标识、3D 全球网络拓扑视觉装置及 Pagefind 全站静态索引集成。',
    targetUrl: '/',
  },
  {
    date: '2026-12-15',
    category: '内容矩阵',
    title: '发布首批 30 篇核心专栏长文与 12 份品牌深度档案',
    detail:
      '覆盖核心机场推荐、套餐价格计算、IPLC/IEPL/BGP 线路技术、购前风险控制及 Clash Verge Rev / Mihomo / Shadowrocket / sing-box 客户端教程。',
    targetUrl: '/blog/',
  },
];
