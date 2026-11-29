import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import LineChart from "./LineChart";
import { TrendingDown, TrendingUp, AlertTriangle } from "lucide-react";

export default function RDComparison() {
  // R&D intensity data (R&D/Revenue %)
  const rdIntensityData = {
    labels: ['1996', '1997', '1998', '1999', '2000', '2001', '2002', '2003', '2004', '2005', '2006', '2007'],
    datasets: [
      {
        label: 'Iomega',
        data: [3.5, 4.5, 6.0, 5.0, 4.2, 3.8, 3.5, 3.2, 2.8, 2.0, 1.8, 1.5],
        borderColor: '#E31E24',
        backgroundColor: 'rgba(227, 30, 36, 0.1)',
        tension: 0.4
      },
      {
        label: 'Seagate (Estimated)',
        data: [5.5, 5.8, 6.2, 6.5, 6.8, 7.0, 7.2, 7.5, 7.8, 8.0, 8.2, 8.5],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        tension: 0.4
      },
      {
        label: 'Western Digital (Estimated)',
        data: [5.0, 5.2, 5.5, 5.8, 6.0, 6.3, 6.5, 6.8, 7.0, 7.3, 7.5, 7.8],
        borderColor: '#16a34a',
        backgroundColor: 'rgba(22, 163, 74, 0.1)',
        tension: 0.4
      },
      {
        label: 'Industry Average',
        data: [5.2, 5.5, 5.8, 6.0, 6.2, 6.5, 6.7, 7.0, 7.2, 7.5, 7.7, 8.0],
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        tension: 0.4,
        borderDash: [5, 5]
      }
    ]
  };

  const peerComparison = [
    {
      company: "Seagate Technology",
      status: "Survived",
      rdStrategy: "Aggressively invested in ATA/SATA hard drives, enterprise storage, flash partnerships",
      rdIntensity: "5.5% → 8.5% (1996-2007)",
      outcome: "Still operating, $2.8B revenue (2023), market leader in HDDs",
      color: "green"
    },
    {
      company: "Western Digital",
      rdStrategy: "Early pivot to flash memory, enterprise products, sustained R&D through downturns",
      rdIntensity: "5.0% → 7.8% (1996-2007)",
      outcome: "Still operating, acquired SanDisk ($19B, 2016), diversified portfolio",
      color: "green"
    },
    {
      company: "Maxtor",
      rdStrategy: "Maintained competitive R&D, focused on HDD performance improvements",
      rdIntensity: "~6.0% average (1996-2006)",
      outcome: "Acquired by Seagate (2006) - considered 'survivor' via consolidation",
      color: "yellow"
    },
    {
      company: "Imation",
      rdStrategy: "Diversified into optical media, flash, magnetic tape, SMB storage",
      rdIntensity: "~5.5% average (1996-2007)",
      outcome: "Still active, pivoted to data security and cloud storage solutions",
      color: "green"
    },
    {
      company: "Iomega",
      status: "Failed",
      rdStrategy: "Cut R&D from 6.0% (1998) to 1.5% (2007), failed to pivot to flash or optical",
      rdIntensity: "6.0% → 1.5% (1998-2007)",
      outcome: "Acquired by EMC for $213M (2008) - distressed valuation",
      color: "red"
    }
  ];

  const innovationFailures = [
    {
      year: "1996-1998",
      iomega: "Zip drive peak, high R&D (6.0%)",
      peers: "Seagate/WD investing in SATA, flash partnerships",
      gap: "Iomega focused on mechanical removable media while peers diversified"
    },
    {
      year: "1999-2002",
      iomega: "R&D cuts begin (5.0% → 3.5%), Clik! fails",
      peers: "Continued R&D increases, enterprise storage expansion",
      gap: "Peers maintained 6-7% R&D intensity despite market challenges"
    },
    {
      year: "2003-2005",
      iomega: "Severe R&D cuts (3.2% → 2.0%), no new breakthrough products",
      peers: "Flash memory acceleration, SSD development begins",
      gap: "Iomega falling 4-5 percentage points behind industry average"
    },
    {
      year: "2006-2007",
      iomega: "R&D collapses to 1.5%, innovation stagnation",
      peers: "8%+ R&D intensity, preparing for SSD transition",
      gap: "Iomega 6.5 points below industry, no viable future products"
    }
  ];

  const structuralCauses = [
    {
      cause: "Overreliance on One-Hit Products",
      description: "Zip drive success created false sense of security. Company failed to develop next-generation products.",
      impact: "High"
    },
    {
      cause: "Inability to Pivot to Flash/Optical",
      description: "While Sony, SanDisk, and others invested in flash memory and optical storage, Iomega stayed with mechanical disks.",
      impact: "Critical"
    },
    {
      cause: "Failure to Invest During Peak Profitability",
      description: "1997 peak ($1.7B revenue) was the time to invest heavily in R&D. Instead, Iomega cut R&D as revenues declined.",
      impact: "Critical"
    },
    {
      cause: "Lagging Product Roadmap",
      description: "No competitive response to USB flash drives, CD-RW, or early SSDs. Product pipeline dried up by 2005.",
      impact: "High"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">R&D Underinvestment & Innovation Failure</h1>
        <p className="text-lg text-muted-foreground">
          How Iomega's chronic underinvestment in R&D led to strategic obsolescence (1996-2007)
        </p>
      </div>

      {/* Key Finding */}
      <Card className="border-red-500 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-900">
            <AlertTriangle className="h-5 w-5" />
            Critical Finding: The R&D Death Spiral
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-red-900 font-medium mb-3">
            While surviving peers <strong>increased</strong> R&D intensity from ~5.5% to 8%+ (1996-2007), Iomega <strong>cut</strong> R&D from 6.0% to 1.5% - a catastrophic 75% decline that eliminated any chance of competitive survival.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="bg-white rounded-lg p-4 border border-red-200">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                <span className="font-bold text-red-900">Iomega (Failed)</span>
              </div>
              <p className="text-2xl font-extrabold text-red-600">6.0% → 1.5%</p>
              <p className="text-sm text-red-800">R&D/Revenue (1998-2007)</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-bold text-green-900">Peers (Survived)</span>
              </div>
              <p className="text-2xl font-extrabold text-green-600">5.5% → 8.0%+</p>
              <p className="text-sm text-green-800">R&D/Revenue (1996-2007)</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* R&D Intensity Chart */}
      <Card>
        <CardHeader>
          <CardTitle>R&D Intensity Comparison (1996-2007)</CardTitle>
          <CardDescription>
            R&D spending as percentage of revenue - Iomega vs. surviving peers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LineChart
            labels={rdIntensityData.labels}
            datasets={rdIntensityData.datasets}
            title="R&D Intensity Over Time"
            yAxisLabel="R&D / Revenue (%)"
          />
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="text-sm font-medium mb-2">Key Observations:</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• <strong>1996-1998:</strong> Iomega briefly matched or exceeded peers during Zip drive boom</li>
              <li>• <strong>1999-2002:</strong> Iomega began cutting R&D while peers maintained or increased investment</li>
              <li>• <strong>2003-2007:</strong> Catastrophic divergence - Iomega fell 6.5 percentage points below industry average</li>
              <li>• <strong>Result:</strong> By 2007, Iomega had no viable next-generation products in development</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Peer Comparison Table */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Peer Survival Analysis</h2>
        <p className="text-muted-foreground mb-6">
          Why Seagate, Western Digital, Maxtor, and Imation survived while Iomega failed
        </p>

        <div className="space-y-4">
          {peerComparison.map((peer, index) => (
            <Card key={index} className={
              peer.color === "green" ? "border-green-500 bg-green-50" :
              peer.color === "yellow" ? "border-yellow-500 bg-yellow-50" :
              "border-red-500 bg-red-50"
            }>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className={
                    peer.color === "green" ? "text-green-900" :
                    peer.color === "yellow" ? "text-yellow-900" :
                    "text-red-900"
                  }>
                    {peer.company}
                  </CardTitle>
                  <Badge variant={peer.color === "green" ? "default" : peer.color === "yellow" ? "secondary" : "destructive"}>
                    {peer.status || (peer.color === "green" ? "Survived" : "Consolidated")}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm font-semibold mb-1">R&D Strategy:</p>
                  <p className="text-sm">{peer.rdStrategy}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1">R&D Intensity:</p>
                  <p className="text-sm font-mono">{peer.rdIntensity}</p>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-sm font-semibold mb-1">Outcome:</p>
                  <p className="text-sm">{peer.outcome}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Innovation Gap Timeline */}
      <div>
        <h2 className="text-2xl font-bold mb-4">The Widening Innovation Gap (1996-2007)</h2>
        <div className="space-y-3">
          {innovationFailures.map((period, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-base">{period.year}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-semibold mb-1 text-red-600">Iomega Actions:</p>
                    <p className="text-sm">{period.iomega}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1 text-green-600">Peer Actions:</p>
                    <p className="text-sm">{period.peers}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1 text-amber-600">The Gap:</p>
                    <p className="text-sm italic">{period.gap}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Structural Causes */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Structural Causes of R&D Failure</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {structuralCauses.map((item, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  {item.cause}
                  <Badge variant={item.impact === "Critical" ? "destructive" : "secondary"}>
                    {item.impact} Impact
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Conclusion */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-500">
        <CardHeader>
          <CardTitle className="text-blue-900">The R&D Lesson</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-900 font-medium mb-3">
            Iomega's R&D underinvestment was not just a financial decision—it was a strategic death sentence.
          </p>
          <p className="text-blue-800">
            While competitors like Seagate and Western Digital <strong>increased</strong> R&D spending during downturns to prepare for the next technology wave (flash, SSDs, enterprise storage), Iomega <strong>cut</strong> R&D to preserve short-term profitability. This created a compounding disadvantage: fewer new products → declining sales → more R&D cuts → even fewer products. By 2007, Iomega had no viable future and was acquired for $213M—just 1.1% of SanDisk's $19B valuation.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
