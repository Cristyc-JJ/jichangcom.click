import { BRANDS, type AirportBrand } from './brands';

export interface RankingMethodology {
  title: string;
  disclaimer: string;
  transparencyCriteria: { label: string; weight: string; description: string }[];
}

export const RANKING_METHODOLOGY: RankingMethodology = {
  title: '机场排行榜展示顺序与透明度评价方法',
  disclaimer:
    '重要声明：本榜单展示顺序按本站收录与商业主推规划排列（边缘节点 EdgeNova 为全站唯一重点主推），不代表经过独立第三方统一测速验证的客观速度或稳定性排名。未获取官方公开实测数据时，本站绝不编造测速跑分或可用率百分比。',
  transparencyCriteria: [
    {
      label: '官方入口可达性',
      weight: '30%',
      description: '核验指定注册链接的 HTTP 响应状态、TLS 证书与门户页面可访问性。',
    },
    {
      label: '品牌标识与主体清晰度',
      weight: '20%',
      description: '核对门户标题与品牌名称是否一致，是否存在域名跳转异常或混淆信息。',
    },
    {
      label: '套餐与规则公开度',
      weight: '30%',
      description: '评估未登录状态下是否公开套餐价格、流量配额、倍率与退款/试用说明。',
    },
    {
      label: '持续核验与更新记录',
      weight: '20%',
      description: '记录最近一次资料核验时间与入口参数变更情况（如光年梯 MGibKzrz）。',
    },
  ],
};

export function getRankedBrands(): AirportBrand[] {
  return [...BRANDS].sort((a, b) => a.rank - b.rank);
}
