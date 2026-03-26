import { Check, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

const features = [
  {
    feature: "Leverage",
    dailyOptions: "Up to 2000x",
    perpetuals: "Up to 100x",
    highlight: true,
  },
  {
    feature: "Liquidation Risk",
    dailyOptions: "None",
    perpetuals: "Yes",
    dailyBetter: true,
  },
  {
    feature: "Funding Rates",
    dailyOptions: "None",
    perpetuals: "Continuous",
    dailyBetter: true,
  },
  {
    feature: "Maximum Loss",
    dailyOptions: "Limited to Premium",
    perpetuals: "Entire Position",
    dailyBetter: true,
  },
  {
    feature: "Position Duration",
    dailyOptions: "1-3 Days",
    perpetuals: "Indefinite",
    perpBetter: true,
  },
  {
    feature: "Settlement",
    dailyOptions: "Automatic (8:00 UTC)",
    perpetuals: "Manual Close",
    dailyBetter: true,
  },
  {
    feature: "Capital Efficiency",
    dailyOptions: "Very High",
    perpetuals: "Medium",
    dailyBetter: true,
  },
];

export function FeatureComparison() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Daily Options?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Compare daily options to perpetual futures
          </p>
        </div>

        <Card className="max-w-4xl mx-auto overflow-hidden">
          <CardHeader className="bg-muted/30">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="text-sm font-medium text-muted-foreground">
                Feature
              </div>
              <CardTitle className="text-lg">Daily Options</CardTitle>
              <div className="text-sm font-medium text-muted-foreground">
                Perpetual Futures
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {features.map((item) => (
                <div
                  key={item.feature}
                  className="grid grid-cols-3 gap-4 px-6 py-4 items-center"
                >
                  <div className="text-sm font-medium">{item.feature}</div>
                  <div
                    className={`text-sm text-center ${
                      item.dailyBetter ? "text-profit font-semibold" : ""
                    } ${item.highlight ? "text-primary font-bold" : ""}`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      {item.dailyBetter && (
                        <Check className="h-4 w-4 text-profit" />
                      )}
                      {item.dailyOptions}
                    </div>
                  </div>
                  <div
                    className={`text-sm text-center ${
                      item.perpBetter ? "text-profit font-semibold" : ""
                    } ${
                      !item.perpBetter && !item.highlight
                        ? "text-muted-foreground"
                        : ""
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      {item.perpBetter && (
                        <Check className="h-4 w-4 text-profit" />
                      )}
                      {item.perpetuals}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
