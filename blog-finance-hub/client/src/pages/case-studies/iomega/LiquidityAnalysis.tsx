import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import LineChart from "./LineChart";
import { financialData, allRatios } from "./financialData";
import { Droplet, TrendingUp, AlertCircle } from "lucide-react";

export default function LiquidityAnalysis() {
  const years = financialData.map(d => d.year.toString());

  const currentRatios = allRatios.map(r => r.currentRatio);
  const quickRatios = allRatios.map(r => r.quickRatio);
  const cashRatios = allRatios.map(r => r.cashRatio);

  const avgCurrentRatio = (currentRatios.reduce((a, b) => a + b, 0) / currentRatios.length).toFixed(2);
  const latestCurrentRatio = currentRatios[currentRatios.length - 1].toFixed(2);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Liquidity Analysis</h1>
        <p className="text-muted-foreground">
          Analyzing Iomega's ability to meet short-term obligations (1995-2007)
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Droplet className="h-4 w-4 text-blue-600" />
              Latest Current Ratio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{latestCurrentRatio}</div>
            <p className="text-xs text-muted-foreground mt-1">Year 2007</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              13-Year Average
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgCurrentRatio}</div>
            <p className="text-xs text-muted-foreground mt-1">1995-2007</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              Health Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Healthy</div>
            <p className="text-xs text-muted-foreground mt-1">Above 2.0 threshold</p>
          </CardContent>
        </Card>
      </div>

      {/* Liquidity Ratios Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Liquidity Ratios Over Time</CardTitle>
          <CardDescription>
            Current, Quick, and Cash ratios showing short-term financial health
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96">
            <LineChart
              labels={years}
              datasets={[
                {
                  label: 'Current Ratio',
                  data: currentRatios,
                  borderColor: 'rgb(59, 130, 246)',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  fill: true
                },
                {
                  label: 'Quick Ratio',
                  data: quickRatios,
                  borderColor: 'rgb(34, 197, 94)',
                  backgroundColor: 'rgba(34, 197, 94, 0.1)',
                  fill: true
                },
                {
                  label: 'Cash Ratio',
                  data: cashRatios,
                  borderColor: 'rgb(251, 191, 36)',
                  backgroundColor: 'rgba(251, 191, 36, 0.1)',
                  fill: true
                }
              ]}
              title="Liquidity Ratios (1995-2007)"
              yAxisLabel="Ratio"
            />
          </div>
        </CardContent>
      </Card>

      {/* Analysis Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Current Ratio Analysis</CardTitle>
            <CardDescription>Current Assets ÷ Current Liabilities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Key Findings:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-0.5">•</span>
                  <span><strong>1995:</strong> Very tight liquidity at 1.06 - minimal safety margin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">•</span>
                  <span><strong>1996-1997:</strong> Improved to 1.94 during Zip drive boom</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">•</span>
                  <span><strong>2000-2002:</strong> Peak liquidity at 2.34-3.71</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span><strong>2003-2007:</strong> Maintained healthy 2.04-2.17 despite decline</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm">
                <strong>Interpretation:</strong> A ratio above 2.0 indicates strong short-term financial health.
                Iomega maintained this threshold even during its decline phase.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick & Cash Ratio Insights</CardTitle>
            <CardDescription>More conservative liquidity measures</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Quick Ratio (Acid Test):</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Excludes inventories to show immediate liquidity. Iomega's quick ratio remained strong (1.5-3.0)
                throughout most periods, indicating ability to pay obligations without selling inventory.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Cash Ratio:</h4>
              <p className="text-sm text-muted-foreground">
                Most conservative measure using only cash. Peaked at 0.87 in 2000-2002 when company held
                $220-256M in cash. Declined to 0.29-0.58 in final years but still acceptable for tech companies.
              </p>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm">
                <strong>Key Takeaway:</strong> All three ratios tell the same story - Iomega maintained
                solid liquidity management even as its business model became obsolete.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Data Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Liquidity Data</CardTitle>
          <CardDescription>Complete 13-year dataset</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Year</th>
                  <th className="text-right py-3 px-4 font-semibold">Current Ratio</th>
                  <th className="text-right py-3 px-4 font-semibold">Quick Ratio</th>
                  <th className="text-right py-3 px-4 font-semibold">Cash Ratio</th>
                  <th className="text-right py-3 px-4 font-semibold">Current Assets</th>
                  <th className="text-right py-3 px-4 font-semibold">Cash</th>
                </tr>
              </thead>
              <tbody>
                {financialData.map((data, index) => {
                  const ratios = allRatios[index];
                  return (
                    <tr key={data.year} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{data.year}</td>
                      <td className="text-right py-3 px-4">{ratios.currentRatio.toFixed(2)}</td>
                      <td className="text-right py-3 px-4">{ratios.quickRatio.toFixed(2)}</td>
                      <td className="text-right py-3 px-4">{ratios.cashRatio.toFixed(2)}</td>
                      <td className="text-right py-3 px-4">${(data.currentAssets / 1000).toFixed(1)}M</td>
                      <td className="text-right py-3 px-4">${(data.cash / 1000).toFixed(1)}M</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
