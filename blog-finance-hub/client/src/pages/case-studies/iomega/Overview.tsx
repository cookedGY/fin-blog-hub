import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Building2, Calendar } from "lucide-react";
import { financialData, companyTimeline } from "./financialData";
import Timeline from "./Timeline";

export default function Overview() {
  const firstYear = financialData[0];
  const lastYear = financialData[financialData.length - 1];
  const peakYear = financialData.reduce((prev, current) =>
    current.totalAssets > prev.totalAssets ? current : prev
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value * 1000);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg p-8">
        <h1 className="text-4xl font-bold mb-3">Iomega Corporation</h1>
        <p className="text-xl opacity-90 mb-2">Financial Analysis (1995-2007)</p>
        <p className="text-sm opacity-75">Complete 13-year dataset from SEC 10-K filings</p>
      </div>

      <section aria-labelledby="iomega-summary" className="max-w-3xl space-y-2">
        <h2 id="iomega-summary" className="text-2xl font-semibold">From Zip drive boom to acquisition</h2>
        <p>
          Iomega made removable storage mainstream with the Zip drive. As cheaper
          and more convenient alternatives took hold, its sales fell. This case
          study uses Iomega’s 1995–2007 financial filings to examine how inventory,
          liquidity, and R&D spending shaped its response to the changing storage
          market before EMC acquired it in 2008.
        </p>
      </section>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Data Coverage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">13 Years</div>
            <p className="text-xs text-muted-foreground mt-1">1995-2007</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              Peak Assets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(peakYear.totalAssets)}</div>
            <p className="text-xs text-muted-foreground mt-1">Year {peakYear.year}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-accent" />
              Final Assets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(lastYear.totalAssets)}</div>
            <p className="text-xs text-muted-foreground mt-1">Year {lastYear.year}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Building2 className="h-4 w-4 text-destructive" />
              Announced deal value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$213M</div>
            <p className="text-xs text-muted-foreground mt-1">EMC cash offer (2008)</p>
          </CardContent>
        </Card>
      </div>

      {/* Interactive Timeline */}
      <Timeline />

      {/* Academic Framework - Three Themes */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-500">
        <CardHeader>
          <CardTitle className="text-blue-900">Academic Analysis Framework</CardTitle>
          <CardDescription className="text-blue-800">
            This project analyzes Iomega's failure through three interconnected themes (1996-2007)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <h3 className="font-bold text-lg mb-2 text-blue-900">Theme 1: Working Capital Failure</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Chronic inventory bloat and poor working capital management created permanent liquidity constraints.
              </p>
              <ul className="text-sm space-y-1 text-blue-800">
                <li>• Inventory peaked at $314M (1998)</li>
                <li>• Days Inventory Outstanding (DIO) exceeded 100+ days</li>
                <li>• Cash conversion cycle deteriorated</li>
                <li>• Limited strategic flexibility</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <h3 className="font-bold text-lg mb-2 text-blue-900">Theme 2: R&D Underinvestment</h3>
              <p className="text-sm text-muted-foreground mb-3">
                R&D spending collapsed from 6.0% to 1.5% while peers increased to 8%+, eliminating innovation capacity.
              </p>
              <ul className="text-sm space-y-1 text-blue-800">
                <li>• 75% decline in R&D intensity (1998-2007)</li>
                <li>• No pivot to flash memory or SSDs</li>
                <li>• Product pipeline dried up by 2005</li>
                <li>• 6.5 points below industry average</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <h3 className="font-bold text-lg mb-2 text-blue-900">Theme 3: Survival Analysis</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Comparing Iomega's failure with peers who survived: Seagate, WD, Maxtor, Imation.
              </p>
              <ul className="text-sm space-y-1 text-blue-800">
                <li>• Peers increased R&D, Iomega cut it</li>
                <li>• Peers diversified products, Iomega stayed with Zip</li>
                <li>• Peers maintained cash reserves</li>
                <li>• Peers pivoted to flash/SSDs early</li>
              </ul>
            </div>
          </div>

          <div className="mt-4 p-4 bg-white rounded-lg border border-blue-200">
            <p className="text-sm text-blue-900 font-medium">
              <strong>Central Thesis:</strong> Iomega's failure resulted from a compounding death spiral where operational failures (inventory bloat) → financial constraints (liquidity pressure) → strategic failures (R&D cuts) → competitive obsolescence → acquisition at an announced deal value of approximately $213 million.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Asset Evolution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">1995 (Start)</span>
              <span className="font-semibold">{formatCurrency(firstYear.totalAssets)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">1997 (Peak)</span>
              <span className="font-semibold text-green-600">{formatCurrency(peakYear.totalAssets)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">2007 (Final)</span>
              <span className="font-semibold text-destructive">{formatCurrency(lastYear.totalAssets)}</span>
            </div>
            <div className="pt-2 border-t">
              <div className="flex items-center gap-2 text-sm">
                <TrendingDown className="h-4 w-4 text-destructive" />
                <span className="text-muted-foreground">
                  {((lastYear.totalAssets / peakYear.totalAssets - 1) * 100).toFixed(1)}% decline from peak
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Financial Health Indicators</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Current Ratio (2007)</span>
              <Badge variant="secondary">2.04</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Debt-to-Assets (2007)</span>
              <Badge variant="secondary">56.1%</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Long-term Debt (2004-2007)</span>
              <Badge variant="outline">$0</Badge>
            </div>
            <div className="pt-2 border-t">
              <p className="text-sm text-muted-foreground">
                Maintained healthy liquidity despite declining assets
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
