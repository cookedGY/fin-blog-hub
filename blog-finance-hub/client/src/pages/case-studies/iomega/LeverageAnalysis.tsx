import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import LineChart from "./LineChart";
import BarChart from "./BarChart";
import { financialData, allRatios } from "./financialData";
import { Scale, TrendingDown, Shield } from "lucide-react";

export default function LeverageAnalysis() {
  const years = financialData.map(d => d.year.toString());

  const debtToAssets = allRatios.map(r => r.debtToAssets * 100);
  const debtToEquity = allRatios.map(r => r.debtToEquity);
  const equityRatios = allRatios.map(r => r.equityRatio * 100);
  const longTermDebt = financialData.map(d => d.longTermDebt / 1000);

  const avgDebtToAssets = (debtToAssets.reduce((a, b) => a + b, 0) / debtToAssets.length).toFixed(1);
  const latestDebtToAssets = debtToAssets[debtToAssets.length - 1].toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Leverage Analysis</h1>
        <p className="text-muted-foreground">
          Examining Iomega's capital structure and financial leverage (1995-2007)
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Scale className="h-4 w-4 text-purple-600" />
              Latest Debt-to-Assets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{latestDebtToAssets}%</div>
            <p className="text-xs text-muted-foreground mt-1">Year 2007</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-green-600" />
              13-Year Average
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgDebtToAssets}%</div>
            <p className="text-xs text-muted-foreground mt-1">1995-2007</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-600" />
              Long-term Debt (2007)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$0</div>
            <p className="text-xs text-muted-foreground mt-1">Paid off by 2004</p>
          </CardContent>
        </Card>
      </div>

      {/* Debt-to-Assets Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Debt-to-Assets Ratio Over Time</CardTitle>
          <CardDescription>
            Percentage of assets financed by debt - lower is generally better
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96">
            <LineChart
              labels={years}
              datasets={[
                {
                  label: 'Debt-to-Assets (%)',
                  data: debtToAssets,
                  borderColor: 'rgb(168, 85, 247)',
                  backgroundColor: 'rgba(168, 85, 247, 0.1)',
                  fill: true
                }
              ]}
              title="Debt-to-Assets Ratio (1995-2007)"
              yAxisLabel="Percentage (%)"
            />
          </div>
        </CardContent>
      </Card>

      {/* Long-term Debt Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Long-term Debt Evolution</CardTitle>
          <CardDescription>
            Tracking Iomega's long-term debt reduction strategy
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <BarChart
              labels={years}
              datasets={[
                {
                  label: 'Long-term Debt ($M)',
                  data: longTermDebt,
                  backgroundColor: 'rgba(239, 68, 68, 0.7)',
                  borderColor: 'rgb(239, 68, 68)'
                }
              ]}
              title="Long-term Debt by Year"
              yAxisLabel="Millions USD"
            />
          </div>
        </CardContent>
      </Card>

      {/* Analysis Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Leverage Evolution</CardTitle>
            <CardDescription>How capital structure changed over time</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Key Periods:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-0.5">•</span>
                  <span><strong>1995:</strong> High leverage at 76.5% debt-to-assets, 3.25 debt-to-equity</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">•</span>
                  <span><strong>1996-1999:</strong> Improved to 48-59% as Zip drive generated cash</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">•</span>
                  <span><strong>2000-2002:</strong> Best period at 40-48% debt-to-assets</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span><strong>2003-2007:</strong> Stabilized at 53-56%, minimal long-term debt</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm">
                <strong>Interpretation:</strong> Iomega successfully reduced leverage from its risky 1995
                levels, paying off all long-term debt by 2004. This conservative approach helped maintain
                financial stability during the decline phase.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Debt Management Strategy</CardTitle>
            <CardDescription>Conservative financial management in final years</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Long-term Debt Elimination:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span><strong>1995:</strong> Started with $22.9M long-term debt</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span><strong>1996-1997:</strong> Peaked at $121-134M during expansion</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span><strong>2000:</strong> Paid off completely ($0)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">•</span>
                  <span><strong>2004-2007:</strong> Maintained zero long-term debt</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm">
                <strong>Strategic Insight:</strong> By eliminating long-term debt, Iomega reduced financial
                risk and preserved flexibility during its transition period. This conservative approach
                made the company more attractive for acquisition.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Data Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Leverage Data</CardTitle>
          <CardDescription>Complete 13-year capital structure dataset</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Year</th>
                  <th className="text-right py-3 px-4 font-semibold">Debt-to-Assets</th>
                  <th className="text-right py-3 px-4 font-semibold">Debt-to-Equity</th>
                  <th className="text-right py-3 px-4 font-semibold">Equity Ratio</th>
                  <th className="text-right py-3 px-4 font-semibold">Long-term Debt</th>
                  <th className="text-right py-3 px-4 font-semibold">Total Liabilities</th>
                </tr>
              </thead>
              <tbody>
                {financialData.map((data, index) => {
                  const ratios = allRatios[index];
                  return (
                    <tr key={data.year} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{data.year}</td>
                      <td className="text-right py-3 px-4">{(ratios.debtToAssets * 100).toFixed(1)}%</td>
                      <td className="text-right py-3 px-4">{ratios.debtToEquity.toFixed(2)}</td>
                      <td className="text-right py-3 px-4">{(ratios.equityRatio * 100).toFixed(1)}%</td>
                      <td className="text-right py-3 px-4">${(data.longTermDebt / 1000).toFixed(1)}M</td>
                      <td className="text-right py-3 px-4">${(data.totalLiabilities / 1000).toFixed(1)}M</td>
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
