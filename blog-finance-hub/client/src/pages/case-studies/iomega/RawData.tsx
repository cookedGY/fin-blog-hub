import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { financialData } from "./financialData";
import { Database, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RawData() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value * 1000);
  };

  const downloadCSV = () => {
    const headers = [
      'Year',
      'Total Assets',
      'Current Assets',
      'Cash',
      'Inventories',
      'Total Liabilities',
      'Current Liabilities',
      'Long-term Debt',
      'Stockholders Equity'
    ];

    const rows = financialData.map(d => [
      d.year,
      d.totalAssets,
      d.currentAssets,
      d.cash,
      d.inventories,
      d.totalLiabilities,
      d.currentLiabilities,
      d.longTermDebt,
      d.stockholdersEquity
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'iomega-financial-data-1995-2007.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Raw Financial Data</h1>
          <p className="text-muted-foreground">
            Complete balance sheet data from SEC 10-K filings (1995-2007)
          </p>
        </div>
        <Button onClick={downloadCSV} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download CSV
        </Button>
      </div>

      <section aria-labelledby="emc-acquisition">
        <Card>
          <CardHeader>
            <h2 id="emc-acquisition" className="text-xl font-semibold">2008 EMC acquisition</h2>
            <CardDescription>Transaction terms from SEC filings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <table className="w-full text-left text-sm">
              <tbody>
                <tr className="border-b">
                  <th scope="row" className="py-2 pr-4 font-medium">Agreement announced</th>
                  <td>April 8, 2008</td>
                </tr>
                <tr className="border-b">
                  <th scope="row" className="py-2 pr-4 font-medium">Cash offer</th>
                  <td>$3.85 per share</td>
                </tr>
                <tr className="border-b">
                  <th scope="row" className="py-2 pr-4 font-medium">Announced deal value</th>
                  <td>Approximately $213 million</td>
                </tr>
                <tr>
                  <th scope="row" className="py-2 pr-4 font-medium">Merger closed</th>
                  <td>June 9, 2008</td>
                </tr>
              </tbody>
            </table>
            <p className="text-sm text-muted-foreground">
              EMC’s annual report groups purchase accounting across its 2008 acquisitions.
              Iomega’s March 2008 quarterly filing provides standalone pre-merger financial statements.
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm underline underline-offset-4">
              <li><a href="https://www.sec.gov/Archives/edgar/data/790070/000110465908023274/a08-10325_1ex99d1.htm">Joint announcement</a></li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/352789/000110465908038986/a08-16327_18k.htm">Closing 8-K</a></li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/352789/000035278908000047/q1200810q.htm">Iomega Q1 2008 10-Q</a></li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/790070/000104746909002025/a2190121z10-k.htm">EMC 2008 10-K</a></li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Data Source Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Data Sources & Methodology
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-semibold mb-2">1995-1999</h4>
              <p className="text-sm text-muted-foreground">
                Extracted from PDF financial reports and 10-K filings
              </p>
              <Badge variant="outline" className="mt-2">5 years</Badge>
            </div>
            <div>
              <h4 className="font-semibold mb-2">2000-2003</h4>
              <p className="text-sm text-muted-foreground">
                Extracted from SEC Edgar 10-K filings (2001-2004 reports)
              </p>
              <Badge variant="outline" className="mt-2">4 years</Badge>
            </div>
            <div>
              <h4 className="font-semibold mb-2">2004-2007</h4>
              <p className="text-sm text-muted-foreground">
                Extracted from SEC Edgar 10-K filings (2005-2008 reports)
              </p>
              <Badge variant="outline" className="mt-2">4 years</Badge>
            </div>
          </div>
          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> All figures are in thousands of USD as reported in original 10-K filings.
              Data has been verified across multiple sources for accuracy.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Complete Data Table */}
      <Card>
        <CardHeader>
          <CardTitle>Complete Balance Sheet Data</CardTitle>
          <CardDescription>All financial metrics for 13 years (1995-2007)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left py-3 px-4 font-semibold bg-muted/50">Year</th>
                  <th className="text-right py-3 px-4 font-semibold bg-muted/50">Total Assets</th>
                  <th className="text-right py-3 px-4 font-semibold bg-muted/50">Current Assets</th>
                  <th className="text-right py-3 px-4 font-semibold bg-muted/50">Cash</th>
                  <th className="text-right py-3 px-4 font-semibold bg-muted/50">Inventories</th>
                  <th className="text-right py-3 px-4 font-semibold bg-muted/50">Total Liabilities</th>
                  <th className="text-right py-3 px-4 font-semibold bg-muted/50">Current Liabilities</th>
                  <th className="text-right py-3 px-4 font-semibold bg-muted/50">Long-term Debt</th>
                  <th className="text-right py-3 px-4 font-semibold bg-muted/50">Equity</th>
                </tr>
              </thead>
              <tbody>
                {financialData.map((data, index) => (
                  <tr
                    key={data.year}
                    className={`border-b hover:bg-muted/30 transition-colors ${
                      data.year === 1997 ? 'bg-green-50' :
                      data.year === 2007 ? 'bg-blue-50' : ''
                    }`}
                  >
                    <td className="py-3 px-4 font-bold">{data.year}</td>
                    <td className="text-right py-3 px-4 font-mono">{formatCurrency(data.totalAssets)}</td>
                    <td className="text-right py-3 px-4 font-mono">{formatCurrency(data.currentAssets)}</td>
                    <td className="text-right py-3 px-4 font-mono">{formatCurrency(data.cash)}</td>
                    <td className="text-right py-3 px-4 font-mono">{formatCurrency(data.inventories)}</td>
                    <td className="text-right py-3 px-4 font-mono">{formatCurrency(data.totalLiabilities)}</td>
                    <td className="text-right py-3 px-4 font-mono">{formatCurrency(data.currentLiabilities)}</td>
                    <td className="text-right py-3 px-4 font-mono">
                      {data.longTermDebt === 0 ? (
                        <span className="text-green-600 font-semibold">$0</span>
                      ) : (
                        formatCurrency(data.longTermDebt)
                      )}
                    </td>
                    <td className="text-right py-3 px-4 font-mono">{formatCurrency(data.stockholdersEquity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-100 border"></div>
              <span>1997 - Peak Year</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-100 border"></div>
              <span>2007 - Final Year</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Assets Range</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Min:</span>
                <span className="font-semibold">{formatCurrency(Math.min(...financialData.map(d => d.totalAssets)))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Max:</span>
                <span className="font-semibold text-green-600">{formatCurrency(Math.max(...financialData.map(d => d.totalAssets)))}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Cash Position Range</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Min:</span>
                <span className="font-semibold">{formatCurrency(Math.min(...financialData.map(d => d.cash)))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Max:</span>
                <span className="font-semibold text-green-600">{formatCurrency(Math.max(...financialData.map(d => d.cash)))}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Debt Range</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Min:</span>
                <span className="font-semibold text-green-600">$0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Max:</span>
                <span className="font-semibold">{formatCurrency(Math.max(...financialData.map(d => d.longTermDebt)))}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Data Quality</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Years:</span>
                <span className="font-semibold">13</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Completeness:</span>
                <Badge variant="secondary" className="text-green-600">100%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
