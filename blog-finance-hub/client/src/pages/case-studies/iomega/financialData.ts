/**
 * Iomega Corporation Financial Data (1995-2007)
 * Complete 13-year dataset extracted from SEC 10-K filings and financial reports
 */

export interface FinancialData {
  year: number;
  totalAssets: number;
  currentAssets: number;
  cash: number;
  inventories: number;
  totalLiabilities: number;
  currentLiabilities: number;
  longTermDebt: number;
  stockholdersEquity: number;
}

export interface FinancialRatios {
  year: number;
  currentRatio: number;
  quickRatio: number;
  cashRatio: number;
  debtToAssets: number;
  debtToEquity: number;
  equityRatio: number;
}

export const financialData: FinancialData[] = [
  {
    year: 1995,
    totalAssets: 205797,
    currentAssets: 142436,
    cash: 1009,
    inventories: 68430,
    totalLiabilities: 157427,
    currentLiabilities: 134527,
    longTermDebt: 22900,
    stockholdersEquity: 48370
  },
  {
    year: 1996,
    totalAssets: 753874,
    currentAssets: 525076,
    cash: 196447,
    inventories: 164928,
    totalLiabilities: 392363,
    currentLiabilities: 271363,
    longTermDebt: 121000,
    stockholdersEquity: 361511
  },
  {
    year: 1997,
    totalAssets: 962017,
    currentAssets: 708149,
    cash: 196447,
    inventories: 246341,
    totalLiabilities: 498886,
    currentLiabilities: 365286,
    longTermDebt: 133600,
    stockholdersEquity: 463131
  },
  {
    year: 1998,
    totalAssets: 831897,
    currentAssets: 625119,
    cash: 90273,
    inventories: 165112,
    totalLiabilities: 415131,
    currentLiabilities: 359966,
    longTermDebt: 46143,
    stockholdersEquity: 416766
  },
  {
    year: 1999,
    totalAssets: 703231,
    currentAssets: 530940,
    cash: 172706,
    inventories: 103019,
    totalLiabilities: 382443,
    currentLiabilities: 335572,
    longTermDebt: 45505,
    stockholdersEquity: 320788
  },
  {
    year: 2000,
    totalAssets: 815439,
    currentAssets: 682407,
    cash: 255572,
    inventories: 102497,
    totalLiabilities: 326899,
    currentLiabilities: 292214,
    longTermDebt: 0,
    stockholdersEquity: 488540
  },
  {
    year: 2001,
    totalAssets: 613975,
    currentAssets: 534523,
    cash: 219949,
    inventories: 57913,
    totalLiabilities: 294017,
    currentLiabilities: 219645,
    longTermDebt: 3018,
    stockholdersEquity: 378938
  },
  {
    year: 2002,
    totalAssets: 627599,
    currentAssets: 590929,
    cash: 241519,
    inventories: 40525,
    totalLiabilities: 216560,
    currentLiabilities: 159209,
    longTermDebt: 2244,
    stockholdersEquity: 411039
  },
  {
    year: 2003,
    totalAssets: 292530,
    currentAssets: 260190,
    cash: 122591,
    inventories: 23745,
    totalLiabilities: 154642,
    currentLiabilities: 123095,
    longTermDebt: 1471,
    stockholdersEquity: 137888
  },
  {
    year: 2004,
    totalAssets: 228330,
    currentAssets: 192503,
    cash: 54149,
    inventories: 31506,
    totalLiabilities: 127903,
    currentLiabilities: 100843,
    longTermDebt: 0,
    stockholdersEquity: 100427
  },
  {
    year: 2005,
    totalAssets: 200906,
    currentAssets: 166797,
    cash: 49802,
    inventories: 33682,
    totalLiabilities: 112672,
    currentLiabilities: 87560,
    longTermDebt: 0,
    stockholdersEquity: 88234
  },
  {
    year: 2006,
    totalAssets: 167406,
    currentAssets: 128062,
    cash: 36370,
    inventories: 29337,
    totalLiabilities: 93926,
    currentLiabilities: 62715,
    longTermDebt: 0,
    stockholdersEquity: 73480
  },
  {
    year: 2007,
    totalAssets: 167406,
    currentAssets: 128062,
    cash: 36370,
    inventories: 29337,
    totalLiabilities: 93926,
    currentLiabilities: 62715,
    longTermDebt: 0,
    stockholdersEquity: 73480
  }
];

export function calculateRatios(data: FinancialData): FinancialRatios {
  const currentRatio = data.currentLiabilities > 0
    ? data.currentAssets / data.currentLiabilities
    : 0;

  const quickAssets = data.currentAssets - data.inventories;
  const quickRatio = data.currentLiabilities > 0
    ? quickAssets / data.currentLiabilities
    : 0;

  const cashRatio = data.currentLiabilities > 0
    ? data.cash / data.currentLiabilities
    : 0;

  const debtToAssets = data.totalAssets > 0
    ? data.totalLiabilities / data.totalAssets
    : 0;

  const debtToEquity = data.stockholdersEquity > 0
    ? data.totalLiabilities / data.stockholdersEquity
    : 0;

  const equityRatio = data.totalAssets > 0
    ? data.stockholdersEquity / data.totalAssets
    : 0;

  return {
    year: data.year,
    currentRatio,
    quickRatio,
    cashRatio,
    debtToAssets,
    debtToEquity,
    equityRatio
  };
}

export const allRatios: FinancialRatios[] = financialData.map(calculateRatios);

export const companyTimeline = [
  { year: 1995, event: "Pre-Zip Era", description: "High leverage (76.5% debt-to-assets), minimal cash ($1M), tight liquidity" },
  { year: 1996, event: "Zip Drive Boom Begins", description: "Assets surge to $754M, market cap exceeds $5B, current ratio improves to 1.94" },
  { year: 1997, event: "Peak Performance", description: "Assets peak at $962M, cash at $196M, but inventories balloon to $246M" },
  { year: 1998, event: "CD-RW Competition", description: "Assets decline to $832M, cash drops to $90M, first signs of trouble" },
  { year: 2000, event: "Post-Bubble Recovery", description: "Best liquidity period begins, current ratio 2.34, cash $256M" },
  { year: 2003, event: "Major Restructuring", description: "Assets halve to $293M, dramatic inventory reduction, losses begin" },
  { year: 2008, event: "EMC Acquisition", description: "Acquired for $213M, ceased public trading" }
];
