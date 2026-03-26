import { MousePointer, Zap, LineChart, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui";

const steps = [
  {
    number: 1,
    title: "Select Position",
    description:
      "Choose your asset (ETH or BTC), select between calls, puts, or range bets, and pick your strike price.",
    icon: MousePointer,
    color: "text-primary",
  },
  {
    number: 2,
    title: "Instant Execution",
    description:
      "Orders execute against real-time maker quotes with minimal slippage and no market order delays.",
    icon: Zap,
    color: "text-yellow-500",
  },
  {
    number: 3,
    title: "Monitor Positions",
    description:
      "Track your live P/L in real-time. View advanced Greeks and monitor market conditions as they evolve.",
    icon: LineChart,
    color: "text-blue-500",
  },
  {
    number: 4,
    title: "Automatic Settlement",
    description:
      "Options settle automatically at 8:00 UTC daily using Chainlink oracle prices. No manual action required.",
    icon: CheckCircle,
    color: "text-profit",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start trading options in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <Card
              key={step.number}
              className="relative overflow-hidden bg-card/50 backdrop-blur"
            >
              <CardContent className="pt-8 pb-6">
                {/* Step Number */}
                <div className="absolute top-4 right-4 text-6xl font-bold text-muted/20">
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-card border border-border mb-4 ${step.color}`}
                >
                  <step.icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
