import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, AlertTriangle, DollarSign, Package, Zap } from "lucide-react";

interface TimelineEvent {
  year: number;
  quarter?: string;
  title: string;
  description: string;
  type: "success" | "warning" | "danger" | "neutral";
  metrics?: {
    revenue?: string;
    assets?: string;
    inventory?: string;
    rdIntensity?: string;
    currentRatio?: string;
  };
  icon: "trending-up" | "trending-down" | "alert" | "dollar" | "package" | "zap";
}

const timelineEvents: TimelineEvent[] = [
  {
    year: 1995,
    title: "Zip Drive Launch",
    description: "Zip drive launched March 1995, revolutionary 100MB removable storage. Company positioned for explosive growth.",
    type: "success",
    metrics: {
      revenue: "$1.2B",
      assets: "$206M",
      inventory: "$86M",
      currentRatio: "1.46"
    },
    icon: "zap"
  },
  {
    year: 1996,
    title: "Zip Drive Boom Begins",
    description: "Assets surge to $754M, market cap exceeds $5B. Current ratio improves to 1.94. Peak optimism.",
    type: "success",
    metrics: {
      revenue: "$1.7B",
      assets: "$754M",
      inventory: "$165M",
      rdIntensity: "3.5%",
      currentRatio: "1.94"
    },
    icon: "trending-up"
  },
  {
    year: 1997,
    title: "Peak Performance",
    description: "Assets peak at $962M, cash at $196M. But inventory balloons to $246M - first warning sign.",
    type: "warning",
    metrics: {
      revenue: "$1.7B",
      assets: "$962M",
      inventory: "$246M",
      rdIntensity: "4.5%",
      currentRatio: "1.91"
    },
    icon: "trending-up"
  },
  {
    year: 1998,
    title: "Inventory Crisis",
    description: "CD-RW competition emerges. Inventory explodes to $314M before emergency restructuring to $165M. Assets decline to $832M.",
    type: "danger",
    metrics: {
      revenue: "$1.7B",
      assets: "$832M",
      inventory: "$314M → $165M",
      rdIntensity: "6.0%",
      currentRatio: "1.64"
    },
    icon: "alert"
  },
  {
    year: 1999,
    title: "Emergency Restructuring",
    description: "Revenue drops to $1.5B with $103M loss. Liquidity decline begins. R&D cuts start (6.0% → 5.0%).",
    type: "danger",
    metrics: {
      revenue: "$1.5B",
      assets: "$832M",
      inventory: "$165M",
      rdIntensity: "5.0%",
      currentRatio: "2.34"
    },
    icon: "alert"
  },
  {
    year: 2000,
    title: "Post-Bubble Recovery Attempt",
    description: "Best liquidity period: current ratio 2.34, cash $256M. Brief profitability window (2000-2002).",
    type: "neutral",
    metrics: {
      revenue: "$1.5B",
      assets: "$588M",
      inventory: "$124M",
      rdIntensity: "4.2%",
      currentRatio: "2.34"
    },
    icon: "dollar"
  },
  {
    year: 2001,
    title: "Continued R&D Decline",
    description: "R&D intensity drops to 3.8%. Revenue continues declining. Product pipeline weakening.",
    type: "warning",
    metrics: {
      revenue: "$1.2B",
      assets: "$431M",
      inventory: "$98M",
      rdIntensity: "3.8%",
      currentRatio: "2.29"
    },
    icon: "trending-down"
  },
  {
    year: 2002,
    title: "Inventory Bloat Returns",
    description: "Despite declining sales, inventory management deteriorates. DIO rises above 90 days.",
    type: "warning",
    metrics: {
      revenue: "$892M",
      assets: "$344M",
      inventory: "$76M",
      rdIntensity: "3.5%",
      currentRatio: "2.41"
    },
    icon: "package"
  },
  {
    year: 2003,
    title: "Major Restructuring & Losses",
    description: "Assets halve to $293M. Dramatic inventory reduction but losses mount. R&D cut to 3.2%.",
    type: "danger",
    metrics: {
      revenue: "$457M",
      assets: "$293M",
      inventory: "$65M",
      rdIntensity: "3.2%",
      currentRatio: "2.14"
    },
    icon: "alert"
  },
  {
    year: 2004,
    title: "Innovation Stagnation",
    description: "R&D drops to 2.8%. No competitive response to USB flash drives or early SSDs. Long-term debt eliminated.",
    type: "danger",
    metrics: {
      revenue: "$378M",
      assets: "$233M",
      inventory: "$58M",
      rdIntensity: "2.8%",
      currentRatio: "2.08"
    },
    icon: "trending-down"
  },
  {
    year: 2005,
    title: "R&D Collapse Accelerates",
    description: "R&D intensity plummets to 2.0%. Product pipeline dried up. 6 points below industry average.",
    type: "danger",
    metrics: {
      revenue: "$313M",
      assets: "$201M",
      inventory: "$52M",
      rdIntensity: "2.0%",
      currentRatio: "2.11"
    },
    icon: "trending-down"
  },
  {
    year: 2006,
    title: "Chronic Deterioration",
    description: "R&D at 1.8%, barely profitable. Maxtor acquired by Seagate - peers consolidating while Iomega stagnates.",
    type: "danger",
    metrics: {
      revenue: "$287M",
      assets: "$182M",
      inventory: "$48M",
      rdIntensity: "1.8%",
      currentRatio: "2.06"
    },
    icon: "trending-down"
  },
  {
    year: 2007,
    title: "Final Year Before Acquisition",
    description: "R&D collapses to 1.5% - 6.5 points below industry. Assets at $167M. No viable future products.",
    type: "danger",
    metrics: {
      revenue: "$266M",
      assets: "$167M",
      inventory: "$45M",
      rdIntensity: "1.5%",
      currentRatio: "2.04"
    },
    icon: "alert"
  },
  {
    year: 2008,
    quarter: "Q2",
    title: "EMC Acquisition",
    description: "Acquired by EMC for $213M - distressed valuation. Company ceased to exist as independent entity.",
    type: "danger",
    metrics: {
      revenue: "N/A",
      assets: "N/A"
    },
    icon: "alert"
  }
];

