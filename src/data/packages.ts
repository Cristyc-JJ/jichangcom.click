import { BRANDS, type AirportBrand, type VerificationStatus } from './brands';

export interface PackageComparisonRow {
  slug: string;
  rank: number;
  name: string;
  englishName?: string;
  isFeaturedTop: boolean;
  monthlyPrice: string;
  monthlyStatus: VerificationStatus;
  quarterlyPrice: string;
  halfYearPrice: string;
  annualPrice: string;
  oneTimePackage: string;
  trafficQuota: string;
  trafficResetCycle: string;
  multiplierRule: string;
  deviceConcurrency: string;
  trialPolicy: string;
  refundPolicy: string;
  registerUrl: string;
  verifiedDate: string;
}

export function getPackageComparisonRows(): PackageComparisonRow[] {
  return BRANDS.map((b: AirportBrand) => ({
    slug: b.slug,
    rank: b.rank,
    name: b.name,
    englishName: b.englishName,
    isFeaturedTop: b.isFeaturedTop,
    monthlyPrice: b.monthlyPrice.value,
    monthlyStatus: b.monthlyPrice.status,
    quarterlyPrice: b.quarterlyPrice.value,
    halfYearPrice: b.halfYearPrice.value,
    annualPrice: b.annualPrice.value,
    oneTimePackage: b.oneTimePackage.value,
    trafficQuota: b.trafficQuota.value,
    trafficResetCycle: b.trafficResetCycle.value,
    multiplierRule: b.multiplierRule.value,
    deviceConcurrency: b.deviceConcurrency.value,
    trialPolicy: b.trialPolicy.value,
    refundPolicy: b.refundPolicy.value,
    registerUrl: b.registerUrl,
    verifiedDate: b.verifiedDate,
  }));
}
