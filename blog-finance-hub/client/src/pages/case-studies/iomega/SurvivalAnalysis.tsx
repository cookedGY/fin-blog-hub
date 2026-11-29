import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowDownCircle, TrendingDown, AlertCircle } from "lucide-react";

export default function SurvivalAnalysis() {
  const survivalFactors = [
    {
      category: "Financial Survival Factors",
      icon: "💰",
      factors: [
        { factor: "Higher and more stable R&D spending", iomega: "❌ Cut from 6.0% to 1.5%", peers: "✅ Increased from 5.5% to 8%+" },
        { factor: "Faster pivot to emerging technologies", iomega: "❌ Stayed with Zip/Jaz", peers: "✅ Flash, SSDs, enterprise storage" },
        { factor: "Stronger balance sheets and capital reserves", iomega: "❌ Chronic liquidity pressure", peers: "✅ Maintained cash reserves" },
        { factor: "Diversified product portfolios", iomega: "❌ Zip-dependent", peers: "✅ Multiple product lines" }
      ]
    },
    {
      category: "Operational Survival Factors",
      icon: "⚙️",
      factors: [
        { factor: "Better inventory control", iomega: "❌ $314M peak, chronic bloat", peers: "✅ Lean manufacturing" },
        { factor: "Scalable production aligned with demand", iomega: "❌ Overproduction cycles", peers: "✅ Just-in-time production" },
        { factor: "Strong OEM relationships sustained over decades", iomega: "❌ Lost Dell, HP partnerships", peers: "✅ Dell, HP, IBM long-term deals" }
      ]
    },
    {
      category: "Strategic Survival Factors",
      icon: "🎯",
      factors: [
        { factor: "Early investment in next-gen tech", iomega: "❌ No flash/SSD strategy", peers: "✅ Flash partnerships, SSD R&D" },
        { factor: "Enterprise storage expansion", iomega: "❌ Consumer-only focus", peers: "✅ Enterprise + consumer" },
        { factor: "Technology diversification", iomega: "❌ Mechanical media only", peers: "✅ HDD + flash + optical + tape" },
        { factor: "Acquisition strategy", iomega: "❌ Weak acquisitions (Clik!, Buz)", peers: "✅ Strategic consolidation (Maxtor→Seagate)" }
      ]
    }
  ];

  const deathSpiralSteps = [
    {
      step: 1,
      title: "Inventory Bloat",
      description: "Inventory surged to $314M (1998) due to overproduction and declining Zip demand",
      impact: "Tied up $150M+ in working capital, reduced cash availability",
      year: "1998"
    },
    {
      step: 2,
      title: "Liquidity Decline",
      description: "Emergency restructuring forced inventory writedowns, but damage done to cash position",
      impact: "Current ratio dropped, operating cash flow turned negative",
      year: "1999"
    },
    {
      step: 3,
      title: "R&D Cuts",
      description: "To preserve cash, R&D spending cut from 6.0% to 5.0%, then progressively lower",
      impact: "Product pipeline dried up, no next-generation innovations",
      year: "1999-2002"
    },
    {
      step: 4,
      title: "Loss of Innovation",
      description: "No competitive response to USB flash drives, CD-RW, or early SSDs",
      impact: "Market share erosion accelerated, Zip drives obsolete",
      year: "2003-2005"
    },
    {
      step: 5,
      title: "Falling Sales",
      description: "Revenue declined from $1.7B (1997) to sub-$300M (2007)",
      impact: "Fixed costs became unsustainable, losses mounted",
      year: "2003-2007"
    },
    {
      step: 6,
      title: "More Inventory Mismatches",
      description: "Shrinking sales made inventory management even harder, cycle repeated",
      impact: "Continued cash drain, strategic flexibility eliminated",
      year: "2006-2007"
    },
    {
      step: 7,
      title: "Acquisition",
      description: "EMC acquired Iomega for $213M - distressed valuation",
      impact: "Company ceased to exist as independent entity",
      year: "2008"
    }
  ];

  const peerStrategies = [
    {
      company: "Seagate & Western Digital",
      strategy: "Invested early in:",
      actions: [
        "ATA/SATA hard drives (enterprise + consumer)",
        "Flash memory partnerships (WD acquired SanDisk for $19B)",
        "Enterprise storage products (NAS, SAN, cloud infrastructure)",
        "Sustained R&D through industry downturns"
      ],
      outcome: "Both still operating, combined $5B+ annual revenue"
    },
    {
      company: "Imation",
      strategy: "Diversified aggressively:",
      actions: [
        "Optical media (CD-R, DVD-R, Blu-ray)",
        "Flash memory and USB drives",
        "Magnetic tape for enterprise backup",
        "SMB storage solutions and data security"
      ],
      outcome: "Pivoted to data security and cloud storage, still active"
    },
    {
      company: "Maxtor",
      strategy: "Maintained competitive position:",
      actions: [
        "Focused on HDD performance improvements",
        "Sustained ~6% R&D intensity",
        "Built strong OEM relationships",
        "Positioned for strategic acquisition"
      ],
      outcome: "Acquired by Seagate (2006) at premium valuation - considered 'survivor' via consolidation"
    }
  ];

  const iomegaWeaknesses = [
    {
      weakness: "Technology Reliance on Removable Mechanical Media",
      detail: "Zip/Jaz drives were mechanical, proprietary, and vulnerable to flash memory disruption",
      consequence: "No viable product when USB flash drives emerged"
    },
    {
      weakness: "Late, Weak Pivot to Optical Drives and Network Storage",
      detail: "Attempted ZipCD and network storage products, but underfunded and poorly executed",
      consequence: "Products launched too late with inferior features"
    },
    {
      weakness: "Chronic Liquidity Pressure",
      detail: "Inventory bloat and working capital mismanagement created permanent cash constraints",
      consequence: "Unable to fund R&D or strategic acquisitions"
    },
    {
      weakness: "Underproductive Acquisitions",
      detail: "Clik!, Buz, and Ditto acquisitions failed to generate meaningful revenue or innovation",
      consequence: "Wasted capital that could have funded core R&D"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Survival Analysis: Why Peers Survived and Iomega Didn't</h1>
        <p className="text-lg text-muted-foreground">
          Comparing Iomega's failure with the strategic decisions that saved Seagate, WD, Maxtor, and Imation (1996-2007)
        </p>
      </div>

      {/* Executive Summary */}
      <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-500">
        <CardHeader>
          <CardTitle className="text-red-900">The Survival Gap</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-red-900 font-medium mb-3">
            Iomega competed in the same market, at the same time, with the same technological challenges as Seagate, Western Digital, Maxtor, and Imation. Yet only Iomega failed.
          </p>
          <p className="text-red-800">
            The difference wasn't luck or market conditions—it was <strong>strategic execution</strong>. While peers increased R&D, diversified products, and maintained financial discipline, Iomega cut R&D, stayed with obsolete technology, and mismanaged working capital. The result: peers survived (some thriving with $5B+ revenue), Iomega was acquired for $213M.
          </p>
        </CardContent>
      </Card>

      {/* Survival Factors Comparison */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Survival Factors: Iomega vs. Peers</h2>
        <div className="space-y-6">
          {survivalFactors.map((category, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{category.icon}</span>
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.factors.map((item, idx) => (
                    <div key={idx} className="grid md:grid-cols-3 gap-4 p-3 rounded-lg border">
                      <div className="font-medium">{item.factor}</div>
                      <div className="text-sm text-red-600">{item.iomega}</div>
                      <div className="text-sm text-green-600">{item.peers}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* The Iomega Death Spiral */}
      <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <ArrowDownCircle className="h-6 w-6 text-red-600" />
          The Iomega Death Spiral (1998-2008)
        </h2>
        <p className="text-muted-foreground mb-6">
          How short-term operational failures accelerated long-term strategic decline
        </p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-red-300" />

          <div className="space-y-6">
            {deathSpiralSteps.map((step, index) => (
              <div key={index} className="relative pl-16">
                {/* Step number circle */}
                <div className="absolute left-0 w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xl">
                  {step.step}
                </div>

                <Card className="border-red-500">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                      <Badge variant="outline">{step.year}</Badge>
                    </div>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        <strong>Impact:</strong> {step.impact}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <Card className="mt-6 bg-red-50 border-red-500">
          <CardContent className="pt-6">
            <p className="text-red-900 font-medium">
              <strong>The Compounding Effect:</strong> Each step made the next step inevitable. Inventory bloat → liquidity decline → R&D cuts → innovation loss → falling sales → more inventory problems. Once the spiral started (1998), Iomega never recovered.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Peer Strategies That Worked */}
      <div>
        <h2 className="text-2xl font-bold mb-4">What Worked: Peer Strategies</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {peerStrategies.map((peer, index) => (
            <Card key={index} className="border-green-500">
              <CardHeader>
                <CardTitle className="text-lg text-green-900">{peer.company}</CardTitle>
                <CardDescription>{peer.strategy}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2">
                  {peer.actions.map((action, idx) => (
                    <li key={idx} className="text-sm flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t">
                  <p className="text-sm font-semibold text-green-900">Outcome:</p>
                  <p className="text-sm text-green-800">{peer.outcome}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Iomega's Strategic Weaknesses */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Iomega's Strategic Weaknesses</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {iomegaWeaknesses.map((item, index) => (
            <Card key={index} className="border-red-500">
              <CardHeader>
                <CardTitle className="text-base text-red-900 flex items-center gap-2">
                  <TrendingDown className="h-4 w-4" />
                  {item.weakness}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm font-semibold mb-1">Detail:</p>
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-sm font-semibold mb-1 text-red-600">Consequence:</p>
                  <p className="text-sm text-red-800">{item.consequence}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Conclusion */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-500">
        <CardHeader>
          <CardTitle className="text-blue-900">The Survival Lesson</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-blue-900 font-medium">
            Iomega's failure was not inevitable. Peers facing the same technological disruptions survived by making different strategic choices.
          </p>
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <p className="font-semibold text-blue-900 mb-2">Key Takeaways:</p>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>✓ <strong>R&D investment during downturns</strong> separates survivors from failures (Iomega cut, peers increased)</li>
              <li>✓ <strong>Product diversification</strong> provides resilience when core products become obsolete</li>
              <li>✓ <strong>Working capital discipline</strong> preserves strategic flexibility for pivots and acquisitions</li>
              <li>✓ <strong>Technology agnosticism</strong> allows adaptation to disruptions (flash, SSDs, cloud)</li>
              <li>✓ <strong>Long-term thinking</strong> beats short-term cost-cutting in technology markets</li>
            </ul>
          </div>
          <p className="text-blue-800 italic">
            Iomega's story demonstrates that in fast-moving technology markets, <strong>capital allocation and innovation must reinforce each other</strong>. Cut one, and the other becomes impossible. Cut both, and failure is certain.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