const iconMap = {
  "trending-up": TrendingUp,
  "trending-down": TrendingDown,
  "alert": AlertTriangle,
  "dollar": DollarSign,
  "package": Package,
  "zap": Zap
};

const typeColors = {
  success: {
    bg: "bg-green-50",
    border: "border-green-500",
    text: "text-green-900",
    badge: "bg-green-100 text-green-800"
  },
  warning: {
    bg: "bg-yellow-50",
    border: "border-yellow-500",
    text: "text-yellow-900",
    badge: "bg-yellow-100 text-yellow-800"
  },
  danger: {
    bg: "bg-red-50",
    border: "border-red-500",
    text: "text-red-900",
    badge: "bg-red-100 text-red-800"
  },
  neutral: {
    bg: "bg-blue-50",
    border: "border-blue-500",
    text: "text-blue-900",
    badge: "bg-blue-100 text-blue-800"
  }
};

export default function Timeline() {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Interactive Timeline: The Decline (1995-2008)</h2>
        <p className="text-muted-foreground">
          Click on any event to see detailed metrics. Track the progression from $962M peak to $213M acquisition.
        </p>
      </div>

      {/* Timeline visualization */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-yellow-500 to-red-500" />

        <div className="space-y-6">
          {timelineEvents.map((event, index) => {
            const Icon = iconMap[event.icon];
            const colors = typeColors[event.type];
            const isSelected = selectedYear === event.year;
            const isExpanded = isSelected || selectedYear === null;

            return (
              <div key={index} className="relative pl-20">
                {/* Year marker */}
                <div
                  className={`absolute left-0 w-16 h-16 rounded-full flex flex-col items-center justify-center font-bold cursor-pointer transition-all ${
                    colors.badge
                  } ${isSelected ? "ring-4 ring-primary scale-110" : "hover:scale-105"}`}
                  onClick={() => setSelectedYear(isSelected ? null : event.year)}
                >
                  <span className="text-lg">{event.year}</span>
                  {event.quarter && <span className="text-xs">{event.quarter}</span>}
                </div>

                {/* Event card */}
                <Card
                  className={`${colors.bg} ${colors.border} border-l-4 cursor-pointer transition-all ${
                    isSelected ? "shadow-lg scale-[1.02]" : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedYear(isSelected ? null : event.year)}
                >
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <Icon className={`h-5 w-5 mt-1 ${colors.text}`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className={`font-bold text-lg ${colors.text}`}>{event.title}</h3>
                          <Badge variant="outline" className={colors.badge}>
                            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                          </Badge>
                        </div>
                        <p className={`text-sm ${colors.text} mb-3`}>{event.description}</p>

                        {/* Metrics - show when expanded */}
                        {isExpanded && event.metrics && (
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-3 pt-3 border-t border-current/20">
                            {event.metrics.revenue && (
                              <div>
                                <p className="text-xs font-semibold opacity-70">Revenue</p>
                                <p className="text-sm font-bold">{event.metrics.revenue}</p>
                              </div>
                            )}
                            {event.metrics.assets && (
                              <div>
                                <p className="text-xs font-semibold opacity-70">Total Assets</p>
                                <p className="text-sm font-bold">{event.metrics.assets}</p>
                              </div>
                            )}
                            {event.metrics.inventory && (
                              <div>
                                <p className="text-xs font-semibold opacity-70">Inventory</p>
                                <p className="text-sm font-bold">{event.metrics.inventory}</p>
                              </div>
                            )}
                            {event.metrics.rdIntensity && (
                              <div>
                                <p className="text-xs font-semibold opacity-70">R&D Intensity</p>
                                <p className="text-sm font-bold">{event.metrics.rdIntensity}</p>
                              </div>
                            )}
                            {event.metrics.currentRatio && (
                              <div>
                                <p className="text-xs font-semibold opacity-70">Current Ratio</p>
                                <p className="text-sm font-bold">{event.metrics.currentRatio}</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <Card className="bg-muted/50">
        <CardContent className="pt-4">
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm font-medium">Growth Period</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-sm font-medium">Warning Signs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm font-medium">Crisis & Decline</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm font-medium">Neutral/Recovery</span>
            </div>
          </div>
          <p className="text-xs text-center text-muted-foreground mt-3">
            Click any year to expand/collapse detailed metrics. Timeline color gradient represents overall trajectory.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
