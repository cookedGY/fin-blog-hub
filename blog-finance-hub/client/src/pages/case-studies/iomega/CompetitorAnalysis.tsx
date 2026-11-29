import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, TrendingDown, Zap } from "lucide-react";

export default function CompetitorAnalysis() {
  const directCompetitors = [
    "SuperDisk / LS-120 (Imation + Compaq + MKE)",
    "Sony HiFD",
    "Castlewood Orb",
    'Caleb "it" drive',
    "Samsung Pro-FD",
    "IBM Microdrive",
    "Memory Stick",
    "CompactFlash",
    "SmartMedia",
    "CD-R / CD-RW",
    "Early DVD burners",
    "USB flash drives"
  ];

  const indirectCompetitors = [
    { name: "Seagate", category: "Internal HDD" },
    { name: "Western Digital", category: "Internal HDD" },
    { name: "Quantum", category: "Internal HDD" },
    { name: "Maxtor", category: "Internal HDD" },
    { name: "Tape drives", category: "Backup" },
    { name: "Magneto-optical drives", category: "Removable" },
    { name: 'Floptical drives', category: "Removable" },
    { name: "Networked storage", category: "Enterprise" }
  ];

  const financialTimeline = [
    { year: "1997", metric: "$1.7B", description: "Peak Sales", status: "success" },
    { year: "1999", metric: "$1.5B", description: "-$103M Loss", status: "warning" },
    { year: "2000-2002", metric: "Profitable", description: "Brief Recovery", status: "success" },
    { year: "2003-2004", metric: "-$0.54 EPS", description: "Losses Return", status: "danger" },
    { year: "2005", metric: "$0.03 EPS", description: "Barely Flat", status: "warning" }
  ];

  const modernBattlefields = [
    {
      title: "Portable Consumer Storage",
      competitors: ["Samsung T7/T9 SSDs", "SanDisk/WD externals", "Crucial portable SSDs"],
      useCase: 'Use case: "carry my stuff"'
    },
    {
      title: "Home + Small Business NAS",
      competitors: ["Synology", "QNAP", "UGREEN", "Asustor"],
      useCase: '"Private cloud" replacement'
    },
    {
      title: "Enterprise + AI Storage",
      competitors: ["Dell", "NetApp", "Pure Storage", "DDN", "VAST", "WEKA"],
      useCase: "NVIDIA DGX BasePOD partners"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Competitor Analysis</h1>
        <p className="text-lg text-muted-foreground">
          The brutal competitive landscape that squeezed Iomega from all sides
        </p>
      </div>

      {/* Warning from 10-K */}
      <Card className="border-amber-500 bg-amber-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="h-5 w-5" />
            10-K Warning (1999-2007)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-amber-900 font-medium italic">
            "Zip/Jaz/Clik! face increasingly intense competition from other removable-media and non-removable solutions improving fast"
          </p>
          <p className="text-sm text-amber-800 mt-2">
            Iomega knew competition was brutal but failed to pivot decisively to any winning strategy.
          </p>
        </CardContent>
      </Card>

      {/* Direct vs Indirect Competitors */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-orange-500" />
              Direct Removable-Storage Competitors
            </CardTitle>
            <CardDescription>
              Companies fighting for the same "portable data" market
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {directCompetitors.map((competitor, index) => (
                <Badge key={index} variant="outline" className="min-w-0 max-w-full justify-start whitespace-normal py-1 text-xs">
                  {competitor}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-blue-500" />
              Indirect Competitors (Substitutes)
            </CardTitle>
            <CardDescription>
              Alternative solutions that made Zip drives unnecessary
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {indirectCompetitors.map((competitor, index) => (
                <div key={index} className="flex items-center justify-between py-1 border-b last:border-0">
                  <span className="font-medium text-sm">{competitor.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {competitor.category}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Impact */}
      <Card className="border-red-500 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-900">Financial Impact of Competition</CardTitle>
          <CardDescription className="text-red-800">
            How brutal competition destroyed Iomega's profitability
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {financialTimeline.map((item, index) => (
              <div key={index} className="text-center">
                <div className="font-bold text-sm text-red-900 mb-1">{item.year}</div>
                <div className={`text-2xl font-extrabold mb-1 ${
                  item.status === "success" ? "text-green-600" :
                  item.status === "warning" ? "text-amber-600" :
                  "text-red-600"
                }`}>
                  {item.metric}
                </div>
                <div className="text-xs text-red-800 font-medium">{item.description}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-white rounded-lg border border-red-200">
            <p className="text-sm text-red-900 font-medium">
              <strong>Key Insight:</strong> Sales peaked at $1.7B in 1997 during the Zip drive boom, then declined steadily as competitors offered cheaper, faster, and more convenient alternatives. By 2005, Iomega was barely profitable ($0.03 EPS) before being acquired for $213M in 2008.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Modern Equivalent */}
      <div>
        <h2 className="text-2xl font-bold mb-4">If Iomega Were Active Today: Three Battlefields</h2>
        <p className="text-muted-foreground mb-6">
          Modern Iomega would be somewhere between WD + Synology + Backblaze in terms of product surface area
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {modernBattlefields.map((battlefield, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{battlefield.title}</CardTitle>
                <CardDescription className="italic">{battlefield.useCase}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {battlefield.competitors.map((competitor, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {competitor}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Strategic Lesson */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-500">
        <CardHeader>
          <CardTitle className="text-blue-900">The Strategic Lesson</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-900 font-medium">
            Iomega was in a <strong>commodity hardware race</strong> against firms that either had <strong>cheaper manufacturing</strong> (Seagate, WD) or <strong>leapfrogged them with better form factors</strong> (USB sticks, flash memory, cloud storage).
          </p>
          <p className="text-blue-800 mt-3">
            By the time they realized the Zip drive was obsolete, it was too late to pivot to NAS systems or cloud services—the two lanes that would have saved them. SanDisk chose open standards (USB, SD cards) and was acquired for <strong>$19 billion</strong>. Iomega stuck with proprietary Zip drives and was acquired for <strong>$213 million</strong>—a <strong>89× difference</strong>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
